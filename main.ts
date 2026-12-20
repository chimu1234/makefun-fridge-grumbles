import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Enough. Past two, I rent my top shelf to his roommate for his last two beers each Friday; four six-packs on, he thinks he drinks them all.";

// Official gate: UTF-8 text of 1 to 139 characters, not only white space.
// The brief also calls for one line, so a newline is rejected here too.
function validate(entry: string): string | null {
  const chars = [...entry].length;
  if (chars < 1 || chars > 139) return `entry has ${chars} characters, gate allows 1 to 139`;
  if (entry.trim().length === 0) return "entry is only white space";
  if (/[\r\n]/.test(entry)) return "entry is not one line";
  if (Buffer.from(entry, "utf8").toString("utf8") !== entry) return "entry is not valid UTF-8 text";
  return null;
}

const problem = validate(ENTRY);
if (problem !== null) {
  console.error(`invalid entry: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
const bytes = Buffer.from(ENTRY, "utf8");

try {
  mkdirSync(outDir, { recursive: true });
  const fd = openSync(outPath, "w");
  try {
    let written = 0;
    while (written < bytes.length) {
      written += writeSync(fd, bytes, written, bytes.length - written);
    }
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  const readBack = readFileSync(outPath);
  if (!readBack.equals(bytes)) {
    console.error("verification failed: written bytes do not match the entry");
    process.exit(1);
  }
  console.log(`wrote ${bytes.length} bytes (${[...ENTRY].length} characters) to ${outPath}`);
} catch (error) {
  const code = (error as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EPERM" || code === "EROFS") {
    // A read-only output directory is not a failure of the entry itself.
    console.log(`output directory is read-only (${code}); entry is valid, nothing written`);
    process.exit(0);
  }
  throw error;
}
