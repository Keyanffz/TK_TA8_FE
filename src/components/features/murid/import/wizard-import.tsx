"use client";

import { Download, FileSpreadsheet } from "lucide-react";
import { useState } from "react";

import { HasilImport } from "@/components/features/murid/import/hasil-import";
import { TabelPratinjau } from "@/components/features/murid/import/tabel-pratinjau";
import { PenandaLangkah } from "@/components/shared/penanda-langkah";
import { KolomPilih, KolomTeks } from "@/components/shared/kolom-teks";
import { KotakPesan } from "@/components/shared/kotak-pesan";
import { Button } from "@/components/ui/button";
import { ApiError, pesanError } from "@/lib/api/errors";
import { ambilTemplateImport, usePratinjauImportMurid, useSimpanImportMurid } from "@/lib/api/murid";
import { simpanBlob } from "@/lib/api/unduh";
import { OPSI_AGAMA } from "@/lib/constants/formulir";
import { hariIniJakarta } from "@/lib/tanggal";
import type { HasilImportMurid, PratinjauImportMurid } from "@/types/domain";

const LANGKAH = ["Unduh Template", "Unggah File", "Periksa dan Impor"] as const;
/** Sama dengan batas backend (`ImportMuridRequest`). */
const UKURAN_MAKS_BYTE = 2 * 1024 * 1024;

function pesanGagal(error: unknown): string {
  return error instanceof ApiError ? (error.errors?.file?.[0] ?? error.message) : pesanError(error);
}

/**
 * Import murid dari Excel/CSV (A2.14): unduh template atau pakai Excel rekapan sekolah, unggah untuk diperiksa per baris
 * tanpa menyimpan, lalu impor semua baris valid dalam satu transaksi. File dan nilai bawaan yang sama dikirim lagi saat
 * impor dan diperiksa ulang oleh backend.
 */
