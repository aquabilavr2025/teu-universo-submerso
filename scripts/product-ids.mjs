import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";

const [command, argument] = process.argv.slice(2);
const pattern = /^p-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

if (command === "generate") {
  const count = Number(argument);
  if (!Number.isSafeInteger(count) || count < 1 || count > 10000) {
    console.error("Provide a count between 1 and 10000.");
    process.exitCode = 1;
  } else {
    for (let i = 0; i < count; i++) console.log(`p-${randomUUID()}`);
  }
} else if (command === "validate" && argument) {
  const ids = readFileSync(argument, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
  if (ids.at(-1) === "") ids.pop();
  const seen = new Set();
  const errors = [];
  ids.forEach((value, index) => {
    const id = value.trim().toLowerCase();
    if (!pattern.test(id)) errors.push(`Line ${index + 1}: invalid ID`);
    else if (seen.has(id)) errors.push(`Line ${index + 1}: duplicate ID`);
    seen.add(id);
  });
  if (!ids.length) errors.push("No IDs found");
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else console.log(`Validated ${ids.length} IDs.`);
} else {
  console.error("Usage: node scripts/product-ids.mjs generate <count> | validate <one-id-per-line.txt>");
  process.exitCode = 1;
}
