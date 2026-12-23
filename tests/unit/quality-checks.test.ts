import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("quality checks", () => {
  it("fails lint when a warning is introduced", () => {
    const result = spawnSync(process.execPath, ["node_modules/eslint/bin/eslint.js", "--stdin", "--stdin-filename", "src/quality-probe.tsx", "--max-warnings", "0"], {
      input: "export function helper() { return 42; } export function Example() { return <div />; }",
      encoding: "utf8",
    });
    expect(result.status).toBe(1);
    expect(result.stdout).toContain("react-refresh/only-export-components");
  }, 15000);
});
