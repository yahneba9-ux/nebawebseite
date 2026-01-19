import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const targetPath = args[0] ? path.resolve(args[0]) : process.cwd();

// Hier habe ich alle Ordner hinzugefügt, die du "rausziehen" wolltest
const ignoreList = [
  "node_modules",
  ".next",
  ".git",
  ".vscode",
  "node_modules",
  "db",               // Datenbank-Files raus
  "examples",         // Beispiele raus
  "mini-services",    // Raus
  "prisma",           // Prisma-Setup raus
  "scripts",          // Interne Skripte raus
  "skills",           // Skills-Ordner (sehr groß) raus
  "__MACOSX",
  "dist",
  "build"
];

// Dateien, die wir auch nicht sehen wollen (Configs etc.)
const ignoreFiles = [
  "bun.lock",
  "package-lock.json",
  "yarn.lock",
  "Caddyfile",
  ".dockerignore",
  ".gitignore",
  "eslint.config.mjs",
  "postcss.config.mjs",
  "README.md",
  "UPGRADE_SUMMARY.md",
  "SUPABASE_MIGRATION_GUIDE.md",
  "next-env.d.ts",
  "components.json"
];

function printTree(dir, prefix = "") {
  if (!fs.existsSync(dir)) return;

  let items;
  try {
    items = fs.readdirSync(dir);
  } catch (e) { return; }

  // Filtern: Nur was nicht in der Liste ist und kein Mac-Müll ist
  const filteredItems = items.filter(item => {
    const isIgnoredDir = ignoreList.includes(item);
    const isIgnoredFile = ignoreFiles.includes(item);
    const isMacTrash = item.startsWith("._");
    return !isIgnoredDir && !isIgnoredFile && !isMacTrash;
  });

  filteredItems.forEach((item, index) => {
    const fullPath = path.join(dir, item);
    let stats;
    try { stats = fs.statSync(fullPath); } catch (e) { return; }
    
    const isLast = index === filteredItems.length - 1;
    const connector = isLast ? "└── " : "├── ";
    
    console.log(`${prefix}${connector}${item}`);

    if (stats.isDirectory()) {
      const childPrefix = isLast ? "    " : "│   ";
      printTree(fullPath, prefix + childPrefix);
    }
  });
}

console.log(`\n📂 Kern-Struktur von: ${targetPath}`);
console.log("--------------------------------------------------\n");

printTree(targetPath);

console.log("\n--------------------------------------------------");
console.log("✅ Nur App-relevante Pfade angezeigt.\n");