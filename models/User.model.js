const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, "Invalid email"],
  },
  password: {
    type: String, // optional if using Google auth
  },
  name: { type: String, required: true },
  avatarUrl: { type: String, default: "default_avatar_url_here" },
  role: { type: String, default: "customer" },

  favourites: [
    {
      type: Schema.Types.ObjectId,
      ref: "Restaurant", // or MenuItem if you prefer
    },
  ],

  cart: [
    {
      _id: false,
      menuItemId: { type: Schema.Types.ObjectId, ref: "MenuItem" },
      quantity: { type: Number, default: 1, required: true },
    },
  ],
});

module.exports = model("User", userSchema);
