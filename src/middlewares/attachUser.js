import { User } from "../models/index.js";

/**
 * Demo auth:
 * - Reads X-User-Id to load user -> roles -> permissions (from DB)
 * - Optionally merges X-Permissions (CSV) to ease manual testing
 */
export async function attachUser(req, _res, next) {
  try {
    const id = req.header("X-User-Id");
    let perms = new Set();
    let userDoc = null;

    if (id) {
      userDoc = await User.findById(id).populate({
        path: "roles",
        populate: { path: "permissions" }
      });
      if (userDoc) {
        for (const role of userDoc.roles || []) {
          for (const p of role.permissions || []) perms.add(p.key);
        }
      }
    }

    const extra = (req.header("X-Permissions") || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    extra.forEach(k => perms.add(k));

    req.user = {
      id: userDoc?._id?.toString() || "guest",
      email: userDoc?.email || null,
      name: userDoc?.name || null,
      roles: (userDoc?.roles || []).map(r => r.name),
      permissions: perms // Set<string>
    };
    next();
  } catch (e) {
    next(e);
  }
}
