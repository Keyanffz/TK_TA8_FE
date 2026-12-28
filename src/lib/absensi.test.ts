import assert from "node:assert/strict";
import { test } from "node:test";

import type { Absensi, AbsensiHariIni, AksesAbsenSusulan, StatusAbsensi } from "@/types/domain";

import { ringkasanAbsenHariIni } from "./absensi.ts";

const TANGGAL = "2026-12-28";
const pukul = (jam: string) => `${TANGGAL}T${jam}:00+07:00`;

function absen(jenis: "masuk" | "pulang", jam: string | null, status: StatusAbsensi | null = null): Absensi {
  return {
    id: 1,
    user_id: 3,
    tanggal: TANGGAL,
    jenis,
    status,
    waktu: jam === null ? null : pukul(jam),
    jarak_meter: null,
    latitude: null,
    longitude: null,
    akurasi_meter: null,
    ada_foto: false,
    keterangan: null,
    pulang_awal: false,
    susulan: false,
    lampiran: null,
    catatan_koreksi: null,
    dikoreksi_oleh: null,
    dikoreksi_at: null,
  };
}

function akses(jenis: "masuk" | "pulang", tanggal: string): AksesAbsenSusulan {
  return { id: 1, user_id: 3, tanggal, jenis, catatan: "Wifi mati", diberikan_oleh: { id: 1, nama: "Kepala Sekolah" }, berlaku_sampai: pukul("23:59"), dipakai_at: null };
}

type Ubahan = { jam: string; masuk?: Absensi | null; pulang?: Absensi | null } & Partial<Omit<AbsensiHariIni, "masuk" | "pulang">>;

/** Hari kerja biasa: masuk 06.30 sampai 09.00, pulang 11.00 sampai 13.00. `terbuka` mengikuti jam, seperti di backend. */
function hariIni({ jam, masuk = null, pulang = null, ...lain }: Ubahan): AbsensiHariIni {
  const berlaku = (lain.hari_kerja ?? true) && (lain.tanggal_mulai ?? TANGGAL) <= TANGGAL;
  return {
    tanggal: TANGGAL,
    waktu_server: pukul(jam),
    hari_kerja: true,
    tanggal_libur: false,
    tanggal_mulai: "2026-10-01",
    lokasi: { latitude: -6.99, longitude: 110.42 },
    radius_meter: 100,
    batas_akurasi_meter: 100,
    masuk: { buka: "06:30", batas_terlambat: "07:15", tutup: "09:00", terbuka: berlaku && jam >= "06:30" && jam <= "09:00", absensi: masuk },
    pulang: { buka: "11:00", tutup: "13:00", terbuka: berlaku && jam >= "11:00" && jam <= "13:00", absensi: pulang, boleh_lebih_awal: false },
    susulan: [],
    ...lain,
  };
}

const HADIR = absen("masuk", "07:06", "hadir");
const JAM_MASUK = { label: "Masuk", waktu: "07.06" };

