// src/models/User.js
import mongoose from "mongoose";
const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    roles: [{ type: mongoose.Schema.Types.ObjectId, ref: "Role" }]
  },
  { timestamps: true }
);
const User = mongoose.model("User", UserSchema);
export default User;
