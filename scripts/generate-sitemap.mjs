import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const rawBase = process.env.URL || process.env.DEPLOY_PRIME_URL || process.env.VITE_SITE_URL;
if (!rawBase) {
  console.warn("Sitemap: no public site URL configured; keeping the fallback sitemap. Set VITE_SITE_URL when building outside Netlify.");
  process.exit(0);
}
const base = new URL(rawBase).origin;
const paths = ["/", "/blog", "/privacy-policy", "/terms-of-service"];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => `  <url><loc>${base}${path}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(resolve("public/sitemap.xml"), xml, "utf8");
