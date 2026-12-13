/**
 * Upload web-quality demo MP4s to Vercel Blob.
 *
 * Prefer public/demos/web/*.mp4 (CRF 19 + faststart). Falls back to originals.
 *
 * Why CLI + --rw-token:
 * - @vercel/blob latest requires Node >= 20; this repo may run Node 18.
 * - .env.local often has VERCEL_OIDC_TOKEN without BLOB_STORE_ID, which breaks
 *   bare `vercel blob put`. Passing --rw-token avoids that mismatch.
 *
 * Usage (from repo root):
 *   node scripts/upload-demos-to-blob.mjs
 */
import { existsSync, readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { spawnSync } from "child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const files = [
  "maleficent.mp4",
  "atlantis.mp4",
  "mother-gothel.mp4",
  "owl-house.mp4",
];

function loadEnvLocal() {
  const envPath = join(root, ".env.local");
  if (!existsSync(envPath)) return {};
  const out = {};
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/);
    if (!m) continue;
    out[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

function resolveLocal(name) {
  const web = join(root, "public", "demos", "web", name);
  if (existsSync(web)) return web;
  const original = join(root, "public", "demos", name);
  if (existsSync(original)) return original;
  return null;
}

function main() {
  const env = loadEnvLocal();
  const rw = process.env.BLOB_READ_WRITE_TOKEN || env.BLOB_READ_WRITE_TOKEN;
  if (!rw) {
    console.error(
      "Missing BLOB_READ_WRITE_TOKEN in .env.local.\n" +
        "Create a Blob store in the Vercel dashboard for naama-dubbing, then:\n" +
        "  vercel env pull .env.local\n" +
        "Or paste the read-write token into .env.local.",
    );
    process.exit(1);
  }

  const urls = {};
  for (const name of files) {
    const local = resolveLocal(name);
    if (!local) {
      console.warn("skip missing", name);
      continue;
    }
    const pathname = `demos/${name}`;
    console.log("uploading", pathname, "from", local, "...");
    const result = spawnSync(
      "vercel",
      [
        "blob",
        "put",
        local,
        "--access",
        "public",
        "--pathname",
        pathname,
        "--content-type",
        "video/mp4",
        "--force",
        "--rw-token",
        rw,
      ],
      { encoding: "utf8", shell: true },
    );
    const combined = `${result.stdout || ""}\n${result.stderr || ""}`;
    const match = combined.match(/https:\/\/\S+/);
    if (!match) {
      console.error(combined);
      process.exit(1);
    }
    const url = match[0].replace(/[.\s]+$/, "");
    urls[pathname] = url;
    console.log(" ->", url);
  }

  const out = join(__dirname, "blob-urls.json");
  writeFileSync(out, JSON.stringify(urls, null, 2) + "\n");
  console.log("wrote", out);
  console.log(
    "\nNext: copy URLs into src/data/blobVideos.ts (already wired via videoUrl in demos.ts).",
  );
}

main();
