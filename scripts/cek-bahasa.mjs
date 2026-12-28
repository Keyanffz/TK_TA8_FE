// Mencari kata kurang formal di teks UI (padanan di Bagian C3 PROMPT_FE_TK.md). Dibaca lewat pohon sintaks
// TypeScript, karena grep ikut menangkap komentar dan memecah kalimat JSX yang berganti baris.
import { readdirSync, readFileSync } from "node:fs";
import ts from "typescript";

const PADANAN = [
  [/\bkalau\b/i, "jika"],
  [/\b(di|ter)?pakai(nya)?\b|\bmemakai\b/i, "gunakan, digunakan, menggunakan"],
  [/\bbisa\b/i, "dapat"],
  [/\bsupaya\b/i, "agar"],
  [/\blewat\b/i, "melalui, setelah, melewati"],
  [/\bdulu\b/i, "terlebih dahulu"],
  [/\btadi\b/i, "sebelumnya"],
  [/\bjadi\b/i, "sehingga"],
  [/\bpunya\b/i, "memiliki"],
  [/\bwalau(pun)?\b/i, "meskipun"],
];

/** Nilai kode seperti "dipakai" selalu satu kata huruf kecil; teks untuk pengguna tidak. */
const nilaiKode = (teks) => /^[a-z_]+$/.test(teks);

let temuan = 0;
const berkasUi = readdirSync("src", { recursive: true })
  .filter((nama) => /\.tsx?$/.test(nama) && !/\.(test|d)\.ts$/.test(nama))
  .map((nama) => `src/${nama}`)
  .sort();
for (const berkas of berkasUi) {
  const sumber = ts.createSourceFile(berkas, readFileSync(berkas, "utf8"), ts.ScriptTarget.Latest, true);

  const periksa = (simpul) => {
    const teksJsx = ts.isJsxText(simpul);
    if (teksJsx || ts.isStringLiteralLike(simpul) || ts.isTemplateHead(simpul) || ts.isTemplateMiddleOrTemplateTail(simpul)) {
      for (const [kata, ganti] of PADANAN) {
        const cocok = kata.exec(simpul.text);
        if (!cocok || (!teksJsx && nilaiKode(simpul.text))) continue;
        const awal = simpul.getStart(sumber, false) + (teksJsx ? cocok.index : 0);
        const baris = sumber.getLineAndCharacterOfPosition(awal).line + 1;
        console.error(`${berkas}:${baris}: "${cocok[0]}" menjadi ${ganti} | ${simpul.text.replace(/\s+/g, " ").trim()}`);
        temuan += 1;
      }
    }
    ts.forEachChild(simpul, periksa);
  };
  periksa(sumber);
}
process.exitCode = temuan > 0 ? 1 : 0;
