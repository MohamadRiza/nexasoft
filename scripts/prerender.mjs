import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

export const ROUTES = [
  { url: "/", outFile: "index.html", expectedCanonical: "https://nexasoft.uk/" },
  { url: "/about", outFile: "about.html", expectedCanonical: "https://nexasoft.uk/about" },
  { url: "/projects", outFile: "projects.html", expectedCanonical: "https://nexasoft.uk/projects" },
  { url: "/prices", outFile: "prices.html", expectedCanonical: "https://nexasoft.uk/prices" },
  { url: "/contact", outFile: "contact.html", expectedCanonical: "https://nexasoft.uk/contact" },
  {
    url: "/services/web-development",
    outFile: "services/web-development.html",
    expectedCanonical: "https://nexasoft.uk/services/web-development",
  },
  {
    url: "/services/pos-systems",
    outFile: "services/pos-systems.html",
    expectedCanonical: "https://nexasoft.uk/services/pos-systems",
  },
  {
    url: "/services/mobile-apps",
    outFile: "services/mobile-apps.html",
    expectedCanonical: "https://nexasoft.uk/services/mobile-apps",
  },
  {
    url: "/services/offshore-development",
    outFile: "services/offshore-development.html",
    expectedCanonical: "https://nexasoft.uk/services/offshore-development",
  },
  { url: "/404", outFile: "404.html", expectedCanonical: null },
];

export async function prerender() {
  const templatePath = path.join(distDir, "index.html");
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const template = fs.readFileSync(templatePath, "utf-8");
  const entryPath = path.join(ssrDir, "entry-server.js");
  // Cache-bust import URL in case prerender runs more than once in the same process
  const entryUrl = `${pathToFileURL(entryPath).href}?t=${Date.now()}`;
  const { render } = await import(entryUrl);

  console.log(`\nPre-rendering ${ROUTES.length} routes to static HTML...\n`);

  for (const route of ROUTES) {
    const { html, head } = render(route.url);

    if (!html || html.trim().length < 200) {
      throw new Error(`Rendered HTML for ${route.url} is unexpectedly empty or too short.`);
    }

    if (!head || !head.includes("<title")) {
      throw new Error(`Missing <title> tag in Helmet output for ${route.url}.`);
    }

    const finalHtml = template
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);

    // Self-verify canonical integrity
    const canonicalMatches = finalHtml.match(/<link[^>]*rel="canonical"[^>]*>/gi) || [];
    if (route.expectedCanonical) {
      if (canonicalMatches.length !== 1) {
        throw new Error(
          `Route ${route.url} expected exactly 1 canonical tag, found ${canonicalMatches.length}`
        );
      }
      if (!canonicalMatches[0].includes(`href="${route.expectedCanonical}"`)) {
        throw new Error(
          `Route ${route.url} canonical mismatch. Expected ${route.expectedCanonical}, got ${canonicalMatches[0]}`
        );
      }
    } else if (canonicalMatches.length !== 0) {
      throw new Error(`Noindex route ${route.url} should not have a canonical tag.`);
    }

    const outPath = path.join(distDir, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, "utf-8");

    const titleMatch = finalHtml.match(/<title[^>]*>(.*?)<\/title>/i);
    console.log(
      `  ✓ ${route.url.padEnd(32)} -> dist/${route.outFile.padEnd(36)} (${(
        Buffer.byteLength(finalHtml, "utf8") / 1024
      ).toFixed(1)} kB) | ${titleMatch ? titleMatch[1] : ""}`
    );
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log("\nAll routes pre-rendered and SEO-verified successfully!\n");
}

// Allow standalone CLI execution too
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  prerender().catch((err) => {
    console.error("Pre-rendering failed:", err);
    process.exit(1);
  });
}
