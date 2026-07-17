import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, required: true, lowercase: true },
  phone: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  country: String
}, { timestamps: true });

customerSchema.index({ email: 1 });
export default mongoose.model('Customer', customerSchema);
