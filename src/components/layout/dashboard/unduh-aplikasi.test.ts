import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const SRC = new URL("../../../", import.meta.url);
const PERAMBAN = {
  Android: "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36",
  iPhone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
  laptop: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36",
};
const kosong = (nama: string) => `export const ${nama} = () => null;`;

// Pengganti modul yang butuh server Next, backend, atau sesi. Layout, kerangka, pita, dan ikonnya asli.
const TIRUAN: Record<string, string> = {
  "next/headers": `
    export const headers = async () => new Headers({ "user-agent": process.env.UJI_PERAMBAN });
    export const cookies = async () => ({ get: (nama) => (nama === "tk_unduh" && process.env.UJI_DITUTUP ? { value: process.env.UJI_DITUTUP } : undefined) });`,
  "next/navigation": `
    export const usePathname = () => process.env.UJI_PATH;
    export const redirect = (tujuan) => { throw new Error("dialihkan ke " + tujuan); };`,
  "next/link": `import { createElement } from "react"; export default (props) => createElement("a", props);`,
  "next/image": `import { createElement } from "react"; export default ({ src, alt, width, height }) => createElement("img", { src, alt, width, height });`,
  "@/lib/auth/akses": `
    export const wajibSesi = async () => ({ name: "Pengguna Uji", role: process.env.UJI_ROLE, wajib_ganti_password: false });
    export const pathSekarang = async () => process.env.UJI_PATH;`,
  "@/lib/auth/use-session": `export const useSession = () => {
    const isWali = process.env.UJI_ROLE === "wali_murid";
    return { isWali, beranda: isWali ? "/dashboard" : "/mudarris", user: undefined };
  };`,
  "@/lib/api/publik": `export const ambilProfilSekolah = async () => ({ namaSekolah: "TK Uji", logoUrl: null });`,
  "@/components/layout/dashboard/notifikasi-bell": `
    import { createElement } from "react"; export const NotifikasiBell = () => createElement("button", { "aria-label": "Notifikasi" });`,
  "@/components/layout/dashboard/sidebar": kosong("Sidebar"),
  "@/components/layout/dashboard/menu-hp": kosong("MenuHp"),
  "@/components/layout/dashboard/menu-pengguna": kosong("MenuPengguna"),
  "@/components/layout/dashboard/bottom-nav-wali": kosong("BottomNavWali"),
  "@/components/layout/dashboard/anak-switcher": kosong("AnakSwitcher"),
  "@/components/layout/dashboard/pesan-akses-ditolak": kosong("PesanAksesDitolak"),
};

registerHooks({
  resolve(nama, konteks, lanjut) {
    if (nama in TIRUAN) return { url: `tiruan:${nama}`, shortCircuit: true };
    // `tiruan:` bukan alamat berkas, jadi impor di dalamnya dicari dari berkas test ini.
    return lanjut(nama, konteks.parentURL?.startsWith("tiruan:") ? { ...konteks, parentURL: import.meta.url } : konteks);
  },
  load: (url, konteks, lanjut) =>
    url.startsWith("tiruan:") ? { format: "module", source: TIRUAN[url.slice("tiruan:".length)], shortCircuit: true } : lanjut(url, konteks),
});

type Layout = { default: (props: { children: ReactElement }) => Promise<ReactElement> };
type Keadaan = { role: string; path: string; peramban: string; ditutup: boolean };

async function tampilan({ role, path, peramban, ditutup }: Keadaan): Promise<string> {
  Object.assign(process.env, { UJI_ROLE: role, UJI_PATH: path, UJI_PERAMBAN: peramban, UJI_DITUTUP: ditutup ? "ditutup" : "" });
  const area = role === "wali_murid" ? "dashboard" : "mudarris";
  const { default: layout } = (await import(new URL(`app/${area}/layout.tsx`, SRC).href)) as Layout;
  const isi = await layout({ children: createElement("h1", null, "Salam") });
  return renderToStaticMarkup(createElement(QueryClientProvider, { client: new QueryClient() }, isi));
}

const adaPita = (html: string) => html.includes("Pakai aplikasinya");
const adaIkon = (html: string) => html.includes('aria-label="Unduh aplikasi"');
const ROLE = [
  ["wali_murid", "/dashboard", "/dashboard/tagihan"],
  ["guru", "/mudarris", "/mudarris/murid"],
  ["super_admin", "/mudarris", "/mudarris/guru"],
] as const;

for (const [role, beranda, halamanLain] of ROLE) {
  test(`Android, belum ditutup (${role}): pita di beranda saja, tanpa ikon`, async () => {
    const html = await tampilan({ role, path: beranda, peramban: PERAMBAN.Android, ditutup: false });
    assert.match(html, /href="\/aplikasi\/tk-ta8\.apk"[^>]*>Unduh<\/a>/);
    assert.ok(html.indexOf("Pakai aplikasinya") < html.indexOf("Salam"));
    assert.equal(adaIkon(html), false);

    const lain = await tampilan({ role, path: halamanLain, peramban: PERAMBAN.Android, ditutup: false });
    assert.deepEqual([adaPita(lain), adaIkon(lain)], [false, false]);
  });

  test(`Android, sudah ditutup (${role}): ikon di kiri lonceng di semua halaman, tanpa pita`, async () => {
    for (const path of [beranda, halamanLain]) {
      const html = await tampilan({ role, path, peramban: PERAMBAN.Android, ditutup: true });
      assert.deepEqual([adaPita(html), adaIkon(html)], [false, true]);
      assert.match(html, /<a href="\/aplikasi\/tk-ta8\.apk" aria-label="Unduh aplikasi"/);
      assert.ok(html.indexOf('aria-label="Unduh aplikasi"') < html.indexOf('aria-label="Notifikasi"'));
    }
  });

  test(`bukan Android (${role}): tanpa pita dan ikon`, async () => {
    for (const peramban of [PERAMBAN.iPhone, PERAMBAN.laptop]) {
      for (const ditutup of [false, true]) {
        const html = await tampilan({ role, path: beranda, peramban, ditutup });
        assert.ok(html.includes("Salam"));
        assert.deepEqual([adaPita(html), adaIkon(html)], [false, false]);
      }
    }
  });
}
