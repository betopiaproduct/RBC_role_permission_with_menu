// src/models/Role.js
import mongoose from "mongoose";

const RoleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Permission" }]
  },
  { timestamps: true }
);

const Role = mongoose.model("Role", RoleSchema);
export default Role;
