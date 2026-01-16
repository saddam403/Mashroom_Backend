import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  public_id: { type: String, required: true }
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, index: true, unique: true },
  description: { type: String },
  price: { type: Number, default: 0 },
  weight: { type: Number, default: 0 },
  images: [ImageSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Product', ProductSchema);
