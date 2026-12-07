import fs from "node:fs";
import path from "node:path";

// Next.js 16 static export writes RSC segment files under nested `__next.<seg>/__PAGE__.txt`
// while client-side Link prefetchers may request flat `__next.<seg>.__PAGE__.txt`.
// Copying nested segment files to flat dotted twins eliminates all 404 console errors on Apache/cPanel.
const outDir = path.resolve("out");

function mirrorSegmentFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("__next.")) {
        const subEntries = fs.readdirSync(full, { withFileTypes: true });
        for (const sub of subEntries) {
          if (sub.isFile() && sub.name.endsWith(".txt")) {
            const src = path.join(full, sub.name);
            const flatDest = path.join(dir, `${entry.name}.${sub.name}`);
            fs.copyFileSync(src, flatDest);
          }
        }
      }
      mirrorSegmentFiles(full);
    }
  }
}

if (fs.existsSync(outDir)) {
  mirrorSegmentFiles(outDir);
  console.log("Static RSC segment files mirrored for zero-404 cPanel hosting.");
}
