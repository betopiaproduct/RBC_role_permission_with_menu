
// src/models/Permission.js
import mongoose from "mongoose";
const PermissionSchema = new mongoose.Schema(
  { key: { type: String, required: true, unique: true, index: true } },
  { timestamps: true }
);
const Permission = mongoose.model("Permission", PermissionSchema);
export default Permission;
