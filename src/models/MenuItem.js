// src/models/MenuItem.js
import mongoose from "mongoose";
const MenuItemSchema = new mongoose.Schema(
  {
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", default: null },
    title: { type: String, required: true },
    slug: { type: String, required: true },
    route_path: { type: String, default: null },
    icon: { type: String, default: null },
    order_index: { type: Number, default: 0 },
    is_group: { type: Boolean, default: false },
    is_active: { type: Boolean, default: true },
    required_permission_key: { type: String, default: null }
  },
  { timestamps: true }
);
const MenuItem = mongoose.model("MenuItem", MenuItemSchema);
export default MenuItem;
