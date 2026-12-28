import assert from "node:assert/strict";
import { test } from "node:test";

import { formatJam, formatJamPengaturan, formatRupiah } from "./format.ts";

test("rupiah memakai spasi tidak terputus antara Rp dan angkanya", () => {
  assert.equal(formatRupiah(26_725_000), "Rp\u00a026.725.000");
});

test("jam pengaturan ditulis sama dengan jam absensi", () => {
  assert.equal(formatJamPengaturan("06:30"), "06.30");
  assert.equal(formatJam("2026-12-28T06:30:00+07:00"), formatJamPengaturan("06:30"));
});
