import Joi from "joi";
import { ensureSubjectPermissions } from "../services/PermissionService.js";
import { MenuItem } from "../models/index.js";

const subjectSchema = Joi.object({
  subject: Joi.string().min(2).required(),
  actions: Joi.array().items(Joi.string().min(2)).optional()
});

const menuItemSchema = Joi.object({
  parent: Joi.string().allow(null, "").optional(),      // parent MenuItem _id
  title: Joi.string().required(),
  slug: Joi.string().required(),
  route_path: Joi.string().allow(null, "").optional(),
  icon: Joi.string().allow(null, "").optional(),
  order_index: Joi.number().integer().min(0).default(0),
  is_group: Joi.boolean().default(false),
  required_permission_key: Joi.string().allow(null, "").optional()
});

export default {
  // POST /admin/subjects
  createSubject: async (req, res) => {
    const { value, error } = subjectSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });
    const keys = await ensureSubjectPermissions(value.subject, value.actions);
    res.status(201).json({ ok: true, subject: value.subject, permissions: keys });
  },

  // POST /admin/menu-items
  createMenuItem: async (req, res) => {
    const { value, error } = menuItemSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const doc = await MenuItem.create({
      parent: value.parent || null,
      title: value.title,
      slug: value.slug,
      route_path: value.route_path || null,
      icon: value.icon || null,
      order_index: value.order_index,
      is_group: value.is_group,
      required_permission_key: value.required_permission_key || null
    });

    res.status(201).json({ ok: true, item: doc });
  }
};
