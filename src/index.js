import app from "./app.js";
import { connectDB } from "./db.js";
import { config } from "dotenv";

config();
connectDB();
const PORT = process.env.PORT
app.listen(PORT);
console.log(`Server running on port ${PORT}`);
