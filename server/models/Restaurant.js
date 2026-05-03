import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 0 },
  deliveryTime: { type: String },
  deliveryFee: { type: Number, default: 2.99 },
  image: { type: String },
  coverImage: { type: String },
  address: { type: String },
  description: { type: String },
  isOpen: { type: Boolean, default: true },
  tags: [{ type: String }],
  location: { lat: Number, lng: Number },
}, { timestamps: true });

export default mongoose.model('Restaurant', restaurantSchema);
