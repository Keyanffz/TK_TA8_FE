import assert from "node:assert/strict";
import { test } from "node:test";

import { bulanJakarta, daftarBulan, geserBulan, geserHari, hariDalamBulan, hariIniJakarta } from "./tanggal.ts";

// 17.30 UTC sudah lewat tengah malam di Jakarta (UTC+7).
const malamTahunBaru = new Date("2026-12-31T17:30:00Z");

test("hari dan bulan dihitung di Asia/Jakarta", () => {
  assert.equal(hariIniJakarta(malamTahunBaru), "2027-01-01");
  assert.equal(bulanJakarta(0, malamTahunBaru), "2027-01");
  assert.equal(bulanJakarta(-1, malamTahunBaru), "2026-12");
});

test("geser bulan dan hari melewati batas tahun dan tahun kabisat", () => {
  assert.equal(geserBulan("2026-01", -1), "2025-12");
  assert.equal(geserHari("2028-02-28", 1), "2028-02-29");
  assert.equal(geserHari("2026-01-01", -1), "2025-12-31");
});

test("daftar bulan mencakup bulan awal dan akhir", () => {
  assert.deepEqual(daftarBulan("2026-11-15", "2027-02-01"), ["2026-11", "2026-12", "2027-01", "2027-02"]);
});

test("isi bulan beserta posisi hari pertama (0 = Senin)", () => {
  const desember = hariDalamBulan("2026-12");
  assert.equal(desember.tanggal.length, 31);
  assert.equal(desember.tanggal[0], "2026-12-01");
  assert.equal(desember.geserAwal, 1);
});
