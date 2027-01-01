import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const name = process.argv.slice(2).find((arg) => arg !== "--");

if (!name || !/^[A-Za-z][A-Za-z0-9]+$/.test(name)) {
  console.error("Usage: pnpm migrate:generate CreateOrganization");
  process.exit(1);
}

const result = spawnSync(
  "node",
  [
    "--env-file-if-exists=.env",
    "./node_modules/typeorm/cli.js",
    "migration:generate",
    "-d",
    "dist/database/data-source.js",
    `src/database/migrations/${name}`,
  ],
  {
    cwd: resolve(import.meta.dirname, ".."),
    stdio: "inherit",
  },
);

process.exit(result.status ?? 1);
