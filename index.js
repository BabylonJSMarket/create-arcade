#!/usr/bin/env node
// @babylonjsmarket/create-arcade is a thin forwarder so that
// `npm create @babylonjsmarket/arcade@latest <name>` keeps working — the
// scaffolder itself lives in @babylonjsmarket/arcade. This bin runs that
// package's `arcade init` with whatever positional args npm passed through.
//
// It runs arcade through `npm exec ...@latest` instead of depending on it. As a
// dependency, arcade sat frozen in the npx cache (~/.npm/_npx) at whatever
// version was current the first time someone ran this: create-arcade 2.2.2 kept
// scaffolding arcade 0.12.x projects after 0.13 shipped. A tag spec on the
// top-level package is checked against the registry every run.

import spawn from "cross-spawn";

const SCAFFOLDER_SPEC = "@babylonjsmarket/arcade@latest";

/** The npm argv that runs the arcade scaffolder with the user's args. */
function scaffoldArgs(userArgs) {
  return ["exec", "--yes", `--package=${SCAFFOLDER_SPEC}`, "--", "arcade", "init", ...userArgs];
}

const result = spawn.sync("npm", scaffoldArgs(process.argv.slice(2)), { stdio: "inherit" });
if (result.error) {
  console.error(`Could not run npm: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 0);
