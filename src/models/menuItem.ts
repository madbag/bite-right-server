import mongoose, { Document, Schema } from "mongoose";

export interface IMenuItem extends Document {
  name: string;
  description?: string;
  price: number;
  image?: string;
  category?: string; // e.g., Pizza, Drinks
  restaurant: mongoose.Types.ObjectId; // relation
}

const MenuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String },
  category: { type: String },
  restaurant: { type: Schema.Types.ObjectId, ref: "Restaurant", required: true },
}, { timestamps: true });

export default mongoose.model<IMenuItem>("MenuItem", MenuItemSchema);
