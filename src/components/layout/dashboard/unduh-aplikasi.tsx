"use client";

import { Download, X } from "lucide-react";
import { useRef, type Ref } from "react";

import { LogoSekolah } from "@/components/shared/logo-sekolah";
import { Button, buttonVariants } from "@/components/ui/button";
import { ALAMAT_APK } from "@/lib/unduh-aplikasi";
import { cn } from "@/lib/utils";

type PitaUnduhProps = {
  namaSekolah: string;
  logoUrl: string | null;
  /** `tinggi`: tinggi pita saat ditutup, supaya tempatnya bisa mengempis. */
  onTutup: (tinggi: number) => void;
};

/** Ajakan memasang aplikasi Android, di antara topbar dan salam beranda. */
export function PitaUnduh({ namaSekolah, logoUrl, onTutup }: PitaUnduhProps) {
  const pita = useRef<HTMLElement>(null);
  const tutup = () => onTutup(pita.current?.offsetHeight ?? 0);

  return (
    <section ref={pita} aria-label="Aplikasi Android" className="bg-primary px-3 pt-1 sm:px-6 lg:px-8 lg:pt-4">
      <div className="mx-auto flex max-w-6xl items-center gap-2.5 rounded-xl bg-card p-2 text-foreground shadow-sm">
        <span className="shrink-0 rounded-md bg-primary-soft p-1 max-[339px]:hidden">
          <LogoSekolah logoUrl={logoUrl} namaSekolah={namaSekolah} ukuran={32} className="size-8" />
        </span>
        <div className="min-w-0 flex-1 leading-tight max-[339px]:pl-1.5">
          <p className="font-heading font-bold">Gunakan Aplikasi</p>
          <p className="text-sm text-muted-foreground">Tersedia notifikasi</p>
        </div>
        {/* Ditunda sampai peramban menjalankan unduhannya, karena menutup pita ikut membuang tautan ini. */}
        <a href={ALAMAT_APK} onClick={() => void setTimeout(tutup)} className={buttonVariants({ size: "sm", className: "min-h-11" })}>
          Unduh
        </a>
        <Button variant="ghost" size="icon" aria-label="Tutup" onClick={tutup} className="min-h-11 min-w-11">
          <X aria-hidden="true" className="size-5" />
        </Button>
      </div>
    </section>
  );
}

/** Pengganti pita sesudah ditutup, di kiri lonceng di semua halaman. */
export function IkonUnduh({ ref, baru }: { ref: Ref<HTMLAnchorElement>; baru: boolean }) {
  return (
    <a
      ref={ref}
      href={ALAMAT_APK}
      aria-label="Unduh aplikasi"
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-primary-foreground/15 lg:hover:bg-muted",
        baru && "gerak-masuk",
      )}
    >
      <Download aria-hidden="true" className="size-5" />
    </a>
  );
}
