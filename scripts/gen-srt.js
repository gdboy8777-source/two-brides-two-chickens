// Generate SRT subtitle file from master_timing.json
// Run: node scripts/gen-srt.js  (outputs dist/two-brides-two-chickens.srt)
const fs = require("fs");
const path = require("path");

const data = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "src", "data", "master_timing.json"), "utf8")
);
const entries = data.entries;

function fmt(sec) {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const milli = ms % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(milli).padStart(3, "0")}`;
}

const lines = [];
entries.forEach((e, i) => {
  lines.push(String(i + 1));
  lines.push(`${fmt(e.start_sec)} --> ${fmt(e.end_sec)}`);
  lines.push(e.text || "");
  lines.push("");
});

const outDir = path.join(__dirname, "..", "dist");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "two-brides-two-chickens.srt");
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`SRT written: ${outPath} (${entries.length} entries)`);
