// Loads the built Netlify functions without serving a request. Run through
// `npm run check:server`, whose Node flags turn off module type guessing and
// require(esm). Netlify runs stricter than local Node, so a dependency can
// build and run locally and still crash the live function at startup.
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = resolve(".netlify/v1/functions");
const functions = readdirSync(dir).filter((file) => file.endsWith(".mjs"));

if (functions.length === 0) {
  throw new Error(`No functions found in ${dir}. Run the build first.`);
}

for (const file of functions) {
  const { default: handler } = await import(pathToFileURL(resolve(dir, file)).href);
  if (typeof handler !== "function") {
    throw new Error(`${file} has no default export function`);
  }
  console.log(`Loaded ${file}`);
}
