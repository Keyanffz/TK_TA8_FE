import type { Metadata } from "next";

import { PengumumanBaru } from "@/components/features/pengumuman/pengumuman-baru";
import { KepalaHalaman } from "@/components/shared/kepala-halaman";
import { TautanKembali } from "@/components/shared/tautan-kembali";
import { wajibAkses } from "@/lib/auth/akses";
import { punyaIzin, statusSesi } from "@/lib/auth/role";

export const metadata: Metadata = { title: "Tulis Pengumuman" };

export default async function PengumumanBaruPage({ searchParams }: PageProps<"/mudarris/pengumuman/baru">) {
  const user = await wajibAkses((sesi) => sesi.isSuperAdmin || sesi.isGuru);
  const { dari, kelas } = await searchParams;
  const dariTunggakan = dari === "tunggakan" && punyaIzin(statusSesi(user), "keuangan");
  const kelasId = Number(kelas);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <TautanKembali href={dariTunggakan ? "/mudarris/keuangan/tunggakan" : "/mudarris/pengumuman"}>{dariTunggakan ? "Kembali ke tunggakan" : "Kembali ke pengumuman"}</TautanKembali>
      <KepalaHalaman
        judul="Tulis Pengumuman"
        deskripsi={dariTunggakan ? "Pengingat untuk wali murid yang tagihan anaknya sudah melewati jatuh tempo." : "Simpan sebagai draft terlebih dahulu jika belum siap dikirim."}
      />
      <PengumumanBaru dariTunggakan={dariTunggakan} kelasId={Number.isInteger(kelasId) && kelasId > 0 ? kelasId : null} />
    </div>
  );
}
