import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE_HTML } from "../src/pagina.ts";

test("trilingual page: selector, saved preference, equal key sets", () => {
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage"])
    assert.ok(PAGE_HTML.includes(needle), needle);
  const m = PAGE_HTML.match(/\/\*I18N_START\*\/(.*)\/\*I18N_END\*\//s);
  assert.ok(m, "i18n block");
  const dict = JSON.parse(m[1]);
  const keys = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), keys);
  assert.deepEqual(Object.keys(dict.es).sort(), keys);
  assert.ok(keys.length >= 15);
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(f, "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(text.includes(link), f + " missing " + link);
  }
});
