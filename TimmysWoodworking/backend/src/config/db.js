import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri || uri.includes("<YOUR_")) {
    console.error(
      "MONGO_URI is not configured. Add your MongoDB Atlas URI to backend/.env.",
    );
    throw new Error("MONGO_URI is not configured");
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    console.log("MongoDB connected");

    const conn = mongoose.connection;
    conn.on("connected", () =>
      console.log("Mongoose event: connected, readyState=", conn.readyState),
    );
    conn.on("reconnected", () =>
      console.log("Mongoose event: reconnected, readyState=", conn.readyState),
    );
    conn.on("disconnected", () =>
      console.warn(
        "Mongoose event: disconnected, readyState=",
        conn.readyState,
      ),
    );
    conn.on("error", (err) =>
      console.error("Mongoose event: error", err && err.message),
    );
    // Enable detailed mongoose debug logging to help diagnose buffering/timeouts
    mongoose.set("debug", function (coll, method, query, doc) {
      try {
        console.log(
          "Mongoose debug ->",
          coll + "." + method,
          JSON.stringify(query),
          doc ? JSON.stringify(doc) : "",
        );
      } catch (e) {
        console.log(
          "Mongoose debug (non-serializable args) ->",
          coll + "." + method,
        );
      }
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
