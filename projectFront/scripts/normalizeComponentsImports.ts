/* eslint-disable no-console */
import * as fs from "fs";
import * as path from "path";

type Pattern = {
  re: RegExp;
  repl: (match: string, p1: string) => string;
};

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

// پوشش: import/export from "...", require("..."), import("...")
// هدف: هر چیزی که با "@/components" شروع می‌شود (case-insensitive) -> "@/Components"
const patterns: Pattern[] = [
  // import ... from "..."
  {
    re: /from\s+['"]@\/components(\/[^'"]*)['"]/gi,
    repl: (_m, p1) => `from "@/Components${p1}"`,
  },
  // export ... from "..."
  {
    re: /export\s+[^;]*\s+from\s+['"]@\/components(\/[^'"]*)['"]/gi,
    repl: (_m, p1) => `export * from "@/Components${p1}"`,
  },
  // require("...")
  {
    re: /require\(\s*['"]@\/components(\/[^'"]*)['"]\s*\)/gi,
    repl: (_m, p1) => `require("@/Components${p1}")`,
  },
  // dynamic import("...")
  {
    re: /import\(\s*['"]@\/components(\/[^'"]*)['"]\s*\)/gi,
    repl: (_m, p1) => `import("@/Components${p1}")`,
  },
];

function shouldTouch(fileName: string): boolean {
  return /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(fileName);
}

function fixFile(filePath: string): void {
  const src = fs.readFileSync(filePath, "utf8");
  let out = src;

  for (const { re, repl } of patterns) {
    out = out.replace(re, repl);
  }

  if (out !== src) {
    fs.writeFileSync(filePath, out, "utf8");
    console.log("✔ Fixed:", path.relative(ROOT, filePath));
  }
}

function walk(dir: string): void {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && shouldTouch(entry.name)) {
      fixFile(full);
    }
  }
}

(function main() {
  if (!fs.existsSync(SRC_DIR)) {
    console.error("❌ پوشه‌ی src/ پیدا نشد:", SRC_DIR);
    process.exit(1);
  }

  walk(SRC_DIR);
  console.log("✅ Done normalizing imports to '@/Components/...'");
})();
