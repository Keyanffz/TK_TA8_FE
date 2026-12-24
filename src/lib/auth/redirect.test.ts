import assert from "node:assert/strict";
import { test } from "node:test";

import { amankanTujuan } from "./redirect.ts";

test("path internal diteruskan utuh", () => {
  assert.equal(amankanTujuan("/mudarris/murid?status=aktif#daftar"), "/mudarris/murid?status=aktif#daftar");
});

test("tujuan ke luar situs diganti cadangan", () => {
  const jahat = [
    "https://situs-lain.test",
    "//situs-lain.test",
    "/\\situs-lain.test",
    "/\t/situs-lain.test",
    "/\n/situs-lain.test",
    "/.//situs-lain.test",
    "/a/..//situs-lain.test",
    "javascript:alert(1)",
    "dashboard",
    "",
    null,
    undefined,
  ];
  for (const next of jahat) {
    assert.equal(amankanTujuan(next), "/dashboard", JSON.stringify(next));
  }
  assert.equal(amankanTujuan("//situs-lain.test", "/mudarris"), "/mudarris");
});
