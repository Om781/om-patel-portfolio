/**
 * Prerender the single-page app to static HTML so search engines, link
 * previews, ATS scrapers and AI screeners can read the content without
 * running JavaScript. Runs after the client and SSR builds (see `npm run build`).
 */
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ssrDir = path.join(root, "dist-ssr");
const indexPath = path.join(root, "dist", "index.html");
const marker = '<div id="root"></div>';

const {render} = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = fs.readFileSync(indexPath, "utf8");
if (!template.includes(marker)) {
  throw new Error(`prerender: ${marker} not found in dist/index.html`);
}

const appHtml = render();
// Function replacer: the rendered HTML contains "$", which a string replacement would treat as a pattern.
fs.writeFileSync(indexPath, template.replace(marker, () => `<div id="root">${appHtml}</div>`));
fs.rmSync(ssrDir, {recursive: true, force: true});

console.log(`prerender: injected ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
