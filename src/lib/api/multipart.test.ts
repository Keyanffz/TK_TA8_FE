import assert from "node:assert/strict";
import { test } from "node:test";

import { keFormData } from "./multipart.ts";

const isian = { nama: "Gadang", aktif: true, pin: false, kelas_id: null, catatan: undefined, ids: [1, 2], kosong: [], wali: { nama: "Jumari" } };

test("array, objek, dan boolean ditulis dalam format Laravel; null tidak dikirim", () => {
  assert.deepEqual(
    [...keFormData(isian)],
    [["nama", "Gadang"], ["aktif", "1"], ["pin", "0"], ["ids[]", "1"], ["ids[]", "2"], ["wali[nama]", "Jumari"]],
  );
});

test("kirimKosong mengirim null dan array kosong sebagai string kosong supaya isian terhapus", () => {
  const data = keFormData(isian, { kirimKosong: true });
  assert.equal(data.get("kelas_id"), "");
  assert.equal(data.get("kosong"), "");
  assert.equal(data.has("catatan"), false);
});
