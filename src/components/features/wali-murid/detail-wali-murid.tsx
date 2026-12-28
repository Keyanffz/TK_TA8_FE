"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { FormUbahWali } from "@/components/features/wali-murid/form-ubah-wali";
import { DialogKonfirmasi } from "@/components/shared/dialog-konfirmasi";
import { EmptyState } from "@/components/shared/empty-state";
import { FotoProfil } from "@/components/shared/foto-profil";
import { GalatMuat } from "@/components/shared/galat-muat";
import { KotakPesan } from "@/components/shared/kotak-pesan";
import { StatusBadge } from "@/components/shared/status-badge";
import { TombolSalin } from "@/components/shared/tombol-salin";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDetailWaliMurid, useResetPasswordWali, useUbahStatusWali } from "@/lib/api/wali-murid";
import { LABEL_HUBUNGAN, LABEL_STATUS_AKUN } from "@/lib/constants/label";
import { NADA_STATUS_AKUN } from "@/lib/constants/status";
import { formatNis, formatTanggalWaktu } from "@/lib/format";
import type { WaliMuridDetail } from "@/types/domain";

function AksiAkun({ wali, onReset }: { wali: WaliMuridDetail; onReset: (passwordAwal: string) => void }) {
  const ubahStatus = useUbahStatusWali(wali.id);
  const reset = useResetPasswordWali(wali.id);
  const aktif = wali.user.status === "aktif";
  // Urutan yang sama dengan backend: anak yang NIS-nya menjadi username didahulukan.
  const kontakUtama = wali.anak.filter((anak) => anak.is_kontak_utama);
  const anakAcuan = kontakUtama.find((anak) => anak.nis === wali.user.username) ?? kontakUtama[0];

  return (
    <div className="flex flex-wrap gap-2">
      <DialogKonfirmasi
        pemicu={<Button variant="outline">Reset Password</Button>}
        judul={`Kembalikan password ${wali.user.name} ke password awal?`}
        deskripsi={
          anakAcuan
            ? `Password menjadi password awal di kartu akun ${anakAcuan.nama_panggilan} dan wali wajib menggantinya saat masuk. Semua perangkat yang sedang masuk dikeluarkan.`
            : "Wali ini bukan kontak utama anak mana pun sehingga password awalnya tidak dapat ditentukan. Jadikan wali ini kontak utama di halaman murid terlebih dahulu."
        }
        labelAksi="Reset Password"
        onKonfirmasi={async () => {
          const hasil = await reset.mutateAsync();
          onReset(hasil.data.password_awal);
        }}
      />
      <DialogKonfirmasi
        pemicu={<Button variant={aktif ? "ghost" : "secondary"}>{aktif ? "Nonaktifkan Akun" : "Aktifkan Akun"}</Button>}
        judul={aktif ? `Nonaktifkan akun ${wali.user.name}?` : `Aktifkan akun ${wali.user.name}?`}
        deskripsi={aktif ? "Wali dikeluarkan dari semua perangkat dan tidak dapat masuk sampai diaktifkan lagi." : "Wali dapat masuk lagi dengan password terakhirnya."}
        labelAksi={aktif ? "Nonaktifkan" : "Aktifkan"}
        berbahaya={aktif}
        onKonfirmasi={async () => {
          await ubahStatus.mutateAsync(aktif ? "nonaktif" : "aktif");
          toast.success(aktif ? "Akun wali dinonaktifkan." : "Akun wali aktif kembali.");
        }}
      />
    </div>
  );
}

export function DetailWaliMurid({ id }: { id: number }) {
  const { data: wali, isPending, isLoadingError, error, refetch } = useDetailWaliMurid(id);
  const [passwordAwal, setPasswordAwal] = useState<string | null>(null);

  if (isPending) return <Skeleton aria-label="Memuat data wali" className="h-96 rounded-xl" />;
  if (isLoadingError) return <GalatMuat error={error} onCobaLagi={() => void refetch()} judulUtama />;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
      <div className="flex flex-col gap-6">
        <section className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-4">
            <FotoProfil nama={wali.user.name} url={wali.user.avatar_url} ukuran={64} className="size-16 text-lg" />
            <div className="min-w-0 flex-1">
              <h1 className="font-heading text-xl leading-tight font-extrabold">{wali.user.name}</h1>
              <p className="text-sm text-muted-foreground">
                Username <span className="font-bold tabular-nums">{wali.user.username ?? "-"}</span> · terakhir masuk{" "}
                {wali.user.last_login_at ? formatTanggalWaktu(wali.user.last_login_at) : "belum pernah"}
              </p>
              <StatusBadge nada={NADA_STATUS_AKUN[wali.user.status]} className="mt-1">
                {LABEL_STATUS_AKUN[wali.user.status]}
              </StatusBadge>
            </div>
          </div>
          {passwordAwal ? (
            <KotakPesan nada="sukses" judul="Sampaikan password awal ini ke wali">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-lg font-bold tracking-wide tabular-nums">{passwordAwal}</span>
                <TombolSalin teks={passwordAwal} label="Salin Password" />
              </div>
              <p className="mt-2">Wali wajib menggantinya saat masuk.</p>
            </KotakPesan>
          ) : wali.user.wajib_ganti_password ? (
            <KotakPesan nada="menunggu">Wali masih menggunakan password awal dari kartu akun dan akan diminta menggantinya saat masuk.</KotakPesan>
          ) : null}
          <AksiAkun wali={wali} onReset={setPasswordAwal} />
        </section>
        <section aria-labelledby="judul-ubah-wali" className="rounded-xl border border-border bg-card p-5 shadow-sm">
          <h2 id="judul-ubah-wali" className="mb-5 text-lg font-extrabold">
            Data wali
          </h2>
          <FormUbahWali key={wali.id} wali={wali} />
        </section>
      </div>
      <section aria-labelledby="judul-anak-wali" className="min-w-0">
        <h2 id="judul-anak-wali" className="mb-3 text-lg font-extrabold">
          Anak tertaut
        </h2>
        {wali.anak.length === 0 ? (
          <EmptyState ringkas judul="Belum ada anak yang tertaut." />
        ) : (
          <ul className="flex flex-col gap-3">
            {wali.anak.map((anak) => (
              <li key={anak.id}>
                <Link href={`/mudarris/murid/${anak.id}`} className="kartu-tautan flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                  <FotoProfil nama={anak.nama_lengkap} url={anak.foto_url} ukuran={44} className="size-11 text-sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold">{anak.nama_lengkap}</span>
                    <span className="block text-xs text-muted-foreground">
                      <span className="tabular-nums">{formatNis(anak.nis)}</span> · {anak.kelas?.nama ?? "Belum ada kelas"} · {LABEL_HUBUNGAN[anak.hubungan]}
                    </span>
                  </span>
                  {anak.is_kontak_utama ? <StatusBadge nada="sukses">Kontak utama</StatusBadge> : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
