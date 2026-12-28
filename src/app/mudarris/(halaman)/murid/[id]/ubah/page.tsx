import type { Metadata } from "next";

import { UbahMurid } from "@/components/features/murid/ubah-murid";
import { KepalaHalaman } from "@/components/shared/kepala-halaman";
import { TautanKembali } from "@/components/shared/tautan-kembali";
import { wajibAkses } from "@/lib/auth/akses";
import { punyaIzin } from "@/lib/auth/role";
import { idDariParam } from "@/lib/halaman";

export const metadata: Metadata = { title: "Ubah Data Murid" };

export default async function UbahMuridPage({ params, searchParams }: PageProps<"/mudarris/murid/[id]/ubah">) {
  await wajibAkses((sesi) => punyaIzin(sesi, "data_murid", "kelola"));
  const id = idDariParam((await params).id);
  const { langkah } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <TautanKembali href={`/mudarris/murid/${id}`}>Kembali ke data murid</TautanKembali>
      <KepalaHalaman
        judul="Ubah Data Murid"
        deskripsi="Pilih langkah di bawah untuk langsung ke bagian yang ingin diubah."
      />
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <UbahMurid id={id} keKonfirmasi={langkah === "konfirmasi"} />
      </div>
    </div>
  );
}
