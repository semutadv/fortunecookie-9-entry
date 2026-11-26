// Fortune Cookie Funnies for Engineers — entry program.
// Bakes a single fortune-cookie line into the output as entry.txt.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "You will find the bug exactly one minute after the demo ends, in front of everyone you were trying to impress.";

function cookieOutDir(): string {
  const env = process.env.OUTPUT_DIR;
  if (env && env.trim().length > 0) return env;
  return "/output";
}

function wipeContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

const cookieDir = cookieOutDir();
wipeContents(cookieDir);
writeFileSync(join(cookieDir, "entry.txt"), FORTUNE + "\n", "utf8");
console.log("fortune baked:", FORTUNE.length, "characters");
