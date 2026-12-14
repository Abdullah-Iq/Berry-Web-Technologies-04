import { copyFile } from "node:fs/promises";
await copyFile("dist/index.html", "dist/404.html");
console.log("Created GitHub Pages SPA fallback: dist/404.html");
