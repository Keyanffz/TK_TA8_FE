import type { Metadata } from "next";

import { TambahMurid } from "@/components/features/murid/tambah-murid";
import { KepalaHalaman } from "@/components/shared/kepala-halaman";
import { TautanKembali } from "@/components/shared/tautan-kembali";
import { wajibAkses } from "@/lib/auth/akses";
import { punyaIzin } from "@/lib/auth/role";

export const metadata: Metadata = { title: "Tambah Murid" };

export default async function TambahMuridPage() {
  await wajibAkses((sesi) => punyaIzin(sesi, "data_murid", "kelola"));

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <TautanKembali href="/mudarris/murid">Kembali ke daftar murid</TautanKembali>
      <KepalaHalaman
        judul="Tambah Murid"
        deskripsi="Murid tersimpan tanpa NIS. Setelah Kepala Sekolah mengisi NIS, akun wali dibuat dan kartu akunnya dapat diunduh di halaman murid."
      />
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
        <TambahMurid />
      </div>
    </div>
  );
}
