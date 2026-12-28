import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";

import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const SRC = new URL("../../../", import.meta.url);
const PERAMBAN = {
  android: "Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
  desktop: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36",
};

// Pengganti modul yang butuh server Next atau backend. Yang diuji hanya tombol yang dikirim tiap halaman beranda.
const TIRUAN: Record<string, string> = {
  "next/headers": `export const headers = async () => new Headers({ "user-agent": process.env.UJI_PERAMBAN });`,
  "@/lib/auth/akses": `export const wajibSesi = async () => ({ name: "Pengguna Uji", role: process.env.UJI_ROLE });`,
  "@/components/features/beranda/wali/beranda-wali": "export const BerandaWali = () => null;",
  "@/components/features/beranda/guru/beranda-guru": "export const BerandaGuru = () => null;",
  "@/components/features/beranda/kepala-sekolah/beranda-kepala-sekolah": "export const BerandaKepalaSekolah = () => null;",
};

registerHooks({
  resolve(nama, konteks, lanjut) {
    if (nama in TIRUAN) return { url: `tiruan:${nama}`, shortCircuit: true };
    if (!nama.startsWith("@/")) return lanjut(nama, konteks);
    const berkas = [".tsx", ".ts"].map((akhiran) => new URL(nama.slice(2) + akhiran, SRC)).find((url) => existsSync(url));
    assert.ok(berkas, `${nama} tidak ditemukan`);
    return { url: berkas.href, shortCircuit: true };
  },
  load(url, konteks, lanjut) {
    if (url.startsWith("tiruan:")) return { format: "module", source: TIRUAN[url.slice("tiruan:".length)], shortCircuit: true };
    if (!url.endsWith(".tsx")) return lanjut(url, konteks);
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, jsx: ts.JsxEmit.ReactJSX },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

type Tombol = ReactElement<object, () => Promise<ReactElement | null>>;
type Halaman = { default: () => Promise<ReactElement<{ aksi: Tombol }>> };

async function tombolDiBeranda(role: string, berkas: string, peramban: string): Promise<string> {
  process.env.UJI_ROLE = role;
  process.env.UJI_PERAMBAN = peramban;
  const halaman = (await import(new URL(berkas, SRC).href)) as Halaman;
  const { aksi } = (await halaman.default()).props;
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
