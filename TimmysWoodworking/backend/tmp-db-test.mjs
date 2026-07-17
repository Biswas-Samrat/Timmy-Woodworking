import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
console.log('MONGO_URI loaded:', !!process.env.MONGO_URI);
console.log('MONGO_URI:', process.env.MONGO_URI ? `${process.env.MONGO_URI}`.slice(0,50) + '...' : 'missing');
try {
  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000, connectTimeoutMS: 10000, socketTimeoutMS: 30000 });
  console.log('connected state', mongoose.connection.readyState);
  const adminSchema = new mongoose.Schema({ email: String }, { strict: false });
  const Admin = mongoose.model('AdminTest', adminSchema, 'admins');
  const admin = await Admin.findOne({ email: 'admin@gmail.com' }).lean();
  console.log('admin query result', admin);
  await mongoose.disconnect();
} catch (err) {
  console.error('error message:', err.message);
  console.error(err.stack);
  process.exit(1);
}
