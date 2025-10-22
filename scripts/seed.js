import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "../src/config/db.js";
import { Permission, Role, User, MenuItem } from "../src/models/index.js";
import { ensureSubjectPermissions } from "../src/services/PermissionService.js";

// helpers
async function ensureRole(name) {
  let role = await Role.findOne({ name });
  if (!role) role = await Role.create({ name, permissions: [] });
  return role;
}
async function ensureUser(email, name) {
  let user = await User.findOne({ email });
  if (!user) user = await User.create({ email, name, roles: [] });
  return user;
}
async function giveRolePermissions(role, keys) {
  const permDocs = await Permission.find({ key: { $in: keys } });
  const need = new Set(keys);
  const ids = new Set(permDocs.map(d => String(d._id)));
  // create missing keys
  for (const k of keys) {
    if (!permDocs.find(p => p.key === k)) {
      const doc = await Permission.create({ key: k });
      ids.add(String(doc._id));
    }
  }
  role.permissions = [...ids];
  await role.save();
}

async function upsertMenuItem(payload) {
  const existing = await MenuItem.findOne({ title: payload.title, parent: payload.parent || null });
  if (existing) return existing;
  return MenuItem.create(payload);
}

async function main() {
  await connectDB();

  // 1) Create some Subjects & permissions (JobGrade, Designation, LeaveType, ...)
  await ensureSubjectPermissions("JobGrade");
  await ensureSubjectPermissions("Designation");
  await ensureSubjectPermissions("LeaveType");
  await ensureSubjectPermissions("LeaveGroupAssign");
  await ensureSubjectPermissions("LeavePolicy");
  await ensureSubjectPermissions("LeaveGroup");
  await ensureSubjectPermissions("LeaveApply");

  // 2) Seed nested sidebar like your screenshot
  const employeeMgmt = await upsertMenuItem({ title: "Employee Management", slug: "employee-management", is_group: true, order_index: 2 });
  const setup        = await upsertMenuItem({ title: "Setup", slug: "setup", is_group: true, order_index: 1, parent: employeeMgmt._id });
  const workStruct   = await upsertMenuItem({ title: "Work Structure", slug: "work-structure", is_group: true, order_index: 1, parent: setup._id });

  await upsertMenuItem({
    parent: workStruct._id, title: "Job Grade", slug: "job-grade",
    route_path: "/employee/setup/work-structures/job-grades",
    is_group: false, order_index: 1, required_permission_key: "JobGrade-List"
  });
  await upsertMenuItem({
    parent: workStruct._id, title: "Designation", slug: "designation",
    route_path: "/employee/setup/work-structures/designations",
    is_group: false, order_index: 2, required_permission_key: "Designation-List"
  });

  const leaveMgmt   = await upsertMenuItem({ title: "Leave Management", slug: "leave-management", is_group: true, order_index: 3 });
  const leaveSetup  = await upsertMenuItem({ parent: leaveMgmt._id, title: "Leave Setup", slug: "leave-setup", is_group: true, order_index: 1 });

  await upsertMenuItem({ parent: leaveSetup._id, title: "Leave Types", slug: "leave-types", route_path: "/leave/setup/types", is_group: false, order_index: 1, required_permission_key: "LeaveType-List" });
  await upsertMenuItem({ parent: leaveSetup._id, title: "Leave Group Assign", slug: "leave-group-assign", route_path: "/leave/setup/group-assign", is_group: false, order_index: 2, required_permission_key: "LeaveGroupAssign-List" });
  await upsertMenuItem({ parent: leaveSetup._id, title: "Leave Policies", slug: "leave-policies", route_path: "/leave/setup/policies", is_group: false, order_index: 3, required_permission_key: "LeavePolicy-List" });
  await upsertMenuItem({ parent: leaveSetup._id, title: "Leave Group", slug: "leave-group", route_path: "/leave/setup/groups", is_group: false, order_index: 4, required_permission_key: "LeaveGroup-List" });

  const leave       = await upsertMenuItem({ parent: leaveMgmt._id, title: "Leave", slug: "leave", is_group: true, order_index: 2 });
  await upsertMenuItem({ parent: leave._id, title: "Leave Apply", slug: "leave-apply", route_path: "/leave/apply", is_group: false, order_index: 1, required_permission_key: "LeaveApply-List" });

  // 3) Create role & user and grant permissions to see the above leaves
  const hrAdmin = await ensureRole("HR Admin");
  await giveRolePermissions(hrAdmin, [
    "JobGrade-List","Designation-List",
    "LeaveType-List","LeaveGroupAssign-List","LeavePolicy-List","LeaveGroup-List",
    "LeaveApply-List"
  ]);

  const user = await ensureUser("hradmin@example.com", "HR Admin");
  if (!user.roles.find(r => String(r) === String(hrAdmin._id))) {
    user.roles.push(hrAdmin._id);
    await user.save();
  }

  console.log("🌱 Seed complete.");
  process.exit(0);
}

main().catch(err => { console.error(err); process.exit(1); });
