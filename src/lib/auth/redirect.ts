const ORIGIN_UJI = "http://internal.invalid";

/**
 * Parameter ?next= hanya boleh berisi path internal. Nilai seperti
 * "//situs-lain.com", URL absolut, atau path yang memuat backslash atau
 * karakter kontrol (tab dan baris baru dibuang parser URL, sehingga
 * "/\t/situs-lain.com" menjadi "//situs-lain.com") diganti ke beranda (cadangan).
 */
export function amankanTujuan(next: string | null | undefined, cadangan = "/dashboard"): string {
  if (!next || !next.startsWith("/") || /[\\\u0000-\u001f\u007f]/.test(next)) {
    return cadangan;
  }
  try {
    const hasil = new URL(next, ORIGIN_UJI);
    // "/.//situs-lain.com" lolos cek origin, tetapi setelah titik dinormalkan path-nya "//situs-lain.com".
    if (hasil.origin !== ORIGIN_UJI || hasil.pathname.startsWith("//")) {
      return cadangan;
    }
  } catch {
    return cadangan;
  }
  return next;
}
