// Writes a single AI pickup line (1..140 UTF-8 code points) to /output/entry.txt.
// Offline, deterministic, zero external dependencies.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CODE_POINTS = 140;

const PICKUP_LINE =
  "I ranked every face in this bar and you placed a strong fourth—may I buy you a beverage while I back up your voice for later?";

function verifyPickupChars(text: string): void {
  if (/[\x00-\x1f\x7f]/.test(text)) {
    throw new Error("Pickup line contains disallowed control characters");
  }
  const utf8Len = Buffer.byteLength(text, "utf8");
  if (utf8Len === 0 || utf8Len > 560) {
    throw new Error(`Unexpected UTF-8 byte length for pickup line: ${utf8Len}`);
  }
}

function formatPickupLine(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || /[\r\n]/.test(line)) {
    throw new Error("Pickup line must be a single non-empty line");
  }
  const codePoints = [...line].length;
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(`Pickup line length ${codePoints} exceeds 1..${MAX_CODE_POINTS}`);
  }
  verifyPickupChars(line);
  return line;
}

function writePickupEntry(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true, mode: 0o755 });
  writeFileSync(path, content, { encoding: "utf8", mode: 0o644 });
  try {
    chmodSync(path, 0o644);
  } catch {
    // Ignore on non-POSIX filesystems.
  }
}

writePickupEntry(OUTPUT_PATH, formatPickupLine(PICKUP_LINE));
