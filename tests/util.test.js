import { test } from "node:test";
import assert from "node:assert/strict";
import {
  clamp,
  saturate,
  lerp,
  smoothstep,
  easeInOutCubic,
  easeOutCubic,
  easeOutQuint,
  easeInOutQuint,
  damp,
  mulberry32,
  TAU,
  polar,
  prettifyNumber,
} from "../js/util.js";

test("clamp / saturate 边界", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
  assert.equal(saturate(-0.5), 0);
  assert.equal(saturate(0.5), 0.5);
  assert.equal(saturate(1.5), 1);
});

test("lerp 端点与中点", () => {
  assert.equal(lerp(0, 10, 0), 0);
  assert.equal(lerp(0, 10, 1), 10);
  assert.equal(lerp(0, 10, 0.5), 5);
});

test("smoothstep 端点与单调", () => {
  assert.equal(smoothstep(0, 1, 0), 0);
  assert.equal(smoothstep(0, 1, 1), 1);
  assert.equal(smoothstep(0, 1, 0.5), 0.5);
  assert.ok(smoothstep(0, 1, 0.25) < smoothstep(0, 1, 0.75));
});

test("easing 端点固定", () => {
  for (const fn of [easeInOutCubic, easeOutCubic, easeOutQuint, easeInOutQuint]) {
    assert.equal(fn(0), 0);
    assert.equal(fn(1), 1);
  }
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutQuint(0.5), 0.5);
});

test("damp 收敛到目标、dt=0 不动", () => {
  assert.equal(damp(0, 10, 10, 0), 0);
  let x = 0;
  for (let i = 0; i < 200; i += 1) x = damp(x, 10, 10, 1 / 60);
  assert.ok(Math.abs(x - 10) < 1e-3);
});

test("mulberry32 同 seed 确定且落在 [0,1)", () => {
  const a = mulberry32(42);
  const b = mulberry32(42);
  for (let i = 0; i < 20; i += 1) {
    const v = a();
    assert.equal(v, b());
    assert.ok(v >= 0 && v < 1);
  }
});

test("polar 极座标", () => {
  assert.equal(TAU, Math.PI * 2);
  const p0 = polar(2, 0);
  assert.equal(p0.x, 2);
  assert.ok(Math.abs(p0.z) < 1e-12);
  assert.equal(p0.y, 0);
  const p90 = polar(2, Math.PI / 2);
  assert.ok(Math.abs(p90.x) < 1e-12);
  assert.equal(p90.z, 2);
});

test("prettifyNumber 单位换算", () => {
  assert.equal(prettifyNumber(42), "42");
  assert.equal(prettifyNumber(1500), "1.5k");
  assert.equal(prettifyNumber(1234567), "1.23M");
});