const KEADAAN: [nama: string, hari: AbsensiHariIni, harapan: ReturnType<typeof ringkasanAbsenHariIni>][] = [
  ["belum dibuka", hariIni({ jam: "06:00" }), { status: null, jam: [], keterangan: "Absen masuk dibuka pukul 06.30.", tombol: null }],
  [
    "bisa absen masuk",
    hariIni({ jam: "06:45" }),
    { status: null, jam: [], keterangan: "Absen masuk sampai pukul 09.00. Setelah pukul 07.15 tercatat terlambat.", tombol: "Absen Masuk" },
  ],
  ["menunggu pulang", hariIni({ jam: "08:00", masuk: HADIR }), { status: "hadir", jam: [JAM_MASUK], keterangan: "Absen pulang dibuka pukul 11.00.", tombol: null }],
  [
    "bisa absen pulang",
    hariIni({ jam: "11:30", masuk: absen("masuk", "07:32", "terlambat") }),
    { status: "terlambat", jam: [{ label: "Masuk", waktu: "07.32" }], keterangan: "Absen pulang sampai pukul 13.00.", tombol: "Absen Pulang" },
  ],
  [
    "selesai",
    hariIni({ jam: "12:30", masuk: HADIR, pulang: absen("pulang", "12:14") }),
    { status: "hadir", jam: [JAM_MASUK, { label: "Pulang", waktu: "12.14" }], keterangan: "Absen masuk dan pulang hari ini sudah tercatat.", tombol: null },
  ],
  [
    "terlewat masuk",
    hariIni({ jam: "09:30" }),
    { status: null, jam: [], keterangan: "Jam absen masuk sudah tutup pukul 09.00 dan Anda belum absen. Hubungi Kepala Sekolah jika perlu koreksi.", tombol: null },
  ],
  ["terlewat pulang", hariIni({ jam: "14:00", masuk: HADIR }), { status: "hadir", jam: [JAM_MASUK], keterangan: "Jam absen pulang sudah tutup pukul 13.00.", tombol: null }],
  [
    "tercatat tidak hadir",
    hariIni({ jam: "10:00", masuk: absen("masuk", null, "tidak_hadir") }),
    { status: "tidak_hadir", jam: [], keterangan: "Hari ini Anda tercatat tidak hadir. Hubungi Kepala Sekolah jika perlu koreksi.", tombol: null },
  ],
  [
    "izin",
    hariIni({ jam: "11:30", masuk: absen("masuk", "06:40", "izin") }),
    { status: "izin", jam: [], keterangan: "Hari ini Anda tercatat izin sehingga tidak perlu absen pulang.", tombol: null },
  ],
  [
    "sakit",
    hariIni({ jam: "08:00", masuk: absen("masuk", "06:40", "sakit") }),
    { status: "sakit", jam: [], keterangan: "Hari ini Anda tercatat sakit sehingga tidak perlu absen pulang.", tombol: null },
  ],
  ["libur", hariIni({ jam: "07:00", hari_kerja: false, tanggal_libur: true }), { status: null, jam: [], keterangan: "Hari ini libur sekolah sehingga tidak ada absensi.", tombol: null }],
  ["bukan hari kerja", hariIni({ jam: "07:00", hari_kerja: false }), { status: null, jam: [], keterangan: "Hari ini bukan hari kerja sehingga tidak ada absensi.", tombol: null }],
  ["belum mulai", hariIni({ jam: "07:00", tanggal_mulai: "2027-01-04" }), { status: null, jam: [], keterangan: "Absensi baru berlaku mulai 4 Januari 2027.", tombol: null }],
  [
    "lokasi belum diatur",
    hariIni({ jam: "07:00", lokasi: null }),
    { status: null, jam: [], keterangan: "Lokasi sekolah belum diatur sehingga absen belum dapat dilakukan. Minta Kepala Sekolah mengisi pengaturan absensi.", tombol: null },
  ],
  [
    "susulan hari ini menggantikan keterangan tidak hadir",
    hariIni({ jam: "14:00", masuk: absen("masuk", null, "tidak_hadir"), susulan: [akses("masuk", TANGGAL)] }),
    {
      status: "tidak_hadir",
      jam: [],
      keterangan: "Anda dapat mengirim absen masuk susulan untuk Senin, 28 Desember 2026 sampai pukul 23.59 hari ini.",
      tombol: "Absen Masuk Susulan",
    },
  ],
  [
    "susulan kemarin tidak menggeser absen hari ini",
    hariIni({ jam: "06:45", susulan: [akses("pulang", "2026-12-26")] }),
    {
      status: null,
      jam: [],
      keterangan:
        "Absen masuk sampai pukul 09.00. Setelah pukul 07.15 tercatat terlambat. Anda dapat mengirim absen pulang susulan untuk Sabtu, 26 Desember 2026 sampai pukul 23.59 hari ini.",
      tombol: "Absen Masuk",
    },
  ],
  [
    "beberapa susulan di hari libur",
    hariIni({ jam: "07:00", hari_kerja: false, tanggal_libur: true, susulan: [akses("masuk", "2026-12-26"), akses("pulang", "2026-12-26")] }),
    {
      status: null,
      jam: [],
      keterangan: "Hari ini libur sekolah sehingga tidak ada absensi. Ada 2 absen susulan yang dapat Anda kirim sampai pukul 23.59 hari ini.",
      tombol: "Absen Susulan",
    },
  ],
];

for (const [nama, hari, harapan] of KEADAAN) {
  test(`kartu absensi: ${nama}`, () => assert.deepEqual(ringkasanAbsenHariIni(hari, false), harapan));
}

test("absen yang dicatat Kepala Sekolah tidak punya jam", () => {
  assert.deepEqual(ringkasanAbsenHariIni(hariIni({ jam: "10:00", masuk: absen("masuk", null, "hadir") }), false).jam, []);
});

test("Kepala Sekolah tidak disuruh menghubungi dirinya sendiri", () => {
  for (const hari of [hariIni({ jam: "09:30" }), hariIni({ jam: "07:00", lokasi: null }), hariIni({ jam: "10:00", masuk: absen("masuk", null, "tidak_hadir") })]) {
    assert.doesNotMatch(ringkasanAbsenHariIni(hari, true).keterangan, /(Hubungi|Minta) Kepala Sekolah/);
  }
});
