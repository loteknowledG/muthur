import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { strToU8, zipSync } from "fflate";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = resolve(root, "docs/ONE-NIGHT-MUTHURLOAD.md");
const outputPath = resolve(root, "docs/loads/one-night-muthurload.muthur.load");
const sourceUrl = "https://github.com/loteknowledG/muthur/blob/main/docs/ONE-NIGHT-MUTHURLOAD.md";
const capturedAt = "2026-08-02T00:00:00.000Z";
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const json = (value) => strToU8(JSON.stringify(value, null, 2));

const content = new Uint8Array(await readFile(sourcePath));
const bookmark = {
  id: 20260802,
  url: sourceUrl,
  domain: "github.com",
  title: "One Night Muthurload",
  note: "The night local-first knowledge learned how to travel.",
  collection: "MUTHUR Docs",
  palette: "grid",
  mark: "M",
};
const scrap = json({ type: "keepseek.scrap", version: 1, provenance: { sourceUrl, capturedAt }, bookmark });
const objects = [
  { path: "content/one-night-muthurload.md", mediaType: "text/markdown; charset=utf-8", bytes: content.length, sha256: hash(content) },
  { path: "scraps/scrap.json", mediaType: "application/json", bytes: scrap.length, sha256: hash(scrap) },
];
const canonical = [...objects].sort((a, b) => a.path.localeCompare(b.path)).map(({ path, sha256 }) => ({ path, sha256 }));
const rootHash = hash(json(canonical));
const index = json({ rootHash, objects });
const manifest = json({
  format: "muthurload",
  version: "0.1",
  title: "One Night Muthurload",
  entrypoint: "indexes/root.json",
  provenance: { sourceUrl, capturedAt },
  hashing: { algorithm: "SHA-256", root: rootHash },
});

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, zipSync({
  "manifest.json": [manifest, { level: 6 }],
  "indexes/root.json": [index, { level: 6 }],
  "scraps/scrap.json": [scrap, { level: 6 }],
  "content/one-night-muthurload.md": [content, { level: 6 }],
}));

console.log(JSON.stringify({ outputPath, rootHash, objects: objects.length }, null, 2));
