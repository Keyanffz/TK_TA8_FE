import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import type { Metadata } from "next";

import { BerandaGuru } from "@/components/features/beranda/guru/beranda-guru";
import { BerandaKepalaSekolah } from "@/components/features/beranda/kepala-sekolah/beranda-kepala-sekolah";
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

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {user.role === "super_admin" ? <BerandaKepalaSekolah nama={user.name} /> : <BerandaGuru namaGuru={user.name} />}
    </HydrationBoundary>
  );
}
