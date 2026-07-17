import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });
console.log('loaded MONGO_URI present:', !!process.env.MONGO_URI);
console.log('MONGO_URI value starts:', process.env.MONGO_URI ? process.env.MONGO_URI.slice(0,30) : 'missing');
