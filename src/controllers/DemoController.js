// Example protected endpoints for a subject "JobGrade"
export default {
  list: async (_req, res) => res.json({ ok: true, subject: "JobGrade", action: "List" }),
  create: async (req, res) => res.status(201).json({ ok: true, subject: "JobGrade", action: "Create", data: req.body }),
  exportData: async (_req, res) => res.json({ ok: true, subject: "JobGrade", action: "Export" })
};
