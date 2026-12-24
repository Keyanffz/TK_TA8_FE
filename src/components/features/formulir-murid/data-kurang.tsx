import { ClipboardList } from "lucide-react";
import { useId, type ReactNode } from "react";

import { BAGIAN_FORMULIR, fieldKurang, JUDUL_BAGIAN_FORMULIR, type BagianFormulir } from "@/components/features/formulir-murid/label-field";

type DataKurangProps = {
  /** `data_kurang` dari backend: field wajib formulir yang masih kosong. */
  field: readonly string[];
  judul?: string;
  /** Tiap isian menjadi tombol ke langkah tempat isiannya. */
  keLangkah?: (langkah: number) => void;
  /** Tombol di kepala kartu, misalnya Lengkapi Data. */
  aksi?: ReactNode;
};

type IsianKurang = { label: string; langkah: number };

function kelompokkan(field: readonly string[]): [BagianFormulir, IsianKurang[]][] {
  const kelompok = new Map<BagianFormulir, Map<string, IsianKurang>>();
  for (const nama of field) {
    const { bagian, label, langkah } = fieldKurang(nama);
    const isian = kelompok.get(bagian) ?? new Map<string, IsianKurang>();
    isian.set(label, { label, langkah });
    kelompok.set(bagian, isian);
  }
  return BAGIAN_FORMULIR.flatMap((bagian): [BagianFormulir, IsianKurang[]][] => {
    const isian = kelompok.get(bagian);
    return isian ? [[bagian, [...isian.values()]]] : [];
  });
}

/**
 * Isian wajib yang belum diisi, dikelompokkan per bagian formulir (anak, ayah, ibu, wali) supaya staf langsung tahu
 * bagian mana yang perlu ditanyakan ke orang tua. Aturan wajibnya dari backend (`data_kurang`), FE hanya menampilkan.
 */
export function DataKurang({ field, judul = "Data belum lengkap", keLangkah, aksi }: DataKurangProps) {
  const idJudul = useId();
  if (field.length === 0) return null;
  const kelompok = kelompokkan(field);
  const jumlah = kelompok.reduce((total, [, isian]) => total + isian.length, 0);

  return (
    <section aria-labelledby={idJudul} className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-status-menunggu-soft text-status-menunggu">
          <ClipboardList aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1 basis-40">
          <h2 id={idJudul} className="font-heading text-base leading-tight font-bold">
            {judul}
          </h2>
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-status-menunggu tabular-nums">{jumlah}</span> isian wajib masih kosong
          </p>
        </div>
        {aksi}
      </div>
      <dl className="divide-y divide-border">
        {kelompok.map(([bagian, isian]) => (
          <div key={bagian} className="grid gap-1 px-4 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
            <dt className="text-sm font-bold">
              {JUDUL_BAGIAN_FORMULIR[bagian]} <span className="font-normal text-muted-foreground tabular-nums">({isian.length})</span>
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
                {isian.map(({ label, langkah }) => (
                  <li key={label} className="flex items-center after:ml-2 after:text-muted-foreground after:content-['·'] last:after:content-none">
                    {keLangkah ? (
                      <button
                        type="button"
                        onClick={() => keLangkah(langkah)}
                        className="inline-flex min-h-11 md:min-h-8 items-center font-bold text-primary-strong underline-offset-4 hover:underline"
                      >
                        {label}
                      </button>
                    ) : (
                      label
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
