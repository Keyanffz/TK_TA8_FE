import assert from "node:assert/strict";
import { test } from "node:test";

import { POLA_SEMATAN_PETA } from "./sekolah.ts";

test("peta hanya menerima alamat sematan Google Maps", () => {
  for (const url of [
    "https://www.google.com/maps/embed?pb=1",
    "https://www.google.co.id/maps/embed?pb=1",
    "https://maps.google.com/maps?q=tk&output=embed",
  ]) {
    assert.equal(POLA_SEMATAN_PETA.test(url), true, url);
  }
  for (const url of [
    "http://www.google.com/maps/embed",
    "https://www.google.com/search?q=peta",
    "https://www.google.com/mapsx",
    "https://www.google.com.situs-lain.test/maps/embed",
    "https://www.google.com@situs-lain.test/maps/embed",
  ]) {
    assert.equal(POLA_SEMATAN_PETA.test(url), false, url);
  }
});
