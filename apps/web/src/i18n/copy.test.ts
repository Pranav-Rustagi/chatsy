import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

function values(node: unknown): string[] {
  if (typeof node === "string") return [node];
  if (node && typeof node === "object")
    return Object.values(node).flatMap(values);
  return [];
}

it("has no message ending with a full stop", () => {
  const dir = join(__dirname, "../../messages");
  for (const file of readdirSync(dir)) {
    const messages = JSON.parse(readFileSync(join(dir, file), "utf8"));
    expect(values(messages).filter((v) => v.trimEnd().endsWith("."))).toEqual(
      [],
    );
  }
});
