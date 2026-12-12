import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const E = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("which band a wavelength belongs to", () => {
  assert.equal(E.bandFor(500e-9).key, "visible", "green light");
  assert.equal(E.bandFor(4e-7).key, "visible", "the violet edge belongs to visible");
  assert.equal(E.bandFor(1e-2).key, "microwave");
  assert.equal(E.bandFor(1).key, "radio");
  assert.equal(E.bandFor(1e-5).key, "infrared");
  assert.equal(E.bandFor(2e-7).key, "ultraviolet");
  assert.equal(E.bandFor(1e-9).key, "xray");
  assert.equal(E.bandFor(1e-12).key, "gamma");
  assert.throws(() => E.bandFor(0), /أكبر من صفر/);
  assert.throws(() => E.bandFor(-1), /أكبر من صفر/);
});

test("the frequency of a wavelength and back", () => {
  close(E.frequency(1e-6), 3e14, 1, "a micrometre is 3e14 Hz");
  close(E.frequency(500e-9), 6e14, 1, "green light");
  close(E.wavelength(1e15), 3e-7, 1e-18, "and back the other way");
  close(E.wavelength(E.frequency(500e-9)), 500e-9, 1e-18, "round and round to the same wavelength");
  assert.throws(() => E.frequency(0), /أكبر من صفر/);
});

test("the whole description of a wavelength", () => {
  const green = E.describe(500e-9);
  assert.equal(green.band, "visible");
  assert.equal(green.nameAr, "الضوء المرئي");
  assert.match(green.uses, /الرؤية/);
  close(green.frequency, 6e14, 1, "with its frequency");
  const gamma = E.describe(1e-13);
  assert.equal(gamma.band, "gamma");
  assert.match(gamma.danger, /خطر/);
});

test("the bands come out longest first and cover everything", () => {
  const t = E.table();
  assert.equal(t.length, 7);
  assert.equal(t[0].key, "radio");
  assert.equal(t[6].key, "gamma");
  for (let i = 1; i < E.BANDS.length; i++) {
    assert.ok(E.BANDS[i].min < E.BANDS[i - 1].min, "each band starts at a shorter wavelength than the one before");
  }
  for (const b of E.BANDS) {
    assert.ok(b.uses && b.danger, `${b.key} has its uses and its danger written`);
  }
});

test("a wavelength just either side of a boundary", () => {
  assert.equal(E.bandFor(7.1e-7).key, "infrared");
  assert.equal(E.bandFor(6.9e-7).key, "visible");
  assert.equal(E.bandFor(1.1e-3).key, "microwave");
  assert.equal(E.bandFor(0.9e-3).key, "infrared");
});

test("the file defines the global the page calls, with no module in sight", () => {
  const source = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const context = vm.createContext({});
  vm.runInContext(source, context);
  assert.equal(typeof context.EMSpectrum, "object");
  assert.equal(context.EMSpectrum.bandFor(500e-9).key, "visible");
});