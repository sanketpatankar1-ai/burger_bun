import { parts, ingredient, transform } from "./geometry.ts";
import assert from "node:assert/strict";
import fs from "node:fs";
assert.equal(parts.length, 11);
for (const [index, [r, h, y]] of parts.entries()) {
  const mesh = ingredient(r, h, index === 10, index === 9);
  for (const name of ["normal", "uv", "position"])
    assert(mesh.attributes[name].array.every(Number.isFinite));
  assert(mesh.index.count > 10000);
  assert.equal(transform(11, index).y, y);
  const samples = Array.from({ length: 221 }, (_, i) => i / 20);
  const forward = samples.map((p) => transform(p, index));
  assert.deepEqual(
    forward,
    samples
      .reverse()
      .map((p) => transform(p, index))
      .reverse(),
  );
  for (let j = 1; j < forward.length; j++)
    assert(forward[j].y <= forward[j - 1].y);
  assert(fs.existsSync("public/a/l" + (index + 1) + ".webp"));
  mesh.dispose();
}
console.log("11 meshes and reversible layer transforms passed");
