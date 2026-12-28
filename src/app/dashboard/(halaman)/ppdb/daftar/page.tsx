import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { DaftarPpdbWali } from "@/components/features/ppdb/daftar-ppdb-wali";
import { KepalaHalaman } from "@/components/shared/kepala-halaman";
import { TautanKembali } from "@/components/shared/tautan-kembali";
import { ambilPpdbPublik } from "@/lib/api/publik";
import { wajibSesi } from "@/lib/auth/akses";

export const metadata: Metadata = { title: "Daftarkan Anak" };

export default async function DaftarPpdbWaliPage() {
  const [user, ppdb] = await Promise.all([wajibSesi(), ambilPpdbPublik()]);
  if (!ppdb.dibuka || ppdb.sisa_kuota <= 0) redirect("/dashboard/ppdb");

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <TautanKembali href="/dashboard/ppdb">Kembali ke PPDB</TautanKembali>
      <KepalaHalaman
        judul="Daftarkan Anak"
        deskripsi={ppdb.tahun_ajaran ? `Pendaftaran murid baru Tahun Ajaran ${ppdb.tahun_ajaran.nama}.` : undefined}
      />
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <DaftarPpdbWali idAkun={user.id} noHp={user.no_hp ?? ""} alamat={user.wali_murid?.alamat ?? ""} />
      </div>
    </div>
  );
}
