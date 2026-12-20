import { spawnSync } from "node:child_process";

const commands = ["typecheck", "test", "lint", "build", "test:browser"];
const failures = [];

for (const command of commands) {
  console.log(`\n=== npm run ${command} ===`);
  const result = spawnSync("npm", ["run", command], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) failures.push(command);
}

if (failures.length) {
  console.error(`\nFailed checks: ${failures.join(", ")}`);
  process.exitCode = 1;
}
