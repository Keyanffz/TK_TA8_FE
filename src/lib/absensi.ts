import { LABEL_STATUS_ABSENSI } from "@/lib/constants/label";
import { formatHariTanggal, formatJam, formatJamPengaturan, formatTanggal } from "@/lib/format";
import type { Absensi, AbsensiHariIni, JenisAbsensi, StatusAbsensi } from "@/types/domain";

const JARI_JARI_BUMI_METER = 6_371_000;

type Titik = { latitude: number; longitude: number };

/** Jarak dua titik (Haversine) dalam meter. Hanya untuk ditampilkan; keputusan absen ada di backend. */
export function jarakMeter(a: Titik, b: Titik): number {
  const radian = (derajat: number) => (derajat * Math.PI) / 180;
  const selisihLat = radian(b.latitude - a.latitude);
  const selisihLng = radian(b.longitude - a.longitude);
  const h = Math.sin(selisihLat / 2) ** 2 + Math.cos(radian(a.latitude)) * Math.cos(radian(b.latitude)) * Math.sin(selisihLng / 2) ** 2;
  return JARI_JARI_BUMI_METER * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

/** Foto absensi dilayani backend lewat BFF dengan cookie sesi, jadi bisa langsung dipakai di <img>. */
export function urlFotoAbsensi(id: number): string {
  return `/api/proxy/absensi/${id}/foto`;
}

export type AbsensiHarian = { tanggal: string; masuk: Absensi | null; pulang: Absensi | null };

/** `GET /absensi` mengirim baris masuk dan pulang terpisah; digabung per tanggal, terbaru dulu. */
export function kelompokkanPerHari(absensi: readonly Absensi[]): AbsensiHarian[] {
  const perTanggal = new Map<string, AbsensiHarian>();
  for (const satu of absensi) {
    const hari = perTanggal.get(satu.tanggal) ?? { tanggal: satu.tanggal, masuk: null, pulang: null };
    hari[satu.jenis] = satu;
    perTanggal.set(satu.tanggal, hari);
  }
  return [...perTanggal.values()].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

/** "2026-10-01T08:24:50+07:00" → "08:24", sebanding dengan jam `HH:MM` dari pengaturan. */
function jamServer(status: AbsensiHariIni): string {
  return status.waktu_server.slice(11, 16);
}

export type LangkahAbsen = { keterangan: string } & ({ boleh: true; jenis: JenisAbsensi } | { boleh: false });

/**
 * Apa yang bisa dilakukan sekarang menurut status dari backend. Tombol hanya muncul kalau backend bilang
 * jamnya terbuka; keterangannya menyebut batas jamnya, atau sebabnya kalau belum bisa absen.
 */
export function langkahAbsen(status: AbsensiHariIni, kepalaSekolah: boolean): LangkahAbsen {
  const { masuk, pulang } = status;
  const statusMasuk = masuk.absensi?.status ?? null;
  const sudahMasuk = statusMasuk === "hadir" || statusMasuk === "terlambat";
  // Kepala Sekolah mengoreksi absensinya sendiri dari Rekap Absensi, jadi tidak diarahkan menghubungi dirinya sendiri.
  const caraKoreksi = kepalaSekolah ? "Catat atau koreksi melalui Rekap Absensi jika perlu." : "Hubungi Kepala Sekolah jika perlu koreksi.";

  if (!status.hari_kerja) {
    return { boleh: false, keterangan: status.tanggal_libur ? "Hari ini libur sekolah sehingga tidak ada absensi." : "Hari ini bukan hari kerja sehingga tidak ada absensi." };
  }
  if (status.tanggal_mulai !== null && status.tanggal < status.tanggal_mulai) {
    return { boleh: false, keterangan: `Absensi baru berlaku mulai ${formatTanggal(status.tanggal_mulai)}.` };
  }
  if (status.lokasi === null) {
    const caraIsi = kepalaSekolah ? "Isi terlebih dahulu di Pengaturan Absensi." : "Minta Kepala Sekolah mengisi pengaturan absensi.";
    return { boleh: false, keterangan: `Lokasi sekolah belum diatur sehingga absen belum dapat dilakukan. ${caraIsi}` };
  }
  if (masuk.terbuka && masuk.absensi === null) {
    return {
      boleh: true,
      jenis: "masuk",
      keterangan: `Absen masuk sampai pukul ${formatJamPengaturan(masuk.tutup)}. Setelah pukul ${formatJamPengaturan(masuk.batas_terlambat)} tercatat terlambat.`,
    };
  }
  if (pulang.terbuka && pulang.absensi === null && sudahMasuk) {
    return { boleh: true, jenis: "pulang", keterangan: `Absen pulang sampai pukul ${formatJamPengaturan(pulang.tutup)}.` };
  }

  const jam = jamServer(status);
  if (masuk.absensi === null && jam < masuk.buka) return { boleh: false, keterangan: `Absen masuk dibuka pukul ${formatJamPengaturan(masuk.buka)}.` };
  if (masuk.absensi === null) {
    return { boleh: false, keterangan: `Jam absen masuk sudah tutup pukul ${formatJamPengaturan(masuk.tutup)} dan Anda belum absen. ${caraKoreksi}` };
  }
  if (statusMasuk === "izin" || statusMasuk === "sakit") {
    return { boleh: false, keterangan: `Hari ini Anda tercatat ${LABEL_STATUS_ABSENSI[statusMasuk].toLowerCase()} sehingga tidak perlu absen pulang.` };
  }
  if (!sudahMasuk) return { boleh: false, keterangan: `Hari ini Anda tercatat tidak hadir. ${caraKoreksi}` };
  if (pulang.absensi !== null) return { boleh: false, keterangan: "Absen masuk dan pulang hari ini sudah tercatat." };
  if (jam < pulang.buka) return { boleh: false, keterangan: `Absen pulang dibuka pukul ${formatJamPengaturan(pulang.buka)}.` };
  return { boleh: false, keterangan: `Jam absen pulang sudah tutup pukul ${formatJamPengaturan(pulang.tutup)}.` };
}

export type RingkasanAbsenHariIni = {
  status: StatusAbsensi | null;
  /** Jam datang dan pulang yang sudah tercatat. Jam kirim izin dan sakit bukan jam datang, jadi tidak ikut. */
  jam: { label: string; waktu: string }[];
  keterangan: string;
  /** Null kalau tidak ada yang bisa dilakukan sekarang. */
  tombol: string | null;
};

function keteranganSusulan(susulan: AbsensiHariIni["susulan"]): string {
  const [akses] = susulan;
  const sampai = `sampai pukul ${formatJam(akses.berlaku_sampai)} hari ini`;
  if (susulan.length > 1) return `Ada ${susulan.length} absen susulan yang dapat Anda kirim ${sampai}.`;
  return `Anda dapat mengirim absen ${akses.jenis} susulan untuk ${formatHariTanggal(akses.tanggal)} ${sampai}.`;
}

/** Isi kartu absensi di beranda guru dan Kepala Sekolah. Aturan jamnya tetap dari `langkahAbsen()`. */
export function ringkasanAbsenHariIni(hariIni: AbsensiHariIni, kepalaSekolah: boolean): RingkasanAbsenHariIni {
  const { masuk, pulang, susulan } = hariIni;
  const langkah = langkahAbsen(hariIni, kepalaSekolah);
  const status = masuk.absensi?.status ?? null;
  const datang = status === "hadir" || status === "terlambat";
  const dasar = {
    status,
    jam: [
      ...(datang && masuk.absensi?.waktu ? [{ label: "Masuk", waktu: formatJam(masuk.absensi.waktu) }] : []),
      ...(pulang.absensi?.waktu ? [{ label: "Pulang", waktu: formatJam(pulang.absensi.waktu) }] : []),
    ],
  };

  const tombolLangkah = langkah.boleh ? (langkah.jenis === "masuk" ? "Absen Masuk" : "Absen Pulang") : null;
  if (susulan.length === 0) return { ...dasar, keterangan: langkah.keterangan, tombol: tombolLangkah };

  // Akses untuk hari ini menggantikan "sudah tutup" atau "tidak hadir", karena justru itu yang sedang diperbaiki.
  const gantikan = !langkah.boleh && susulan.some(({ tanggal }) => tanggal === hariIni.tanggal);
  const tombolSusulan = susulan.length > 1 ? "Absen Susulan" : susulan[0].jenis === "masuk" ? "Absen Masuk Susulan" : "Absen Pulang Susulan";
  return {
    ...dasar,
    keterangan: gantikan ? keteranganSusulan(susulan) : `${langkah.keterangan} ${keteranganSusulan(susulan)}`,
    tombol: tombolLangkah ?? tombolSusulan,
  };
}
