import { MenuItem } from "../models/index.js";

/**
 * Returns visible nested menu tree for current user's permission Set<string>.
 * Groups are included only if they have at least one visible child.
 * Leaves are visible if required_permission_key is null OR in user's set.
 */
export async function buildVisibleMenuTree(userPermissions) {
  const items = await MenuItem.find({ is_active: true }).sort({ order_index: 1, _id: 1 }).lean();

  const byParent = new Map();
  for (const it of items) {
    const pid = it.parent ? String(it.parent) : "root";
    if (!byParent.has(pid)) byParent.set(pid, []);
    byParent.get(pid).push(it);
  }

  function canSee(leaf) {
    const key = leaf.required_permission_key?.trim();
    return !key || userPermissions.has(key);
  }

  function build(pid = "root") {
    const children = byParent.get(pid) || [];
    const out = [];
    for (const node of children) {
      if (node.is_group) {
        const kids = build(String(node._id));
        if (kids.length > 0) {
          out.push({
            id: String(node._id),
            title: node.title,
            slug: node.slug,
            icon: node.icon,
            isGroup: true,
            children: kids
          });
        }
      } else if (canSee(node)) {
        out.push({
          id: String(node._id),
          title: node.title,
          slug: node.slug,
          icon: node.icon,
          isGroup: false,
          route: node.route_path,
          permission: node.required_permission_key || null
        });
      }
    }
    return out;
  }

  return build("root");
}
