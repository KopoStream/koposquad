import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const trackedFiles = [
  "app/palvelut/page.tsx",
  "app/tools/guides.ts",
  "app/data/members.ts",
];

const snapshotPath = path.join(
  root,
  "scripts/news-snapshot.json"
);

const snapshot = {};

for (const file of trackedFiles) {
  const fullPath = path.join(root, file);

  if (fs.existsSync(fullPath)) {
    snapshot[file] = fs.readFileSync(fullPath, "utf8");
    console.log(`OK: ${file}`);
  } else {
    console.log(`Tiedostoa ei löydy: ${file}`);
  }
}

if (!fs.existsSync(snapshotPath)) {
  fs.writeFileSync(
    snapshotPath,
    JSON.stringify(snapshot, null, 2),
    "utf8"
  );

  console.log("Uutisseurannan lähtötilanne tallennettu.");
} else {
  console.log("Lähtötilanne on jo olemassa.");
}