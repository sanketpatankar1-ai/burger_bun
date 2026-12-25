import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const assets = Object.fromEntries(
  readdirSync("public/a").map((f) => [
    "./a/" + f,
    "data:image/webp;base64," +
      readFileSync("public/a/" + f).toString("base64"),
  ]),
);
const res = await build({
  entryPoints: ["main.tsx"],
  bundle: true,
  write: false,
  minify: true,
  outdir: "dist",
  loader: { ".webp": "dataurl" },
  absWorkingDir: process.cwd(),
  plugins: [
    {
      name: "media",
      setup(b) {
        b.onResolve({ filter: /^\/a\// }, (a) => ({
          path: process.cwd() + "/public" + a.path,
        }));
      },
    },
  ],
});
const [js, css] = res.outputFiles;
writeFileSync(
  "preview.html",
  '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1"><title>Uniq Burger</title><style>' +
    css.text +
    "</style><div id=root></div><script>window.offline=" +
    JSON.stringify(assets) +
    ";" +
    js.text.replaceAll("</script", "<\\/script") +
    "</script>",
);
