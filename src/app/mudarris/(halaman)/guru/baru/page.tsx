import type { Metadata } from "next";

import { TambahGuru } from "@/components/features/guru/tambah-guru";
import { KepalaHalaman } from "@/components/shared/kepala-halaman";
import { TautanKembali } from "@/components/shared/tautan-kembali";
import { wajibAkses } from "@/lib/auth/akses";

export const metadata: Metadata = { title: "Tambah Guru" };

export default async function TambahGuruPage() {
  await wajibAkses((sesi) => sesi.isSuperAdmin);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <TautanKembali href="/mudarris/guru">Kembali ke daftar guru</TautanKembali>
      <KepalaHalaman judul="Tambah Guru" deskripsi="Akun langsung aktif. Guru masuk dengan akun Google beremail yang Anda isi, tanpa password." />
      <TambahGuru />
    </div>
  );
}
