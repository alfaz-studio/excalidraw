/**
 * This script copies the wasm modules next to the subset loaders that fetch them, each with its package's metadata and license.
 */
const fs = require("fs");
const path = require("path");

const wasmModules = [
  {
    pkg: `../node_modules/fonteditor-core`,
    src: `./wasm/woff2.wasm`,
    dest: `../packages/excalidraw/subset/woff2/woff2.wasm`,
  },
  {
    pkg: `../node_modules/harfbuzzjs`,
    src: `./wasm/hb-subset.wasm`,
    dest: `../packages/excalidraw/subset/harfbuzz/harfbuzz.wasm`,
  },
];

for (const { pkg, src, dest } of wasmModules) {
  const packagePath = path.resolve(__dirname, pkg, "package.json");
  const licensePath = path.resolve(__dirname, pkg, "LICENSE");
  const sourcePath = path.resolve(__dirname, src);
  const destPath = path.resolve(__dirname, dest);

  const {
    name,
    version,
    author,
    license,
    authors,
    licenses,
  } = require(packagePath);

  const licenseContent = fs.readFileSync(licensePath, "utf-8") || "";

  fs.copyFileSync(sourcePath, destPath);
  fs.writeFileSync(
    `${destPath}.LICENSE.txt`,
    `The source of this content is taken from the package "${name}", which contains the following metadata:

@author ${author || JSON.stringify(authors)}
@license ${license || JSON.stringify(licenses)}
@version ${version}

${licenseContent}`,
  );
}
