import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
  title: String,
  imageUrl: String,
  category: String,
}, { timestamps: true });

export default mongoose.model("Gallery", gallerySchema);
