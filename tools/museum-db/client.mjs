// Puts the hub's browser code and the site search's word reader into one string the page can carry:
// worker/src/museum-hub.client.js + readQuery (worker/src/museum-search.js) -> worker/src/museum-hub.gen.js
// Run after changing either file: node tools/museum-db/client.mjs   (--check only says whether it is up to date)
import fs from "node:fs"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../../", import.meta.url)), esbuild = createRequire(root + "worker/package.json")("esbuild");
export async function hubClient() {
  const r = await esbuild.build({ stdin: { contents: 'export { readQuery } from "./worker/src/museum-search.js"', resolveDir: root }, bundle: true, format: "iife", globalName: "RTTREAD", write: false, treeShaking: true, minify: true, target: "es2019", legalComments: "none" });
  const src = fs.readFileSync(root + "worker/src/museum-hub.client.js", "utf8");
  const client = await esbuild.transform("(function(){" + src + "})()", { minify: true, target: "es2019", legalComments: "none" });
  const js = ("(function(){" + r.outputFiles[0].text.trim() + "\n" + client.code.trim() + "})();").replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
  return "// Made by tools/museum-db/client.mjs from museum-hub.client.js and museum-search.js. Do not edit by hand.\nexport const MH_JS = " + JSON.stringify(js) + ";\n";
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = root + "worker/src/museum-hub.gen.js", next = await hubClient();
  if (process.argv.includes("--check")) { if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== next) { console.error("museum-hub.gen.js is out of date: run node tools/museum-db/client.mjs"); process.exit(1); } console.log("museum-hub.gen.js is up to date"); }
  else { fs.writeFileSync(out, next); console.log("wrote worker/src/museum-hub.gen.js", next.length, "bytes"); }
}
