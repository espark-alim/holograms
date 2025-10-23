
import mongoose from "mongoose";

const photoSchema = new mongoose.Schema({
  photo_id: { type: Number, required: true, unique: true },
  filename: { type: String, required: true },
  photo_url: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Photos", photoSchema);
