import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import type { Metadata } from "next";

import { BerandaGuru } from "@/components/features/beranda/guru/beranda-guru";
import { BerandaKepalaSekolah } from "@/components/features/beranda/kepala-sekolah/beranda-kepala-sekolah";
import { UnduhAplikasi } from "@/components/features/beranda/unduh-aplikasi";
import { ambilAbsensiHariIni } from "@/lib/api/absensi-server";
import { queryKeys } from "@/lib/api/query-keys";
import { wajibSesi } from "@/lib/auth/akses";

export const metadata: Metadata = { title: "Beranda" };

export default async function BerandaMudarrisPage() {
  // Absensi dimuat bersama halaman supaya kartunya langsung setinggi isinya. Kalau gagal, kartunya mengambil sendiri di browser.
  const queryClient = new QueryClient();
  const [user] = await Promise.all([
    wajibSesi(),
    queryClient.prefetchQuery({ queryKey: queryKeys.absensi.hariIni, queryFn: ambilAbsensiHariIni }),
  ]);
  const aksi = <UnduhAplikasi />;

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {user.role === "super_admin" ? <BerandaKepalaSekolah nama={user.name} aksi={aksi} /> : <BerandaGuru namaGuru={user.name} aksi={aksi} />}
    </HydrationBoundary>
  );
}
