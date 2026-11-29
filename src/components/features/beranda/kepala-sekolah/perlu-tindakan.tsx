import { ArrowRight, BookOpenText, Check, ClipboardList, IdCard, UserPlus, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { AngkaNaik } from "@/components/shared/angka-naik";
import type { DashboardKepalaSekolah } from "@/lib/api/dashboard";
import { cn } from "@/lib/utils";

type Tertunda = DashboardKepalaSekolah["tertunda"];

const TINDAKAN: readonly { kunci: keyof Tertunda; label: string; href: string; ikon: LucideIcon }[] = [
  { kunci: "rapor_diajukan", label: "Rapor menunggu review", href: "/mudarris/rapor", ikon: BookOpenText },
  { kunci: "pendaftaran_baru", label: "Pendaftar PPDB baru", href: "/mudarris/ppdb", ikon: UserPlus },
  { kunci: "murid_menunggu_nis", label: "Murid menunggu NIS", href: "/mudarris/murid/menunggu-nis", ikon: IdCard },
  { kunci: "murid_data_belum_lengkap", label: "Data murid belum lengkap", href: "/mudarris/murid?status=aktif&lengkap=belum", ikon: ClipboardList },
];

/**
 * Panel "Perlu Tindakan" (B5), hal paling penting di beranda Kepala Sekolah. Di atas blok hijau, yang menunggu
 * tindakan berupa kartu putih (paling kontras dengan hijau) dengan ikon bernada menunggu; yang kosong tenggelam
 * ke hijau tua. Kuning tidak dipakai di sini karena sudah berarti menu terpilih dan tombol utama.
 */
export function PerluTindakan({ tertunda }: { tertunda: Tertunda }) {
  const semuaBeres = TINDAKAN.every(({ kunci }) => tertunda[kunci] === 0);

  if (semuaBeres) {
    return (
      <p className="gerak-masuk flex items-center gap-3 rounded-xl bg-card p-4 font-bold text-foreground shadow-sm">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-status-sukses-soft text-status-sukses">
          <Check aria-hidden="true" className="size-5" />
        </span>
        Tidak ada yang menunggu tindakan Anda.
      </p>
    );
  }

  return (
    <div>
      <h2 className="mb-3 font-heading text-lg font-extrabold">Perlu Tindakan</h2>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {TINDAKAN.map(({ kunci, label, href, ikon: Ikon }, indeks) => {
          const jumlah = tertunda[kunci];
          const ada = jumlah > 0;
          return (
            <li key={kunci} className="gerak-masuk" style={{ "--i": indeks + 2 } as CSSProperties}>
              <Link
                href={href}
                className={cn(
                  "flex h-full flex-col rounded-xl p-4",
                  ada
                    ? "kartu-tautan bg-card text-foreground shadow-sm"
                    : "bg-primary-deep/45 text-primary-foreground transition-[background-color,scale] duration-150 hover:bg-primary-deep/70 active:scale-98",
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <AngkaNaik nilai={jumlah} className="font-heading text-2xl leading-none font-extrabold" />
                  <span
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full",
                      ada ? "bg-status-menunggu-soft text-status-menunggu" : "bg-primary-foreground/10",
                    )}
                  >
                    <Ikon aria-hidden="true" className="size-5" />
                  </span>
                </span>
                <span className="mt-3 flex flex-1 items-end gap-1 text-sm font-bold">
                  {label}
                  <ArrowRight aria-hidden="true" className={cn("ml-auto size-4 shrink-0", ada ? "panah-kartu text-primary-strong" : "opacity-70")} />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
