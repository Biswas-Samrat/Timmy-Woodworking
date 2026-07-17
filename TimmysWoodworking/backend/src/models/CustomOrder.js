import mongoose from 'mongoose';

const customOrderSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: { type: String, required: true },
  phone: String,
  phoneNumber: String,
  address: String,
  deliveryAddress: String,
  city: String,
  state: String,
  zipCode: String,
  country: String,
  projectName: String,
  projectType: String,
  furnitureType: String,
  roomType: String,
  woodType: String,
  preferredWood: String,
  woodFinish: String,
  finishType: String,
  placement: { type: String, enum: ['Indoor', 'Outdoor', 'Both', ''], default: '' },
  dimensions: {
    length: String,
    width: String,
    height: String,
    depth: String,
    unit: { type: String, enum: ['Inches', 'Feet', 'CM', 'MM', ''], default: 'Inches' }
  },
  budget: {
    min: Number,
    max: Number
  },
  budgetRange: String,
  timeline: String,
  expectedCompletionDate: Date,
  deliveryNeeded: { type: Boolean, default: false },
  installationRequired: { type: Boolean, default: false },
  referenceImages: [{ url: String, publicId: String, originalName: String }],
  options: {
    needDesignSuggestions: { type: Boolean, default: false },
    urgentProject: { type: Boolean, default: false },
    commercialProject: { type: Boolean, default: false },
    residentialProject: { type: Boolean, default: false }
  },
  details: { type: String, required: true },
  specialInstructions: String,
  additionalNotes: String,
  reply: String,
  status: { type: String, enum: ['New', 'In Review', 'Replied', 'Completed', 'Cancelled'], default: 'New' }
}, { timestamps: true });

export default mongoose.model('CustomOrder', customOrderSchema);
