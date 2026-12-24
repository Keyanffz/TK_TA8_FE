import type { ReactNode } from "react";

import { KELAS_NADA, type NadaStatus } from "@/lib/constants/status";
import { cn } from "@/lib/utils";

type KotakPesanProps = {
  nada: Extract<NadaStatus, "sukses" | "bahaya" | "menunggu" | "proses">;
  judul?: string;
  /** Untuk pesan yang menggantikan seluruh isi halaman, supaya halaman tetap punya h1. */
  judulUtama?: boolean;
  children: ReactNode;
  className?: string;
};

/** Pesan di dalam halaman/form, misalnya akun nonaktif atau konfirmasi terkirim. */
export function KotakPesan({ nada, judul, judulUtama, children, className }: KotakPesanProps) {
  const Judul = judulUtama ? "h1" : "p";
  return (
    <div
      role={nada === "bahaya" ? "alert" : "status"}
      className={cn("rounded-md px-4 py-3 text-sm", KELAS_NADA[nada], className)}
    >
      {judul ? <Judul className="font-semibold">{judul}</Judul> : null}
      <div className={judul ? "mt-1" : undefined}>{children}</div>
    </div>
  );
}
