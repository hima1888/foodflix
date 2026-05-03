import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    foodId: { type: String },
    name: { type: String },
    price: { type: Number },
    quantity: { type: Number },
    image: { type: String },
  }],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'nearby', 'delivered', 'cancelled'],
    default: 'confirmed',
  },
  address: { type: String, required: true },
  paymentMethod: { type: String, default: 'card' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'paid' },
  deliveryPartner: {
    name: String,
    phone: String,
    location: { lat: Number, lng: Number },
  },
  restaurantLocation: { lat: Number, lng: Number },
  estimatedDelivery: { type: Date },
  timeline: [{
    status: String,
    label: String,
    time: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

orderSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('Order', orderSchema);
