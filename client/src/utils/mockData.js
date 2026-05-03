export const categories = [
  { id: 'pizza', name: 'Pizza', emoji: '🍕', color: 'from-orange-500 to-red-500' },
  { id: 'burgers', name: 'Burgers', emoji: '🍔', color: 'from-yellow-500 to-orange-500' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', color: 'from-pink-500 to-rose-500' },
  { id: 'indian', name: 'Indian', emoji: '🍛', color: 'from-amber-500 to-orange-600' },
  { id: 'chinese', name: 'Chinese', emoji: '🥡', color: 'from-red-500 to-pink-500' },
  { id: 'pasta', name: 'Pasta', emoji: '🍝', color: 'from-yellow-400 to-amber-500' },
  { id: 'healthy', name: 'Healthy', emoji: '🥗', color: 'from-green-500 to-emerald-500' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰', color: 'from-purple-500 to-pink-500' },
  { id: 'beverages', name: 'Beverages', emoji: '☕', color: 'from-cyan-500 to-blue-500' },
  { id: 'mexican', name: 'Mexican', emoji: '🌮', color: 'from-lime-500 to-green-500' },
];

export const foods = [
  { id: 'f1', name: 'Margherita Pizza', category: 'pizza', price: 12.99, rating: 4.8, reviews: 324, description: 'Classic wood-fired pizza with fresh mozzarella, basil & San Marzano tomatoes', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop', restaurantId: 'r2', tags: ['bestseller','vegetarian'], prepTime: '20 min' },
  { id: 'f2', name: 'Pepperoni Feast', category: 'pizza', price: 15.99, rating: 4.7, reviews: 256, description: 'Loaded pepperoni with mozzarella and our signature spicy sauce', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop', restaurantId: 'r2', tags: ['popular'], prepTime: '22 min' },
  { id: 'f3', name: 'BBQ Chicken Pizza', category: 'pizza', price: 16.99, rating: 4.6, reviews: 189, description: 'Smoky BBQ sauce, grilled chicken, red onions & cilantro', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', restaurantId: 'r2', tags: ['spicy'], prepTime: '25 min' },
  { id: 'f4', name: 'Classic Smash Burger', category: 'burgers', price: 11.99, rating: 4.9, reviews: 512, description: 'Double smashed patties, American cheese, pickles, special sauce', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', restaurantId: 'r6', tags: ['bestseller'], prepTime: '15 min' },
  { id: 'f5', name: 'Truffle Mushroom Burger', category: 'burgers', price: 14.99, rating: 4.7, reviews: 198, description: 'Wagyu beef, truffle aioli, sautéed mushrooms, gruyère cheese', image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop', restaurantId: 'r6', tags: ['premium'], prepTime: '18 min' },
  { id: 'f6', name: 'Spicy Nashville Chicken', category: 'burgers', price: 13.49, rating: 4.8, reviews: 287, description: 'Nashville hot fried chicken, coleslaw, pickles on brioche', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&h=300&fit=crop', restaurantId: 'r6', tags: ['spicy','popular'], prepTime: '16 min' },
  { id: 'f7', name: 'Salmon Nigiri Set', category: 'sushi', price: 22.99, rating: 4.9, reviews: 176, description: '8-piece premium salmon nigiri with wasabi & pickled ginger', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop', restaurantId: 'r3', tags: ['premium'], prepTime: '15 min' },
  { id: 'f8', name: 'Dragon Roll', category: 'sushi', price: 18.99, rating: 4.8, reviews: 234, description: 'Shrimp tempura, avocado, eel sauce, sesame seeds', image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop', restaurantId: 'r3', tags: ['popular'], prepTime: '20 min' },
  { id: 'f9', name: 'Butter Chicken', category: 'indian', price: 14.99, rating: 4.9, reviews: 445, description: 'Creamy tomato-butter sauce, tender tandoori chicken, with naan', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop', restaurantId: 'r4', tags: ['bestseller'], prepTime: '25 min' },
  { id: 'f10', name: 'Hyderabadi Biryani', category: 'indian', price: 13.99, rating: 4.8, reviews: 389, description: 'Fragrant basmati rice layered with spiced lamb, saffron & raita', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop', restaurantId: 'r4', tags: ['bestseller','spicy'], prepTime: '30 min' },
  { id: 'f11', name: 'Paneer Tikka Masala', category: 'indian', price: 12.99, rating: 4.7, reviews: 278, description: 'Grilled paneer in rich, creamy tikka masala sauce', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop', restaurantId: 'r4', tags: ['vegetarian'], prepTime: '22 min' },
  { id: 'f12', name: 'Kung Pao Chicken', category: 'chinese', price: 13.49, rating: 4.6, reviews: 201, description: 'Wok-tossed chicken with peanuts, chili peppers & Sichuan sauce', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop', restaurantId: 'r5', tags: ['spicy'], prepTime: '18 min' },
  { id: 'f13', name: 'Dim Sum Platter', category: 'chinese', price: 16.99, rating: 4.8, reviews: 167, description: 'Assorted steamed dumplings: har gow, siu mai, crystal shrimp', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&h=300&fit=crop', restaurantId: 'r5', tags: ['popular'], prepTime: '20 min' },
  { id: 'f14', name: 'Truffle Carbonara', category: 'pasta', price: 17.99, rating: 4.8, reviews: 213, description: 'Handmade spaghetti, guanciale, egg yolk, pecorino, black truffle', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop', restaurantId: 'r1', tags: ['premium'], prepTime: '18 min' },
  { id: 'f15', name: 'Pesto Penne', category: 'pasta', price: 13.99, rating: 4.5, reviews: 156, description: 'Fresh basil pesto, pine nuts, sun-dried tomatoes, parmesan', image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop', restaurantId: 'r1', tags: ['vegetarian'], prepTime: '16 min' },
  { id: 'f16', name: 'Açaí Power Bowl', category: 'healthy', price: 11.99, rating: 4.7, reviews: 189, description: 'Açaí blend, granola, fresh berries, banana, honey drizzle', image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop', restaurantId: 'r7', tags: ['vegan','healthy'], prepTime: '8 min' },
  { id: 'f17', name: 'Grilled Salmon Bowl', category: 'healthy', price: 16.99, rating: 4.8, reviews: 145, description: 'Grilled salmon, quinoa, avocado, edamame, miso dressing', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', restaurantId: 'r7', tags: ['healthy','premium'], prepTime: '15 min' },
  { id: 'f18', name: 'Molten Lava Cake', category: 'desserts', price: 8.99, rating: 4.9, reviews: 334, description: 'Rich chocolate cake with a warm, gooey molten center & vanilla ice cream', image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop', restaurantId: 'r8', tags: ['bestseller'], prepTime: '12 min' },
  { id: 'f19', name: 'Tiramisu', category: 'desserts', price: 9.99, rating: 4.8, reviews: 267, description: 'Classic Italian tiramisu with espresso-soaked ladyfingers & mascarpone', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop', restaurantId: 'r8', tags: ['popular'], prepTime: '5 min' },
  { id: 'f20', name: 'Matcha Latte', category: 'beverages', price: 5.99, rating: 4.6, reviews: 198, description: 'Ceremonial grade matcha, oat milk, vanilla, latte art', image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop', restaurantId: 'r7', tags: ['healthy'], prepTime: '5 min' },
  { id: 'f21', name: 'Loaded Nachos', category: 'mexican', price: 10.99, rating: 4.5, reviews: 223, description: 'Tortilla chips, cheese sauce, jalapeños, guacamole, sour cream', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop', restaurantId: 'r1', tags: ['popular','vegetarian'], prepTime: '12 min' },
  { id: 'f22', name: 'Steak Tacos', category: 'mexican', price: 14.99, rating: 4.7, reviews: 178, description: 'Grilled steak, pico de gallo, crema, cilantro on corn tortillas', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', restaurantId: 'r1', tags: ['popular'], prepTime: '15 min' },
  { id: 'f23', name: 'Mango Sticky Rice', category: 'desserts', price: 7.99, rating: 4.6, reviews: 134, description: 'Sweet coconut sticky rice with fresh mango and condensed milk', image: 'https://images.unsplash.com/photo-1621293954908-907159247fc8?w=400&h=300&fit=crop', restaurantId: 'r5', tags: ['vegan'], prepTime: '10 min' },
  { id: 'f24', name: 'Chicken Shawarma Wrap', category: 'indian', price: 10.99, rating: 4.7, reviews: 302, description: 'Spiced chicken, garlic sauce, pickled turnips, fresh veggies', image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop', restaurantId: 'r4', tags: ['popular'], prepTime: '12 min' },
];

export const restaurants = [
  { id: 'r1', name: 'The Gourmet Kitchen', cuisine: 'Multi-Cuisine', rating: 4.7, reviews: 1240, deliveryTime: '25-35 min', deliveryFee: 2.99, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=500&fit=crop', address: '123 Gourmet Street, Food District', description: 'Award-winning multi-cuisine restaurant with a focus on fresh, local ingredients and innovative flavors.', isOpen: true, tags: ['Fine Dining','Multi-Cuisine'] },
  { id: 'r2', name: 'Pizza Paradise', cuisine: 'Italian · Pizza', rating: 4.8, reviews: 890, deliveryTime: '20-30 min', deliveryFee: 1.99, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&h=500&fit=crop', address: '45 Pizza Lane, Italian Quarter', description: 'Authentic Neapolitan pizzas baked in our wood-fired oven imported from Naples.', isOpen: true, tags: ['Pizza','Italian','Wood-Fired'] },
  { id: 'r3', name: 'Sushi Master', cuisine: 'Japanese · Sushi', rating: 4.9, reviews: 567, deliveryTime: '25-40 min', deliveryFee: 3.99, image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=1200&h=500&fit=crop', address: '78 Sakura Road, Japan Town', description: 'Premium sushi crafted by master chefs using the freshest fish flown in daily.', isOpen: true, tags: ['Japanese','Sushi','Premium'] },
  { id: 'r4', name: 'Spice Route', cuisine: 'Indian · Biryani', rating: 4.8, reviews: 1560, deliveryTime: '30-45 min', deliveryFee: 1.49, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1200&h=500&fit=crop', address: '12 Spice Market, Heritage Lane', description: 'Authentic Indian cuisine with recipes passed down through generations. Home of the famous Hyderabadi Biryani.', isOpen: true, tags: ['Indian','Biryani','Spicy'] },
  { id: 'r5', name: 'Dragon Wok', cuisine: 'Chinese · Asian', rating: 4.6, reviews: 445, deliveryTime: '20-35 min', deliveryFee: 2.49, image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&h=500&fit=crop', address: '99 Dragon Street, Chinatown', description: 'Wok-fired Chinese and pan-Asian cuisine. Dim sum brunch on weekends.', isOpen: true, tags: ['Chinese','Asian','Dim Sum'] },
  { id: 'r6', name: 'Burger Republic', cuisine: 'Burgers · American', rating: 4.8, reviews: 987, deliveryTime: '15-25 min', deliveryFee: 1.99, image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&h=500&fit=crop', address: '567 Burger Blvd, Downtown', description: 'Premium smash burgers made with 100% grass-fed beef and house-baked buns.', isOpen: true, tags: ['Burgers','American','Fast Food'] },
  { id: 'r7', name: 'Green Bowl', cuisine: 'Healthy · Bowls', rating: 4.7, reviews: 334, deliveryTime: '15-25 min', deliveryFee: 2.99, image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1200&h=500&fit=crop', address: '23 Health Avenue, Wellness District', description: 'Plant-powered bowls, smoothies, and wholesome meals for the health conscious.', isOpen: true, tags: ['Healthy','Bowls','Vegan'] },
  { id: 'r8', name: 'Sweet Surrender', cuisine: 'Desserts · Café', rating: 4.9, reviews: 678, deliveryTime: '20-30 min', deliveryFee: 2.49, image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=400&fit=crop', coverImage: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=1200&h=500&fit=crop', address: '89 Sweet Street, Dessert Lane', description: 'Artisan desserts and pastries made from scratch daily. Our molten lava cake is legendary.', isOpen: true, tags: ['Desserts','Café','Bakery'] },
];

export const getRecommendations = (allFoods) => {
  const clicks = JSON.parse(localStorage.getItem('foodflix-clicks') || '[]');
  const user = JSON.parse(localStorage.getItem('foodflix-user') || 'null');
  if (clicks.length === 0 && !user) {
    return allFoods.filter((f) => f.tags?.includes('bestseller') || f.rating >= 4.8).slice(0, 10);
  }
  const catCount = {};
  clicks.forEach((c) => { catCount[c.category] = (catCount[c.category] || 0) + 1; });
  if (user?.preferences) {
    user.preferences.forEach((p) => { catCount[p.toLowerCase()] = (catCount[p.toLowerCase()] || 0) + 3; });
  }
  const sortedCats = Object.entries(catCount).sort((a, b) => b[1] - a[1]).map(([cat]) => cat);
  const scored = allFoods.map((f) => {
    let score = f.rating * 10;
    const catIdx = sortedCats.indexOf(f.category);
    if (catIdx >= 0) score += (sortedCats.length - catIdx) * 15;
    if (f.tags?.includes('bestseller')) score += 20;
    if (f.tags?.includes('popular')) score += 10;
    score += Math.random() * 5;
    return { ...f, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, 12);
};
