import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { test } from "node:test";

import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const SRC = new URL("../../../", import.meta.url);
const PERAMBAN = {
  android: "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
  desktop: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36",
};

// Pengganti modul yang butuh server Next atau backend. Yang diuji hanya tombol yang dikirim tiap halaman beranda.
const TIRUAN: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers({ "user-agent": process.env.UJI_PERAMBAN });`,
  "@/lib/api/absensi-server": "export const ambilAbsensiHariIni = async () => null;",
  "@/lib/auth/akses": `export const wajibSesi = async () => ({ name: "Pengguna Uji", role: process.env.UJI_ROLE });`,
  "@/components/features/beranda/wali/beranda-wali": "export const BerandaWali = () => null;",
  "@/components/features/beranda/guru/beranda-guru": "export const BerandaGuru = () => null;",
  "@/components/features/beranda/kepala-sekolah/beranda-kepala-sekolah": "export const BerandaKepalaSekolah = () => null;",
};

registerHooks({
  resolve: (nama, konteks, lanjut) => (nama in TIRUAN ? { url: `tiruan:${nama}`, shortCircuit: true } : lanjut(nama, konteks)),
  load: (url, konteks, lanjut) =>
    url.startsWith("tiruan:") ? { format: "module", source: TIRUAN[url.slice("tiruan:".length)], shortCircuit: true } : lanjut(url, konteks),
});

type Tombol = ReactElement<object, () => Promise<ReactElement | null>>;
type Beranda = ReactElement<{ aksi: Tombol }>;
type Halaman = { default: () => Promise<Beranda | ReactElement<{ children: Beranda }>> };

async function tombolDiBeranda(role: string, berkas: string, peramban: string): Promise<string> {
  process.env.UJI_ROLE = role;
  process.env.UJI_PERAMBAN = peramban;
  const halaman = (await import(new URL(berkas, SRC).href)) as Halaman;
  const { props } = await halaman.default();
  const { aksi } = "aksi" in props ? props : props.children.props;
  return renderToStaticMarkup(await aksi.type());
}

const BERANDA = [
  ["wali_murid", "app/dashboard/(halaman)/page.tsx"],
  ["guru", "app/mudarris/(halaman)/page.tsx"],
  ["super_admin", "app/mudarris/(halaman)/page.tsx"],
] as const;

test("tombol unduh sama persis di beranda semua role", async () => {
  const [wali, ...lain] = await Promise.all(BERANDA.map(([role, berkas]) => tombolDiBeranda(role, berkas, PERAMBAN.android)));
  assert.match(wali, /^<a href="\/aplikasi\/tk-ta8\.apk"[^>]*>Unduh untuk Android<\/a>$/);
  for (const tombol of lain) assert.equal(tombol, wali);
});

for (const [role, berkas] of BERANDA) {
  test(`tombol unduh hanya tampil di Android (${role})`, async () => {
    assert.notEqual(await tombolDiBeranda(role, berkas, PERAMBAN.android), "");
    assert.equal(await tombolDiBeranda(role, berkas, PERAMBAN.iphone), "");
    assert.equal(await tombolDiBeranda(role, berkas, PERAMBAN.desktop), "");
  });
}
