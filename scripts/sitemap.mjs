// Generates public/sitemap.xml from src/routes/manifest.ts and src/content/site.ts.
// Runs before tsc/vite in `pnpm build`. Uses tsx to import the TypeScript directly.
import { writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// tsx handles the "@/…" alias only via tsconfig paths, so we resolve through a tiny shim
// that imports the two modules relatively and prints JSON. Keeps this file dependency-free.
const shim = `
  import { routes } from "../src/routes/manifest.ts";
  import { site } from "../src/content/site.ts";
  console.log(JSON.stringify({ routes, url: site.url }));
`;
const shimPath = path.join(root, "node_modules", ".sitemap-shim.mts");
writeFileSync(shimPath, shim);
// Spawn node directly on tsx's CLI (no shell) so paths with spaces work on Windows.
const tsxCli = createRequire(import.meta.url).resolve("tsx/cli");
const res = spawnSync(process.execPath, [tsxCli, shimPath], { cwd: root, encoding: "utf8" });
if (res.status !== 0) {
  console.error(res.stderr || res.stdout);
  process.exit(1);
}
const { routes, url } = JSON.parse(res.stdout.trim().split("\n").pop());
const base = String(url).replace(/\/$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error(`site.url must be an absolute origin, got: ${url}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const entries = routes
  .filter((r) => !r.noindex && !r.path.includes("*") && !r.path.includes(":"))
  .map(
    (r) => `  <url>
    <loc>${base}${r.path === "/" ? "/" : r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq ?? "monthly"}</changefreq>
    <priority>${(r.priority ?? 0.5).toFixed(1)}</priority>
  </url>`,
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
writeFileSync(path.join(root, "public", "sitemap.xml"), xml);

// robots.txt carries the absolute sitemap URL
const robots = `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`;
writeFileSync(path.join(root, "public", "robots.txt"), robots);
console.log(`sitemap: ${entries.split("<url>").length - 1} urls → public/sitemap.xml`);
