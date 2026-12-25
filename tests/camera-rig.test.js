import { test } from "node:test";
import assert from "node:assert/strict";
import { VIEW_DIRS } from "../js/camera-rig.js";

test("VIEW_DIRS 五个机位齐全、都是有限非零向量", () => {
  assert.deepEqual(Object.keys(VIEW_DIRS).sort(), ["front", "hero", "rear", "side", "top"]);
  for (const [name, v] of Object.entries(VIEW_DIRS)) {
    assert.equal(v.length, 3, name);
    assert.ok(
      v.every((n) => Number.isFinite(n)),
      name,
    );
    assert.ok(Math.hypot(...v) > 0, name);
  }
});

test("VIEW_DIRS 五个机位方向互不相同", () => {
  const norms = Object.values(VIEW_DIRS).map((v) => v.map((n) => n / Math.hypot(...v)).join(","));
  assert.equal(new Set(norms).size, norms.length);
});
