import mongoose, { Schema, Document } from "mongoose";

export interface IRestaurant extends Document {
  name: string;
  description?: string;
  image?: string;
  cuisine?: string[];
  menuItems: mongoose.Types.ObjectId[];
  rating?: number;
  address: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
}

const RestaurantSchema = new Schema<IRestaurant>({
  name: { type: String, required: true },
  description: { type: String },
  image: { type: String },
  cuisine: [{ type: String }],
  menuItems: [{ type: Schema.Types.ObjectId, ref: "MenuItem" }],
  rating: { type: Number, default: 0 },
  address: {
    street: String,
    city: String,
    state: String,
    zip: String,
    country: String,
  },
}, { timestamps: true });

export default mongoose.model<IRestaurant>("Restaurant", RestaurantSchema);
