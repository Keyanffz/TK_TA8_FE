"use client";

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";

import { PantauSambungan } from "@/components/shared/pantau-sambungan";
import { ApiError } from "@/lib/api/errors";
import { queryKeys } from "@/lib/api/query-keys";
import { BERANDA_STAFF, RUTE_GANTI_PASSWORD } from "@/lib/auth/path";
import { RUTE_LOGIN, ruteLogin, urlLogin } from "@/lib/auth/rute-login";
import type { User } from "@/types/domain";

// Data yang memuat signed URL file private (berlaku 30 menit) harus diambil
// ulang jauh sebelum URL-nya kedaluwarsa.
const STALE_TIME_MS = 60_000;
const MAKS_PERCOBAAN_ULANG = 2;

function bolehDicobaUlang(jumlahGagal: number, error: unknown): boolean {
  if (error instanceof ApiError && error.status < 500) return false;
  return jumlahGagal < MAKS_PERCOBAAN_ULANG;
}

export function Providers({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [queryClient] = useState(() => {
    // 401 berarti token di cookie sudah ditolak backend (proxy juga sudah
    // menghapus cookie-nya). Cache dikosongkan supaya data akun ini tidak
    // tertinggal, lalu pengguna diarahkan ke halaman login.
    // PASSWORD_WAJIB_DIGANTI: layout dashboard sudah mengarahkan wali ke halaman
    // ganti password, tetapi layout tidak dirender ulang saat navigasi di browser,
    // jadi penolakan backend ini ditangani juga di sini.
    // FORBIDDEN bisa berarti izin guru baru saja dicabut Kepala Sekolah; sesi diambil
    // ulang supaya menu dan tombol aksi ikut berubah tanpa harus masuk ulang.
    const tanganiError = (error: unknown) => {
      if (!(error instanceof ApiError)) return;
      if (error.status === 401) {
        const { pathname, search } = window.location;
        // Query lain yang ikut ditolak sesudah pindah ke halaman login tidak mengalihkan lagi,
        // supaya ?next= yang pertama tidak tertimpa.
        if (pathname === RUTE_LOGIN.staff || pathname === RUTE_LOGIN.wali) return;
        // Area staff dikenali dari path karena cache user bisa sudah kosong dan cookie tk_role
        // sudah dihapus proxy.
        const diAreaStaff = pathname === BERANDA_STAFF || pathname.startsWith(`${BERANDA_STAFF}/`);
        const login = diAreaStaff ? RUTE_LOGIN.staff : ruteLogin(client.getQueryData<User>(queryKeys.me)?.role);
        client.clear();
        router.replace(urlLogin(login, `${pathname}${search}`));
      } else if (error.code === "PASSWORD_WAJIB_DIGANTI") {
        router.replace(RUTE_GANTI_PASSWORD);
        router.refresh();
      } else if (error.code === "FORBIDDEN") {
        void client.invalidateQueries({ queryKey: queryKeys.me });
      }
    };
    const client = new QueryClient({
      queryCache: new QueryCache({ onError: tanganiError }),
      mutationCache: new MutationCache({ onError: tanganiError }),
      defaultOptions: {
        queries: { staleTime: STALE_TIME_MS, retry: bolehDicobaUlang },
        mutations: { retry: false },
      },
    });
    return client;
  });

  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>{children}</NuqsAdapter>
      <Toaster
        position="top-center"
        richColors
        closeButton
        containerAriaLabel="Pemberitahuan"
        toastOptions={{ closeButtonAriaLabel: "Tutup" }}
        style={{ fontFamily: "inherit" }}
      />
      <PantauSambungan />
    </QueryClientProvider>
  );
}
