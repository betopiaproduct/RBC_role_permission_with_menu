export function requirePermission(key) {
  return (req, res, next) => {
    const set = req.user?.permissions || new Set();
    if (!set.has(key)) return res.status(403).json({ error: "Forbidden", missing: key });
    next();
  };
}
