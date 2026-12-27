import { build } from "esbuild";

const SOURCE_DIRNAME = "public/scripts/v0";
const BUILD_DIRNAME = "public/builds/v0";

const SOURCE_FNAME = `${SOURCE_DIRNAME}/main_v0.js`;
const DIST_FNAME = `${BUILD_DIRNAME}/app_v0.min.js`;

async function main() {
  await build({
    entryPoints: [SOURCE_FNAME],
    bundle: false,
    //format: "iife",
    target: "es2020",
    minify: true,
    //sourcemap: false,
    outfile: DIST_FNAME,
  });

  console.log(
    `build.mjs : main() :: JavaScript minification successfully created ${DIST_FNAME} from ${SOURCE_FNAME}`,
  );
}

main().catch((error) => {
  console.error("build.mjs : main() :: ERROR ::: Build failed:", error);
  process.exitCode = 1;
});
