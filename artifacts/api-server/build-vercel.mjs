import { bundleEntry } from "./build.mjs";

bundleEntry("src/app.ts").catch((err) => {
  console.error(err);
  process.exit(1);
});
