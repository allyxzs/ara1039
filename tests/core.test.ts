import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, graficoSvg, simulate, DEMO_INPUT } from "../src/core.ts";
import { I18N, pageHtml } from "../src/pagina.ts";

test("demo power is plausible", () => {
  const r = simulate(DEMO_INPUT);
  assert.ok(r.estimated_power_kw > 3 && r.estimated_power_kw < 5);
  assert.equal(r.curve.length, 21);
  assert.ok(r.fill_factor > 0.6 && r.fill_factor < 0.9);
});
test("heat reduces power", () => {
  const cool = simulate({ ...DEMO_INPUT, temperature_c: 25 });
  const hot = simulate({ ...DEMO_INPUT, temperature_c: 65 });
  assert.ok(hot.estimated_power_kw < cool.estimated_power_kw);
});
test("optimal angle beats steep angle", () => {
  const opt = simulate(DEMO_INPUT);
  const steep = simulate({ ...DEMO_INPUT, angle_deg: 60 });
  assert.ok(steep.estimated_power_kw < opt.estimated_power_kw);
});
test("zero irradiance gives zero power", () => {
  assert.equal(simulate({ ...DEMO_INPUT, irradiance_wm2: 0 }).estimated_power_kw, 0);
});
test("validation", () => {
  assert.throws(() => simulate({ ...DEMO_INPUT, angle_deg: 90 }));
  assert.throws(() => simulate({ ...DEMO_INPUT, kwp: 0 }));
});
test("demo and grafico deterministic", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
test("trilingual dictionaries have identical keys", () => {
  const en = Object.keys(I18N.en).sort(), pt = Object.keys(I18N.pt).sort(), es = Object.keys(I18N.es).sort();
  assert.deepEqual(en, pt); assert.deepEqual(pt, es); assert.ok(en.length > 25);
  const page = pageHtml();
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1039-lang", '||"en"'])
    assert.ok(page.includes(s), "page missing " + s);
});
test("readmes link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md") && en.includes("demo.gif"));
  for (const f of ["../README.pt-BR.md", "../README.es.md"])
    assert.ok(readFileSync(new URL(f, import.meta.url), "utf-8").includes("README.md"));
});
