import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Photo from "./models/photoModel.js";
import photoRoutes from "./routes/photoRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1e9);
    cb(
      null,
      "original_" +
        file.originalname.split(".")[0] +
        "_" +
        uniqueSuffix +
        path.extname(file.originalname)
    );
  },
});
const upload = multer({ storage });

app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/photos", photoRoutes);

app.get("/", (req, res) => {
  res.send("📸 Local image upload + MongoDB CRUD working ✅");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
