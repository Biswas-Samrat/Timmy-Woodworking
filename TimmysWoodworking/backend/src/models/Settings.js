import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  businessName: { type: String, default: "Timmy's Woodworking" },
  phone: String,
  email: String,
  address: String,
  facebook: String,
  instagram: String,
  logo: { url: String, publicId: String },
  homepageBanner: { url: String, publicId: String },
  heroBanner: { url: String, publicId: String },
  businessHours: String,
  theme: {
    primaryColor: String,
    accentColor: String
  },
  smtp: {
    host: String,
    port: String,
    user: String,
    fromEmail: String
  },
  cloudinary: {
    cloudName: String,
    uploadFolder: String
  }
}, { timestamps: true });

export default mongoose.model('Settings', settingsSchema);
