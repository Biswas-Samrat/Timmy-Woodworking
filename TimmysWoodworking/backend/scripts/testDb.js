import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("No MONGO_URI in .env");
  process.exit(1);
}

const run = async () => {
  try {
    console.log("Connecting to", uri.replace(/:(.*)@/, ":*****@"));
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log("connected, readyState=", mongoose.connection.readyState);
    const adminDb = mongoose.connection.db.admin();
    const ping = await adminDb.ping();
    console.log("ping result:", ping);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Connection test failed:", err && err.message);
    if (err && err.stack) console.error(err.stack);
    process.exit(1);
  }
};

run();
