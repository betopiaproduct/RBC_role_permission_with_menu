import express from "express";
import cors from "cors";
import morgan from "morgan";
import { attachUser } from "./middlewares/attachUser.js";
import adminRoutes from "./routes/admin.js";
import meRoutes from "./routes/me.js";
import demoRoutes from "./routes/demoRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// hydrate req.user (from DB roles→permissions) and merge X-Permissions
app.use(attachUser);

app.get("/health", (_req, res) => res.json({ ok: true, service: "rbac-mongo-express" }));

// API routes
app.use(adminRoutes);
app.use(meRoutes);
app.use(demoRoutes);

// 404
app.use((_req, res) => res.status(404).json({ error: "Not Found" }));

export default app;
