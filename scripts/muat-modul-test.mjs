// Dipasang lewat `node --import` di `npm test`: node belum mengenal alias "@/" dan JSX.
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";

import ts from "typescript";

const SRC = new URL("../src/", import.meta.url);

registerHooks({
  resolve(nama, konteks, lanjut) {
    if (!nama.startsWith("@/")) return lanjut(nama, konteks);
    const berkas = [".tsx", ".ts"].map((akhiran) => new URL(nama.slice(2) + akhiran, SRC)).find((url) => existsSync(url));
    if (!berkas) throw new Error(`${nama} tidak ditemukan di src/`);
    return { url: berkas.href, shortCircuit: true };
  },
  load(url, konteks, lanjut) {
    if (!url.endsWith(".tsx")) return lanjut(url, konteks);
    const { outputText } = ts.transpileModule(readFileSync(new URL(url), "utf8"), {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext, jsx: ts.JsxEmit.ReactJSX },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});
