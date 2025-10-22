import express from "express";
import DemoController from "../controllers/DemoController.js";
import { requirePermission } from "../middlewares/requirePermission.js";

const r = express.Router();

// Example domain "JobGrade" endpoints (map to your actual pages)
r.get("/employee/setup/work-structures/job-grades",
  requirePermission("JobGrade-List"),
  DemoController.list
);
r.post("/employee/setup/work-structures/job-grades",
  requirePermission("JobGrade-Create"),
  DemoController.create
);
r.get("/employee/setup/work-structures/job-grades/export",
  requirePermission("JobGrade-Export"),
  DemoController.exportData
);

export default r;
