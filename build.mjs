import { build } from "esbuild";
//import { mkdirSync } from "node:fs";

const DIST_DIRNAME = "public";

const FINAL_FNAME = `${DIST_DIRNAME}/main.js`;
const DIST_FNAME = `${DIST_DIRNAME}/app.min.js`;

async function main() {
  // Create the distribution directory.
  //mkdirSync(DIST_DIRNAME, { recursive: true });

  await build({
    entryPoints: [FINAL_FNAME],
    bundle: true,
    format: "iife",
    target: "es2020",
    minify: true,
    sourcemap: false,
    outfile: DIST_FNAME,
  });

  console.log(
    `build.mjs : main() :: JavaScript minification successfully created ${DIST_FNAME} from ${FINAL_FNAME}`,
  );
}

main().catch((error) => {
  console.error("build.mjs : main() :: ERROR ::: Build failed:", error);
  process.exitCode = 1;
});
