import { Permission } from "../models/index.js";

export const DEFAULT_ACTIONS = [
  "List","Create","View","Edit","Delete","Approve","Export","Import","Configure","Report"
];

export function buildKeysForSubject(subject, actions = DEFAULT_ACTIONS) {
  const S = String(subject).trim();
  return actions.map(a => `${S}-${a}`);
}

export async function ensureSubjectPermissions(subject, actions = DEFAULT_ACTIONS) {
  const keys = buildKeysForSubject(subject, actions);
  const created = [];
  for (const key of keys) {
    let doc = await Permission.findOne({ key });
    if (!doc) doc = await Permission.create({ key });
    created.push(doc.key);
  }
  return created;
}
