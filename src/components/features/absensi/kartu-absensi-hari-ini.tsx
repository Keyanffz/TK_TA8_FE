"use client";

import Link from "next/link";

import { GalatMuat } from "@/components/shared/galat-muat";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ringkasanAbsenHariIni } from "@/lib/absensi";
import { useAbsensiHariIni } from "@/lib/api/absensi";
import { useSession } from "@/lib/auth/use-session";
import { LABEL_STATUS_ABSENSI } from "@/lib/constants/label";
import { NADA_STATUS_ABSENSI } from "@/lib/constants/status";
import { cn } from "@/lib/utils";

/**
 * Kartu paling atas di beranda guru dan Kepala Sekolah. Absennya sendiri tetap di /mudarris/absensi. Datanya biasanya
 * sudah ikut halaman; kalau harus dimuat di browser, tingginya dipesan setinggi keadaan yang bertombol.
 */
export function KartuAbsensiHariIni() {
  const { isSuperAdmin } = useSession();
  const { data, isPending, isLoadingError, error, refetch } = useAbsensiHariIni();
  const isi = data ? ringkasanAbsenHariIni(data, isSuperAdmin) : null;

  return (
    <section
      aria-labelledby="judul-absensi-hari-ini"
      className={cn(
        "flex flex-col justify-center gap-4 rounded-xl bg-card p-4 text-foreground shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5",
        !data && "min-h-50 sm:min-h-35",
      )}
    >
      <div className="min-w-0 sm:flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 id="judul-absensi-hari-ini" className="font-heading text-lg font-extrabold">
            Absensi hari ini
          </h2>
          {isi?.status ? (
            <StatusBadge nada={NADA_STATUS_ABSENSI[isi.status]} className="text-sm">
              {LABEL_STATUS_ABSENSI[isi.status]}
            </StatusBadge>
          ) : null}
        </div>
        {isPending ? (
          <div aria-label="Memuat absensi hari ini" className="mt-2 flex flex-col gap-2">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-6 w-full max-w-sm" />
          </div>
        ) : isLoadingError ? (
          <GalatMuat error={error} onCobaLagi={() => void refetch()} className="mt-2" />
        ) : isi ? (
          <>
            {isi.jam.length > 0 ? (
              <dl className="mt-1 flex flex-wrap gap-x-5">
                {isi.jam.map(({ label, waktu }) => (
                  <div key={label} className="flex items-baseline gap-1.5">
                    <dt>{label}</dt>
                    <dd className="font-heading text-xl leading-tight font-extrabold tabular-nums">{waktu}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <p className="mt-1 max-w-prose">{isi.keterangan}</p>
          </>
        ) : null}
      </div>
      {isi?.tombol ? (
        <Link href="/mudarris/absensi" className={cn(buttonVariants({ size: "lg" }), "h-14 w-full text-lg sm:w-auto sm:px-8")}>
          {isi.tombol}
        </Link>
      ) : null}
    </section>
  );
}
