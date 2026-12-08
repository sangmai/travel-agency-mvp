#!/usr/bin/env node
/**
 * Checks title and meta description lengths across guides and blog posts.
 *
 * Google truncates titles past ~60 characters and descriptions past ~160; below
 * 110 characters a description leaves half the snippet empty. Checking this at
 * prebuild keeps a new batch of articles from reintroducing the same fault.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.join(import.meta.dirname, "..");
const MAX_TITLE = 60;
const MIN_DESC = 110;
const MAX_DESC = 160;

const dossiers = ["content/guides", "content/blog"];
const fautes = [];
let total = 0;

for (const dir of dossiers) {
  const abs = path.join(ROOT, dir);
  for (const nom of readdirSync(abs).sort()) {
    if (!nom.endsWith(".json")) continue;
    total++;
    const rel = `${dir}/${nom}`;
    const data = JSON.parse(readFileSync(path.join(abs, nom), "utf8"));
    const t = typeof data.title === "string" ? data.title.trim() : "";
    const d = typeof data.description === "string" ? data.description.trim() : "";
    if (t.length > MAX_TITLE) {
      fautes.push(`${rel} : title de ${t.length} caractères (max ${MAX_TITLE})`);
    }
    if (d.length < MIN_DESC || d.length > MAX_DESC) {
      fautes.push(`${rel} : description de ${d.length} caractères (attendu ${MIN_DESC}–${MAX_DESC})`);
    }
  }
}

if (fautes.length > 0) {
  console.error(`\nlongueurs : ${fautes.length} réserve(s) sur ${total} pages :\n`);
  for (const f of fautes) console.error(`  ✗ ${f}`);
  console.error("");
  process.exit(1);
}

console.log(`longueurs : ${total} pages vérifiées (titres ≤ ${MAX_TITLE}c, descriptions ${MIN_DESC}–${MAX_DESC}c)`);
