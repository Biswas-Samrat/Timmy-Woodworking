import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ override: true, path: path.resolve(__dirname, "../../.env") });
import connectDB from "../config/db.js";
import Admin from "../models/Admin.js";

const DEFAULT_ADMIN_EMAIL = "admin@gmail.com";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const LEGACY_ADMIN_EMAILS = [
  "admin@timmyswoodworking.com",
  "samrat.tx@gmail.com",
];

export const ensureDefaultAdmin = async () => {
  const email = process.env.ADMIN_EMAIL || DEFAULT_ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;

  let admin = await Admin.findOne({ email });
  if (admin) return admin;

  const legacyAdmin = await Admin.findOne({
    email: { $in: LEGACY_ADMIN_EMAILS.filter((legacy) => legacy !== email) },
  });

  if (legacyAdmin) {
    legacyAdmin.email = email;
    legacyAdmin.password = password;
    await legacyAdmin.save();
    console.log(`Legacy admin migrated to ${email}`);
    return legacyAdmin;
  }

  const totalAdmins = await Admin.countDocuments();
  if (totalAdmins === 0) {
    admin = await Admin.create({ name: "Admin", email, password });
    console.log(`Default admin ready: ${email}`);
    return admin;
  }

  if (totalAdmins === 1) {
    const singleAdmin = await Admin.findOne();
    singleAdmin.email = email;
    singleAdmin.password = password;
    await singleAdmin.save();
    console.log(`Single admin account updated to ${email}`);
    return singleAdmin;
  }

  return null;
};

if (import.meta.url === `file://${process.argv[1]}`) {
  await connectDB();
  await ensureDefaultAdmin();
  process.exit(0);
}
