"use client";

import { Check, ChevronDown, Plus } from "lucide-react";
import Link from "next/link";

import { useAnakAktif } from "@/components/layout/dashboard/anak-aktif";
import { FotoProfil } from "@/components/shared/foto-profil";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LABEL_STATUS_MURID } from "@/lib/constants/label";
import { NADA_STATUS_MURID } from "@/lib/constants/status";
import { cn } from "@/lib/utils";

/** Pemilih anak aktif untuk wali (B3); pilihan disimpan di cookie tk_anak. `ringkas`: tanpa foto di HP sempit, supaya namanya terbaca. */
export function AnakSwitcher({ ringkas }: { ringkas: boolean }) {
  const { anakAktif, daftarAnak, pilih } = useAnakAktif();
  if (!anakAktif) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex min-h-11 min-w-0 items-center gap-2 rounded-full bg-primary-strong py-1 pr-3 pl-1 font-heading text-sm font-bold transition-colors hover:bg-primary-deep lg:bg-primary-soft lg:text-primary-strong lg:hover:bg-primary-soft-strong",
          ringkas && "max-[411px]:gap-1 max-[411px]:pl-3",
        )}
      >
        <FotoProfil nama={anakAktif.nama_panggilan} url={anakAktif.foto_url} ukuran={32} className={cn("size-8 text-xs", ringkas && "max-[411px]:hidden")} />
        <span className="max-w-28 min-w-0 truncate">
          <span className="sr-only">Anak aktif: </span>
          {anakAktif.nama_panggilan}
        </span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="text-muted-foreground">Tampilkan data anak</DropdownMenuLabel>
        {daftarAnak.map((anak) => (
          <DropdownMenuItem
            key={anak.id}
            onSelect={() => pilih(anak.id)}
          >
            <FotoProfil nama={anak.nama_panggilan} url={anak.foto_url} ukuran={32} className="size-8 text-xs" />
            <span className="flex-1">
              <span className="block font-bold">{anak.nama_panggilan}</span>
              {anak.status === "aktif" ? (
                <span className="block text-xs text-muted-foreground">{anak.kelas ?? "Belum ada kelas"}</span>
              ) : (
                <StatusBadge nada={NADA_STATUS_MURID[anak.status]}>{LABEL_STATUS_MURID[anak.status]}</StatusBadge>
              )}
            </span>
            {anak.id === anakAktif.id ? <Check aria-label="Sedang ditampilkan" className="text-primary-strong" /> : null}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/dashboard/anak">
            <Plus aria-hidden="true" />
            Tambah kakak/adik
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
