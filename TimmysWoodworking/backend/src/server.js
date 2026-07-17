import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ override: true, path: path.resolve(__dirname, "../.env") });
import app from "./app.js";
import connectDB from "./config/db.js";
import { ensureDefaultAdmin } from "./utils/seedAdmin.js";

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  await ensureDefaultAdmin();
  app.listen(PORT, () =>
    console.log(`Timmy's Woodworking API running on port ${PORT}`),
  );
});
