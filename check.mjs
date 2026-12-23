// Checks apps.json: node check.mjs [path]. Radica and Liliput run it on the copy they are about to take.
import { readFileSync } from "node:fs";

const FIELDS = ["id", "name", "label", "what", "group", "key", "web", "repo", "author"];
const GROUPS = ["communication", "media", "tools", "identity"];
const { version, apps } = JSON.parse(readFileSync(process.argv[2] ?? new URL("apps.json", import.meta.url), "utf8"));

const errors = [];
if (version !== 1) errors.push(`version must be 1, got ${version}`);
if (!Array.isArray(apps) || !apps.length) errors.push("apps must be a non-empty list");
const ids = new Set(), keys = new Set();
for (const a of Array.isArray(apps) ? apps : []) {
  const bad = (msg) => errors.push(`${a.id ?? a.name ?? "?"}: ${msg}`);
  for (const [f, v] of Object.entries(a)) {
    if (!FIELDS.includes(f)) bad(`unknown field "${f}"`);
    else if (typeof v !== "string" || !v.trim()) bad(`"${f}" must be a non-empty text`);
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.id ?? "")) bad("id must be lowercase words joined by -");
  if (!a.name) bad("name is missing");
  if (!GROUPS.includes(a.group)) bad(`group must be one of ${GROUPS.join(", ")}`);
  if (a.key && !/^[1-9A-HJ-NP-Za-km-z]{32,50}$/.test(a.key)) bad("key is not a Freenet contract key");
  for (const f of ["web", "repo"]) if (a[f] && !/^https:\/\/[^\s"<>]+$/.test(a[f])) bad(`${f} must be an https:// address`);
  if (!a.key && !a.web && !a.repo) bad("needs a key, web or repo to open");
  if (ids.has(a.id)) bad("id is used twice");
  if (a.key && keys.has(a.key)) bad("key is used twice");
  ids.add(a.id); keys.add(a.key);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`apps.json: ${apps.length} apps, ok`);
