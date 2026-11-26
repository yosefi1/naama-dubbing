import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

// Minimal valid silent MP3 frame (very short placeholder for UI demo)
const silentMp3 = Buffer.from(
  "//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA//////////////////////////////////////////////////////////////////8AAAA5TEFNRTMuMTAwBK8AAAAAAAAAABUgJAUHQQAB9gAAAnEA8mXeAAAAAAD/+5DEAAH0AgAAAA0AAAgAAA0AAAAQAAA0gAAB4gAAANIAAAHgAAAAEAAAAAD/+5DEAHH0AgAAAA0AAAgAAA0AAAAQAAA0gAAB4gAAANIAAAHgAAAAEAAAAAD/+5DEDnH0AgAAAA0AAAgAAA0AAAAQAAA0gAAB4gAAANIAAAHgAAAAEAAAAA==",
  "base64",
);

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "demos");
mkdirSync(dir, { recursive: true });

const files = [
  "starlight-heroine.mp3",
  "pixie-whisper.mp3",
  "ocean-queen.mp3",
  "sidekick-spark.mp3",
  "trailer-call.mp3",
  "villain-velvet.mp3",
];

for (const file of files) {
  writeFileSync(join(dir, file), silentMp3);
  console.log("wrote", file);
}
