export const ALAMAT_APK = "/aplikasi/tk-ta8.apk";

/** Pita di beranda sampai ditutup, lalu ikon di topbar. Keduanya tidak pernah tampil bersamaan. */
export type TampilanUnduh = "pita" | "ikon";

/** Null di luar Android, karena APK tidak bisa dipasang di perangkat lain. `ditutup` adalah isi cookie `UNDUH_COOKIE`. */
export function tampilanUnduh(peramban: string | null, ditutup: string | undefined): TampilanUnduh | null {
  if (!peramban?.includes("Android")) return null;
  return ditutup === undefined ? "pita" : "ikon";
}
