import mongoose, { Document, Schema } from "mongoose";

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  restaurant: mongoose.Types.ObjectId;
  items: {
    menuItem: mongoose.Types.ObjectId;
    quantity: number;
  }[];
  totalAmount: number;
  status: "Pending" | "Accepted" | "Preparing" | "Out for Delivery" | "Delivered" | "Cancelled";
  paymentStatus: "Unpaid" | "Paid" | "Refunded";
  stripeSessionId?: string;
}

const OrderSchema = new Schema<IOrder>({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  restaurant: { type: Schema.Types.ObjectId, ref: "Restaurant", required: true },
  items: [
    {
      menuItem: { type: Schema.Types.ObjectId, ref: "MenuItem" },
      quantity: { type: Number, required: true },
    }
  ],
  totalAmount: { type: Number, required: true },
  status: { type: String, default: "Pending" },
  paymentStatus: { type: String, default: "Unpaid" },
  stripeSessionId: { type: String },
}, { timestamps: true });

export default mongoose.model<IOrder>("Order", OrderSchema);
