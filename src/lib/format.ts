import { formatDistanceToNowStrict } from "date-fns";
import { id } from "date-fns/locale";

const ZONA_WAKTU = "Asia/Jakarta";

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** 150000 → "Rp 150.000". Spasinya tidak terputus, supaya "Rp" tidak tertinggal di baris sebelumnya. */
export function formatRupiah(nilai: number): string {
  return rupiah.format(nilai);
}

const POLA_TANGGAL_SAJA = /^\d{4}-\d{2}-\d{2}$/;

// Tanggal murni (YYYY-MM-DD) tidak punya zona waktu; dibaca sebagai UTC dan
// diformat di UTC supaya harinya tidak bergeser. Datetime ISO dari backend
// (offset +07:00) diformat di zona Asia/Jakarta.
function keDate(nilai: string): { date: Date; timeZone: string } {
  if (POLA_TANGGAL_SAJA.test(nilai)) {
    return { date: new Date(`${nilai}T00:00:00Z`), timeZone: "UTC" };
  }
  return { date: new Date(nilai), timeZone: ZONA_WAKTU };
}

/** "2026-09-26" → "26 September 2026" */
export function formatTanggal(nilai: string): string {
  const { date, timeZone } = keDate(nilai);
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone }).format(date);
}

/** Bagian tanggal terpisah untuk blok kalender: { hari: "02", bulan: "Okt" } */
export function bagianTanggal(nilai: string): { hari: string; bulan: string } {
  const { date, timeZone } = keDate(nilai);
  return {
    hari: new Intl.DateTimeFormat("id-ID", { day: "2-digit", timeZone }).format(date),
    bulan: new Intl.DateTimeFormat("id-ID", { month: "short", timeZone }).format(date),
  };
}

/** "2026-09-26T08:15:00+07:00" → "26 September 2026, 08.15" */
export function formatTanggalWaktu(nilai: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: ZONA_WAKTU,
  }).format(new Date(nilai));
}

/** "2026-10-01" → "Kamis, 1 Oktober 2026" */
export function formatHariTanggal(nilai: string): string {
  const { date, timeZone } = keDate(nilai);
  return new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone }).format(date);
}

const jamMenit = new Intl.DateTimeFormat("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: ZONA_WAKTU });

/** "2026-10-01T06:55:00+07:00" → "06.55" */
export function formatJam(nilai: string): string {
  return jamMenit.format(new Date(nilai));
}

/** Jam `HH:MM` dari pengaturan: "06:30" → "06.30", sama dengan jam absensi. */
export function formatJamPengaturan(nilai: string): string {
  return nilai.replace(":", ".");
}

/** Untuk notifikasi: "3 jam yang lalu" */
export function formatRelatif(nilai: string): string {
  return formatDistanceToNowStrict(new Date(nilai), { addSuffix: true, locale: id });
}

/** Satu tanggal, atau "15 Oktober 2026 – 17 Oktober 2026" untuk kegiatan beberapa hari. */
export function rentangTanggal(mulai: string, selesai: string): string {
  if (mulai === selesai) return formatTanggal(mulai);
  return `${formatTanggal(mulai)} – ${formatTanggal(selesai)}`;
}

const BYTE_PER_KB = 1024;
const BYTE_PER_MB = 1024 * 1024;

/** 284512 → "278 KB", 1363148 → "1,3 MB" */
export function formatUkuranFile(byte: number): string {
  if (byte < BYTE_PER_MB) return `${Math.max(1, Math.round(byte / BYTE_PER_KB)).toLocaleString("id-ID")} KB`;
  return `${(byte / BYTE_PER_MB).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
}

const bulanTahun = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });

/** "2026-09" → "September 2026" */
export function formatBulan(nilai: string): string {
  return bulanTahun.format(new Date(`${nilai}-01T00:00:00Z`));
}

/** NIS diisi Kepala Sekolah; murid yang masih menunggu NIS ditampilkan "-". */
export function formatNis(nis: string | null): string {
  return nis ?? "-";
}
