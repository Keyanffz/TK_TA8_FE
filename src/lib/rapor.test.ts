import assert from "node:assert/strict";
import { test } from "node:test";

import { pembuatBisaIsi } from "./rapor.ts";

const pembuat = { id: 5, nama: "Sri Wahyuni, S.Pd." };

test("rapor hanya bisa diisi pembuatnya selama draft atau diminta revisi", () => {
  assert.equal(pembuatBisaIsi({ pembuat, status: "draft" }, 5), true);
  assert.equal(pembuatBisaIsi({ pembuat, status: "revisi" }, 5), true);
  assert.equal(pembuatBisaIsi({ pembuat, status: "diajukan" }, 5), false);
  assert.equal(pembuatBisaIsi({ pembuat, status: "terbit" }, 5), false);
});

test("guru pendamping dan akun tanpa profil guru hanya membaca", () => {
  assert.equal(pembuatBisaIsi({ pembuat, status: "draft" }, 2), false);
  assert.equal(pembuatBisaIsi({ pembuat, status: "draft" }, undefined), false);
});
