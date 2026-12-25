"use client";

import { Download } from "lucide-react";
import Link from "next/link";

import { KotakPesan } from "@/components/shared/kotak-pesan";
import { Button, buttonVariants } from "@/components/ui/button";
import { simpanBlob } from "@/lib/api/unduh";
import type { HasilImportMurid } from "@/types/domain";

const TIPE_XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

/** Laporan dibuat backend dalam format template (kolom NIK dan nomor HP berupa teks), dikirim sebagai base64. */
function laporanXlsx(base64: string): Blob {
  return new Blob([Uint8Array.from(atob(base64), (huruf) => huruf.charCodeAt(0))], { type: TIPE_XLSX });
}

export function HasilImport({ hasil, namaFile, onUlang }: { hasil: HasilImportMurid; namaFile: string; onUlang: () => void }) {
  const jumlahGagal = hasil.gagal.length;
  const laporan = hasil.laporan_gagal;

  return (
    <div className="flex flex-col gap-4">
      <KotakPesan nada={hasil.dibuat > 0 ? "sukses" : "menunggu"} judul={`${hasil.dibuat} murid diimpor`}>
        Murid tersimpan tanpa NIS. Akun wali murid aktif dibuat setelah Kepala Sekolah mengisi NIS di halaman Murid Menunggu NIS; murid lulus,
        pindah, dan keluar tidak dibuatkan akun.
      </KotakPesan>
      {jumlahGagal > 0 ? (
        <KotakPesan nada="bahaya" judul={`${jumlahGagal} baris tidak diimpor`}>
          <p>Unduh laporannya, perbaiki baris sesuai kolom alasan, lalu impor ulang file laporan itu.</p>
          {laporan ? (
            <Button variant="outline" size="sm" className="mt-3" onClick={() => simpanBlob(laporanXlsx(laporan), `gagal-${namaFile.replace(/\.[^.]+$/, "")}.xlsx`)}>
              <Download aria-hidden="true" />
              Unduh Laporan Baris Gagal
            </Button>
          ) : null}
        </KotakPesan>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <Link href="/mudarris/murid" className={buttonVariants()}>
          Lihat Daftar Murid
        </Link>
        <Button variant="outline" onClick={onUlang}>
          Impor File Lain
        </Button>
      </div>
    </div>
  );
}
