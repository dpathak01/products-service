import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    description: String,
    price: { type: Number, required: true },
    images: [String],
    createdBy: { type: String, required: true }
  },
  { timestamps: true }
);

export const ProductModel = mongoose.model('Product', ProductSchema);