export function WizardImport() {
  const [langkah, setLangkah] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [agama, setAgama] = useState("");
  const [tanggalMasuk, setTanggalMasuk] = useState("");
  const [pratinjau, setPratinjau] = useState<PratinjauImportMurid | null>(null);
  const [hasil, setHasil] = useState<HasilImportMurid | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [mengunduh, setMengunduh] = useState(false);
  const periksa = usePratinjauImportMurid();
  const simpan = useSimpanImportMurid();
  const bawaan = { agama: OPSI_AGAMA.find((opsi) => opsi.nilai === agama)?.nilai, tanggalMasuk: tanggalMasuk || undefined };

  const unduhTemplate = async () => {
    setGalat(null);
    setMengunduh(true);
    try {
      simpanBlob(await ambilTemplateImport(), "template-import-murid.xlsx");
    } catch (error) {
      setGalat(pesanGagal(error));
    } finally {
      setMengunduh(false);
    }
  };

  const pilihFile = (dipilih: File | undefined) => {
    setGalat(null);
    if (!dipilih) return;
    if (!/\.(xlsx|csv)$/i.test(dipilih.name)) return setGalat("Pilih file berformat .xlsx atau .csv.");
    if (dipilih.size > UKURAN_MAKS_BYTE) return setGalat("Ukuran file maksimal 2 MB. Bagi data menjadi beberapa file.");
    setFile(dipilih);
  };

  const periksaFile = () => {
    if (!file) return setGalat("Pilih file yang sudah diisi.");
    setGalat(null);
    periksa.mutate({ file, bawaan }, {
      onSuccess: (data) => {
        setPratinjau(data);
        setLangkah(2);
      },
      onError: (error) => setGalat(pesanGagal(error)),
    });
  };

  const impor = () => {
    if (!file) return;
    setGalat(null);
    simpan.mutate({ file, bawaan }, {
      onSuccess: ({ data }) => setHasil(data),
      onError: (error) => setGalat(pesanGagal(error)),
    });
  };

  const ulang = () => {
    setFile(null);
    setPratinjau(null);
    setHasil(null);
    setGalat(null);
    setLangkah(1);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <PenandaLangkah judul={LANGKAH} aktif={hasil ? LANGKAH.length - 1 : langkah} label="Langkah import murid" />

      {langkah === 0 ? (
        <div className="flex flex-col gap-4">
          <p className="max-w-prose text-sm">
            Isi sheet <span className="font-bold">Murid</span> mulai baris kedua, satu murid per baris. Aturan setiap kolom ada di sheet{" "}
            <span className="font-bold">Petunjuk</span>. Data alumni tahun-tahun lalu dapat dimasukkan sekaligus dengan kolom status dan tahun lulus;
            alumni tidak dibuatkan akun wali dan tidak ditagih. Maksimal 500 baris per file.
          </p>
          <p className="max-w-prose text-sm">
            Excel rekapan sekolah juga dapat langsung diunggah tanpa template, asalkan kolomnya memuat nama lengkap, L/P, tempat dan tanggal lahir,
            nama ayah dan ibu beserta pekerjaannya, dan alamat.
          </p>
          <ul className="max-w-prose list-disc pl-5 text-sm">
            <li>
              Kolom bertanda <span className="font-bold">*</span> harus ada dan terisi: nama lengkap, jenis kelamin, tempat lahir, tanggal lahir, dan
              alamat. Nama panggilan yang kosong diisi kata pertama nama lengkap. Agama dan tanggal masuk dapat diisi di kolomnya, atau dipilih sekali untuk
              semua baris di langkah berikutnya.
            </li>
            <li>
              Kolom formulir data murid lainnya (kesehatan, ayah, ibu, wali, kontak utama) boleh dikosongkan; murid tetap diimpor dan tertandai
              &ldquo;Data belum lengkap&rdquo;, lalu wali melengkapinya dari dashboard.
            </li>
            <li>Pekerjaan boleh ditulis bebas. Yang tidak ada di daftar pilihan disimpan sebagai Lainnya.</li>
            <li>Kolom pilihan, misalnya agama, pekerjaan, dan penghasilan, memiliki daftar pilihan di Excel. Daftar lengkapnya ada di sheet Petunjuk.</li>
            <li>Kolom NIK dan nomor HP sudah berformat teks sehingga angka nol di depan dan digit terakhir tidak berubah.</li>
            <li>Jika kontak utama diisi, nomor HP orang itu wajib diisi karena digunakan untuk akun wali murid.</li>
          </ul>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => void unduhTemplate()} disabled={mengunduh}>
              <Download aria-hidden="true" />
              {mengunduh ? "Menyiapkan..." : "Unduh Template"}
            </Button>
            <Button onClick={() => setLangkah(1)}>Template Sudah Terisi</Button>
          </div>
        </div>
      ) : null}

      {langkah === 1 ? (
        <div className="flex flex-col gap-4">
          <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-input px-4 py-4 text-center text-sm hover:border-primary hover:bg-primary-soft/50 has-focus-visible:ring-2 has-focus-visible:ring-ring">
            <FileSpreadsheet aria-hidden="true" className="size-6 text-primary-strong" />
            <span className="font-heading font-bold text-primary-strong">{file ? file.name : "Pilih file .xlsx atau .csv"}</span>
            <span className="text-xs text-muted-foreground">CSV boleh menggunakan pemisah koma atau titik koma. Maksimal 2 MB.</span>
            <input type="file" accept=".xlsx,.csv" className="sr-only" onChange={(event) => pilihFile(event.target.files?.[0])} />
          </label>
          <fieldset className="flex flex-col gap-3">
            <legend className="font-heading font-bold">Nilai bawaan</legend>
            <p className="max-w-prose text-sm text-muted-foreground">
              Digunakan untuk baris yang kolom agama atau tanggal masuknya kosong. Isi di file tidak diubah. Boleh dikosongkan jika file sudah lengkap.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <KolomPilih label="Agama bawaan" value={agama} onChange={(event) => setAgama(event.target.value)}>
                <option value="">Tidak diisi</option>
                {OPSI_AGAMA.map((opsi) => (
                  <option key={opsi.nilai} value={opsi.nilai}>
                    {opsi.label}
                  </option>
                ))}
              </KolomPilih>
              <KolomTeks label="Tanggal masuk bawaan" type="date" max={hariIniJakarta()} value={tanggalMasuk} onChange={(event) => setTanggalMasuk(event.target.value)} />
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => setLangkah(0)}>
              Kembali
            </Button>
            <Button onClick={periksaFile} disabled={!file || periksa.isPending}>
              {periksa.isPending ? "Memeriksa..." : "Periksa File"}
            </Button>
          </div>
        </div>
      ) : null}

      {langkah === 2 && pratinjau && file && !hasil ? (
        <div className="flex flex-col gap-4">
          <TabelPratinjau pratinjau={pratinjau} />
          <KotakPesan nada="proses">
            Hanya baris valid yang diimpor, semuanya sekaligus. Baris bermasalah dilewati dan dapat diunduh setelah impor untuk diperbaiki.
          </KotakPesan>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={ulang} disabled={simpan.isPending}>
              Ganti File
            </Button>
            <Button onClick={impor} disabled={pratinjau.ringkasan.valid === 0 || simpan.isPending}>
              {simpan.isPending ? "Mengimpor..." : `Impor ${pratinjau.ringkasan.valid} Baris Valid`}
            </Button>
          </div>
        </div>
      ) : null}

      {hasil && file ? <HasilImport hasil={hasil} namaFile={file.name} onUlang={ulang} /> : null}

      {galat ? (
        <KotakPesan nada="bahaya" className="mt-4">
          {galat}
        </KotakPesan>
      ) : null}
    </div>
  );
}
