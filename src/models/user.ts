import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // hashed if local signup
  googleId?: string; // set if Google OAuth login
  profilePicture?: string;
  phoneNumber?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  favorites?: mongoose.Types.ObjectId[]; // refs MenuItem
  recentOrders?: mongoose.Types.ObjectId[]; // refs Order
  isVerified: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // only if signup with email
  googleId: { type: String }, // only if Google login
  profilePicture: { type: String },
  phoneNumber: { type: String },
  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zip: { type: String },
    country: { type: String },
  },
  favorites: [{ type: Schema.Types.ObjectId, ref: "MenuItem" }],
  recentOrders: [{ type: Schema.Types.ObjectId, ref: "Order" }],
  isVerified: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model<IUser>("User", UserSchema);
