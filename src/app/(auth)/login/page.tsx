import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { FormLoginWali } from "@/components/features/auth/form-login-wali";
import { IlustrasiWali } from "@/components/features/auth/ilustrasi-login";

export const metadata: Metadata = { title: "Masuk Wali Murid" };

// Halaman statis bisa diambil dari cache browser tanpa melewati proxy.ts,
// sehingga pengguna yang sudah masuk tidak diarahkan ke dashboard.
export const dynamic = "force-dynamic";

export default function LoginWaliPage() {
  return (
    <>
      <div className="gerak-masuk-naik rounded-xl bg-highlight p-6 text-highlight-foreground">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl leading-tight font-extrabold">Masuk sebagai Orang Tua / Wali Murid</h1>
          <IlustrasiWali className="w-24 shrink-0" />
        </div>
        <p className="mt-3">Siapkan kartu akun dari sekolah. NIS anak dan password awal tertulis di sana.</p>
        <p className="mt-2 text-sm">Saat pertama masuk, Anda diminta mengganti password awal itu.</p>
      </div>
      <div className="mt-8">
        <Suspense>
          <FormLoginWali />
        </Suspense>
      </div>
      <ul className="mt-8 space-y-2 text-sm text-muted-foreground">
        <li>Memiliki lebih dari satu anak di sekolah ini? Masuk dengan NIS salah satu anak, lalu tambahkan kakak atau adiknya dari menu Anak Saya.</li>
        <li>
          Anak belum bersekolah di sini?{" "}
          <Link href="/ppdb" className="font-bold text-primary-strong hover:underline">
            Lihat info pendaftaran murid baru
          </Link>
          .
        </li>
      </ul>
    </>
  );
}
