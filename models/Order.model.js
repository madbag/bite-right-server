const { Schema, model } = require("mongoose");

const orderSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    restaurant: {
      type: Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },
    items: [
      {
        menuItem: String,
        name: String, // snapshot
        price: Number, // snapshot
        quantity: Number,
      },
    ],
    restaurantId: String,
  },
  { timestamps: true }
);

module.exports = model("Order", orderSchema);
