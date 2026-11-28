import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const htmlFiles = fs.readdirSync(root).filter((name) => name.endsWith(".html"));
const errors = [];
const anchorsByFile = new Map();

for (const file of htmlFiles) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  const anchors = new Set([...source.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]));
  anchorsByFile.set(file, anchors);

  let scriptIndex = 0;
  for (const match of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const attrs = match[1] || "";
    const code = match[2] || "";
    if (/\bsrc\s*=/.test(attrs) || /type\s*=\s*["']application\/(?:ld\+)?json["']/i.test(attrs) || !code.trim()) continue;
    scriptIndex += 1;
    try {
      new vm.Script(code, { filename: file + ":inline-script-" + scriptIndex });
    } catch (error) {
      errors.push(file + ": inline script " + scriptIndex + ": " + error.message);
    }
  }
}

for (const file of htmlFiles) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  for (const match of source.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
    const value = match[1].trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|\/\/)/i.test(value)) continue;
    const [pathname, fragment] = value.split("#", 2);
    const target = pathname ? path.resolve(root, decodeURIComponent(pathname.split("?")[0])) : path.join(root, file);
    if (pathname && !fs.existsSync(target)) {
      errors.push(file + ": missing local asset " + value);
      continue;
    }
    if (fragment) {
      const targetFile = pathname ? path.basename(target) : file;
      const anchors = anchorsByFile.get(targetFile);
      if (anchors && !anchors.has(decodeURIComponent(fragment))) {
        errors.push(file + ": missing anchor " + value);
      }
    }
  }
}

if (errors.length) {
  console.error("LEADORA site validation failed:");
  for (const error of errors) console.error(" - " + error);
  process.exit(1);
}
console.log("LEADORA site validation passed: " + htmlFiles.length + " HTML pages checked.");
