import { build, transform } from "esbuild";
import { mkdir, readFile, writeFile, cp } from "node:fs/promises";
import { createHash } from "node:crypto";
const dir = process.argv[2] || "public";
await mkdir(dir + "/app", { recursive: true });
const files = ["assets", "design.html", "designer.js", "brand.js"];
for (const name of files) await cp(name, dir + "/" + name, { recursive: true });
const result = await build({
  entryPoints: ["app/start.js", "app/render.js"],
  outdir: dir + "/app",
  entryNames: "[name]",
  chunkNames: "part-[hash]",
  target: "es2020",
  bundle: true,
  minify: true,
  splitting: true,
  format: "esm",
  charset: "utf8",
  legalComments: "inline",
  metafile: true,
});
const rev = createHash("sha256")
  .update(JSON.stringify(result.metafile))
  .digest("hex")
  .slice(0, 12);
for (const name of ["style", "classic", "collapse"]) {
  const css = await readFile("app/" + name + ".css", "utf8");
  await writeFile(
    dir + "/app/" + name + ".css",
    (await transform(css, { minify: true, loader: "css" })).code,
  );
}
const html = await readFile("index.html", "utf8");
const start = Object.values(result.metafile.outputs).find(
  (o) => o.entryPoint === "app/start.js",
);
const preload = start.imports
  .filter((i) => i.kind === "import-statement")
  .map(
    (i) =>
      '<link rel="modulepreload" href="./app/' +
      i.path.split("/").at(-1) +
      '">',
  )
  .join("");
await writeFile(
  dir + "/index.html",
  html
    .replace(/<link rel="modulepreload".*?>/g, "")
    .replace("</head>", preload + "</head>")
    .replace('start.js"', "start.js?v=" + rev + '"')
    .replace('collapse.css"', "collapse.css?v=" + rev + '"'),
);
await cp("error.html", dir + "/error.html");

