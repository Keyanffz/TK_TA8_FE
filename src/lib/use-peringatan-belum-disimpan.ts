"use client";

import { useEffect } from "react";

export const PESAN_BELUM_DISIMPAN = "Ada perubahan yang belum disimpan. Tinggalkan halaman ini tanpa menyimpan?";

let jumlahBelumDisimpan = 0;
let penjagaRiwayat: ((event: PopStateEvent) => void) | null = null;

/**
 * Listener `popstate` dipanggil menurut urutan pemasangan, juga yang capture. Yang ini dipasang instrumentation-client
 * sebelum router, karena router yang jalan lebih dulu langsung mengganti halaman dan isiannya sudah hilang.
 */
export function teruskanPerpindahanRiwayat(event: PopStateEvent) {
  penjagaRiwayat?.(event);
}

/** Untuk pindah di dalam halaman (tab, tanggal) yang membuang isian: meminta konfirmasi hanya kalau ada yang belum disimpan. */
export function bolehTinggalkanIsian(): boolean {
  return jumlahBelumDisimpan === 0 || window.confirm(PESAN_BELUM_DISIMPAN);
}

// Navigation API belum ada di lib DOM TypeScript yang dipakai.
function posisiRiwayat(): number | undefined {
  return (window as { navigation?: { currentEntry: { index: number } | null } }).navigation?.currentEntry?.index;
}

/**
 * Selama `aktif`, menutup/memuat ulang tab memunculkan konfirmasi browser, serta klik tautan internal
 * (menu, logo) dan tombol Kembali/Maju meminta konfirmasi dulu. Router App Router tidak punya event
 * "sebelum pindah halaman", jadi klik tautan ditangkap di fase capture sebelum Link Next menanganinya.
 */
export function usePeringatanBelumDisimpan(aktif: boolean) {
  useEffect(() => {
    if (!aktif) return;

    const alamat = window.location.pathname + window.location.search;
    const posisi = posisiRiwayat();
    const sebelumTutup = (event: BeforeUnloadEvent) => event.preventDefault();
    const sebelumKlik = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const tautan = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(tautan instanceof HTMLAnchorElement) || tautan.target === "_blank" || tautan.origin !== window.location.origin) return;
      // "Lewati ke konten" dan jangkar lain di halaman yang sama tidak membuang apa pun.
      if (tautan.getAttribute("href")?.startsWith("#")) return;
      if (!window.confirm(PESAN_BELUM_DISIMPAN)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const saatRiwayatBerpindah = (event: PopStateEvent) => {
      const tetapDiSini = window.location.pathname + window.location.search === alamat;
      if (!tetapDiSini && window.confirm(PESAN_BELUM_DISIMPAN)) return;
      // Router tidak diberi tahu, jadi halaman dan isiannya tetap; alamat dikembalikan dengan go().
      event.stopImmediatePropagation();
      if (tetapDiSini) return;
      const sekarang = posisiRiwayat();
      // Tanpa Navigation API arah tidak diketahui; dianggap tombol Kembali.
      window.history.go(posisi !== undefined && sekarang !== undefined ? posisi - sekarang : 1);
    };

    jumlahBelumDisimpan += 1;
    window.addEventListener("beforeunload", sebelumTutup);
    penjagaRiwayat = saatRiwayatBerpindah;
    document.addEventListener("click", sebelumKlik, true);
    return () => {
      jumlahBelumDisimpan -= 1;
      window.removeEventListener("beforeunload", sebelumTutup);
      if (penjagaRiwayat === saatRiwayatBerpindah) penjagaRiwayat = null;
      document.removeEventListener("click", sebelumKlik, true);
    };
  }, [aktif]);
}
