import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  image: { type: String },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  reviews: { type: Number, default: 0 },
  restaurantId: { type: String },
  tags: [{ type: String }],
  prepTime: { type: String, default: '20 min' },
  isAvailable: { type: Boolean, default: true },
  ingredients: [{ type: String }],
  nutritionInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
  },
}, { timestamps: true });

foodSchema.index({ category: 1, rating: -1 });
foodSchema.index({ name: 'text', description: 'text' });

export default mongoose.model('Food', foodSchema);
