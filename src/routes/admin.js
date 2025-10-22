import express from "express";
import AdminController from "../controllers/AdminController.js";

const router = express.Router();

// Create a subject and auto-generate permissions like Subject-List, Subject-Create, ...
router.post("/admin/subjects", AdminController.createSubject);

// Create a menu item (nested tree node)
router.post("/admin/menu-items", AdminController.createMenuItem);

export default router;
