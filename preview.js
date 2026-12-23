// Prerenders the page and lets the single bundle run directly from disk.
import { readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({
  server: { middlewareMode: true, ws: false },
  appType: "custom",
  logLevel: "error",
});
const { App } = await vite.ssrLoadModule("/main.tsx");
const page = renderToString(createElement(App));
await vite.close();

const html = readFileSync("dist/index.html", "utf8")
  .replace('type="module"', "defer")
  .replaceAll(" crossorigin", "")
  .replace('<div id="root"></div>', () => `<div id="root">${page}</div>`);
if (!html.includes(page)) throw new Error("Obsah stránky se nevložil do HTML.");
writeFileSync("dist/index.html", html);
writeFileSync(
  "index.html",
  html
    .replace(/(["( ])\.\/(assets|foto|favicon|apple-touch-icon)/g, "$1./dist/$2")
    .replace('id="root"', 'id="root" data-path="./dist/"'),
);
