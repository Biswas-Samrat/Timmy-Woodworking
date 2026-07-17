import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'OrderItem' }],
  shippingAddress: {
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  notes: String,
  paymentMethod: { type: String, enum: ['Demo Credit Card', 'Cash On Delivery', 'Demo PayPal'], required: true },
  paymentStatus: { type: String, enum: ['Pending', 'Paid'], default: 'Paid' },
  status: { type: String, enum: ['Pending', 'Processing', 'Completed', 'Cancelled'], default: 'Pending' },
  subtotal: Number,
  shipping: Number,
  total: Number
}, { timestamps: true });

orderSchema.pre('save', function (next) {
  if (!this.orderNumber) this.orderNumber = `TW-${Date.now().toString().slice(-8)}`;
  next();
});

export default mongoose.model('Order', orderSchema);
