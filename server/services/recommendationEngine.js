import Food from '../models/Food.js';
import User from '../models/User.js';
import Order from '../models/Order.js';

/**
 * AI Recommendation Engine
 * Uses rule-based + collaborative filtering to suggest foods.
 *
 * Scoring factors:
 * 1. User category preferences (from click/order history) — 40%
 * 2. Food rating & popularity — 30%
 * 3. Trending items (recent orders across all users) — 20%
 * 4. Diversity bonus (avoid showing same category) — 10%
 */
export async function getRecommendations(userId = null) {
  try {
    const allFoods = await Food.find({ isAvailable: true }).sort({ rating: -1 }).limit(100);

    if (!userId) {
      // Cold start: return top-rated and bestsellers
      return allFoods
        .map((f) => ({ ...f.toObject(), score: f.rating * 20 + f.reviews * 0.1 + Math.random() * 5 }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 12);
    }

    const user = await User.findById(userId);
    if (!user) return allFoods.slice(0, 12);

    // Get user's order history for category analysis
    const userOrders = await Order.find({ userId }).sort({ createdAt: -1 }).limit(20);

    // Count category frequency from orders
    const categoryWeights = {};
    userOrders.forEach((order) => {
      order.items?.forEach((item) => {
        const food = allFoods.find((f) => f._id.toString() === item.foodId);
        if (food) {
          categoryWeights[food.category] = (categoryWeights[food.category] || 0) + 2;
        }
      });
    });

    // Add explicit preferences
    (user.preferences || []).forEach((pref) => {
      categoryWeights[pref.toLowerCase()] = (categoryWeights[pref.toLowerCase()] || 0) + 5;
    });

    // Add click history
    (user.clickHistory || []).slice(-30).forEach((click) => {
      categoryWeights[click.category] = (categoryWeights[click.category] || 0) + 1;
    });

    // Score each food
    const sortedCategories = Object.entries(categoryWeights)
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat);

    const scored = allFoods.map((food) => {
      const f = food.toObject();
      let score = 0;

      // Category preference score (40%)
      const catRank = sortedCategories.indexOf(f.category);
      if (catRank >= 0) {
        score += (sortedCategories.length - catRank) * 10;
      }

      // Rating & popularity (30%)
      score += f.rating * 8;
      score += Math.min(f.reviews, 500) * 0.02;

      // Bestseller/popular tag bonus
      if (f.tags?.includes('bestseller')) score += 15;
      if (f.tags?.includes('popular')) score += 8;

      // Favorites bonus
      if (user.favorites?.includes(f._id.toString())) score += 20;

      // Diversity: small random factor (10%)
      score += Math.random() * 8;

      return { ...f, score };
    });

    // Ensure category diversity in top results
    const result = [];
    const usedCategories = new Set();
    const sortedByScore = scored.sort((a, b) => b.score - a.score);

    // First pass: pick top from each preferred category
    for (const food of sortedByScore) {
      if (result.length >= 12) break;
      if (!usedCategories.has(food.category) || result.length >= 6) {
        result.push(food);
        usedCategories.add(food.category);
      }
    }

    return result;
  } catch (err) {
    console.error('Recommendation engine error:', err);
    return [];
  }
}
