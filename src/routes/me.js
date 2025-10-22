import express from "express";
import { buildVisibleMenuTree } from "../services/MenuTreeService.js";

const router = express.Router();

// Sidebar: nested tree filtered by current user's permissions
router.get("/me/menu-tree", async (req, res) => {
  const set = req.user?.permissions || new Set();
  const tree = await buildVisibleMenuTree(set);
  res.json({ tree });
});

export default router;
