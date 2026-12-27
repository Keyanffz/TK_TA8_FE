"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { IlustrasiWali } from "@/components/features/auth/ilustrasi-login";
import { AgendaRingkas, PengumumanRingkas } from "@/components/features/beranda/daftar-ringkas";
import { KegiatanRingkas } from "@/components/features/beranda/kegiatan-ringkas";
import { PanelBeranda } from "@/components/features/beranda/panel-beranda";
import { SapaanBeranda } from "@/components/features/beranda/sapaan-beranda";
import { InfoSekolah } from "@/components/features/beranda/wali/info-sekolah";
import { KartuAnak } from "@/components/features/beranda/wali/kartu-anak";
import { KartuTagihan } from "@/components/features/beranda/wali/kartu-tagihan";
import { useAnakAktif } from "@/components/layout/dashboard/anak-aktif";
import { GalatMuat } from "@/components/shared/galat-muat";
import { KotakPesan } from "@/components/shared/kotak-pesan";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardWali } from "@/lib/api/dashboard";
import type { AnakRingkas } from "@/lib/auth/anak-aktif";
import { BERANDA_WALI } from "@/lib/auth/path";

const KELAS_ISI = "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8";

export function BerandaWali({ namaWali, aksi }: { namaWali: string; aksi?: ReactNode }) {
  const { anakAktif } = useAnakAktif();

  if (!anakAktif) return <BelumAdaAnak namaWali={namaWali} aksi={aksi} />;
  return <BerandaAnak namaWali={namaWali} anak={anakAktif} aksi={aksi} />;
}

function BerandaAnak({ namaWali, anak, aksi }: { namaWali: string; anak: AnakRingkas; aksi?: ReactNode }) {
  const { data, isPending, isLoadingError, error, refetch } = useDashboardWali(anak.id);

  return (
    <>
      <SapaanBeranda nama={namaWali} aksi={aksi}>
        <KartuAnak
          namaPanggilan={data?.anak?.nama_panggilan ?? anak.nama_panggilan}
          namaLengkap={data?.anak?.nama_lengkap}
          kelas={data?.anak ? (data.anak.kelas?.nama ?? null) : anak.kelas}
          fotoUrl={data?.anak ? data.anak.foto_url : anak.foto_url}
          hubungan={data?.anak?.hubungan}
        />
      </SapaanBeranda>
      <div className={`${KELAS_ISI} masuk-bergiliran mt-2 flex flex-col gap-6`}>
        {isPending ? (
          <KerangkaBeranda />
        ) : isLoadingError ? (
          <GalatMuat error={error} onCobaLagi={() => void refetch()} />
        ) : (
          <>
            {data.anak && !data.anak.data_lengkap && anak.status === "aktif" ? (
              <KotakPesan nada="menunggu" judul={`Data ${data.anak.nama_panggilan} belum lengkap`}>
                <p>Lengkapi isian formulir data murid yang masih kosong. Isian yang sudah ada hanya bisa diubah lewat sekolah.</p>
                <Link href={`/dashboard/anak/${data.anak.id}`} className={buttonVariants({ size: "sm", className: "mt-3" })}>
                  Lengkapi Data
                </Link>
              </KotakPesan>
            ) : null}
            {data.info_sekolah ? (
              <InfoSekolah
                judul={data.info_sekolah.judul}
                isi={data.info_sekolah.isi}
                nada={data.info_sekolah.nada}
                berlakuSampai={data.info_sekolah.berlaku_sampai}
              />
            ) : null}
            <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
              <KartuTagihan
                namaAnak={data.anak?.nama_panggilan ?? anak.nama_panggilan}
                tagihan={data.tagihan_aktif}
                totalBelumBayar={data.total_belum_bayar}
              />
              {/* Di desktop agenda mengisi kolom samping tagihan; di HP pindah ke paling bawah (B5). */}
              <PanelBeranda judul="Agenda Sekolah" tautan={{ href: "/dashboard/agenda", label: "Kalender" }} className="hidden lg:block">
                <AgendaRingkas agenda={data.agenda_mendatang} />
              </PanelBeranda>
            </div>
            <PanelBeranda judul="Kegiatan Kelas" tautan={{ href: "/dashboard/kegiatan", label: "Semua kegiatan" }}>
              <KegiatanRingkas kegiatan={data.kegiatan_terbaru} beranda={BERANDA_WALI} />
            </PanelBeranda>
            <PanelBeranda judul="Pengumuman" tautan={{ href: "/dashboard/pengumuman", label: "Semua" }}>
              <PengumumanRingkas pengumuman={data.pengumuman_terbaru} beranda={BERANDA_WALI} />
            </PanelBeranda>
            <PanelBeranda judul="Agenda Sekolah" tautan={{ href: "/dashboard/agenda", label: "Kalender" }} className="lg:hidden">
              <AgendaRingkas agenda={data.agenda_mendatang} />
            </PanelBeranda>
          </>
        )}
      </div>
    </>
  );
}

/** Wali tanpa anak tertaut (misalnya tautannya dilepas Kepala Sekolah): tambah anak atau daftar PPDB. */
function BelumAdaAnak({ namaWali, aksi }: { namaWali: string; aksi?: ReactNode }) {
  return (
    <>
      <SapaanBeranda nama={namaWali} keterangan="Akun Anda belum terhubung dengan data anak di sekolah." aksi={aksi} />
      <div className={`${KELAS_ISI} mt-2`}>
        <section className="gerak-masuk flex flex-col gap-6 rounded-xl border-2 border-primary bg-card p-6 shadow-md sm:flex-row sm:items-center">
          <IlustrasiWali className="w-36 shrink-0" />
          <div>
            <h2 className="text-lg font-extrabold">Hubungkan akun dengan anak Anda</h2>
            <p className="mt-1 text-muted-foreground">
              Kalau anak sudah bersekolah di sini, tambahkan dengan NIS dan tanggal lahir anak. Kalau anak belum terdaftar,
              daftarkan lewat PPDB.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/dashboard/anak" className={buttonVariants({ size: "lg" })}>
                Tambah Anak
              </Link>
              <Link href="/dashboard/ppdb" className={buttonVariants({ size: "lg", variant: "outline" })}>
                Daftar PPDB
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function KerangkaBeranda() {
  return (
    <div aria-busy="true" aria-label="Memuat beranda" className="flex flex-col gap-6">
      <Skeleton className="h-72 rounded-xl" />
      <Skeleton className="h-56 rounded-xl" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    </div>
  );
}
