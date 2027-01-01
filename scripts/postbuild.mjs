// Static export copies public/ to out/, but public/images is a symlink to the
// repo-root images/ directory. GitHub Pages artifacts must contain real files,
// so mirror images/ and copy CNAME + .nojekyll into the export explicitly.
import { cp, rm } from "node:fs/promises";

const skip = (source) => !source.endsWith(".DS_Store");

await rm("out/images", { recursive: true, force: true });
await cp("images", "out/images", { recursive: true, dereference: true, filter: skip });
await cp("CNAME", "out/CNAME");
await cp("public/.nojekyll", "out/.nojekyll");

console.log("Copied images/, CNAME, and .nojekyll into out/.");
