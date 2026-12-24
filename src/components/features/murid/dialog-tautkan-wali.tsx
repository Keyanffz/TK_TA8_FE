"use client";

import { useState } from "react";
import { toast } from "sonner";

import { KolomCari } from "@/components/shared/kolom-cari";
import { KotakPesan } from "@/components/shared/kotak-pesan";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { pesanError } from "@/lib/api/errors";
import { useTautkanWali } from "@/lib/api/murid";
import { useDaftarWaliMurid } from "@/lib/api/wali-murid";
import { HUBUNGAN, LABEL_HUBUNGAN } from "@/lib/constants/label";
import type { Hubungan, MuridDetail } from "@/types/domain";

// Dipisah supaya daftar wali baru diambil saat dialog dibuka dan pilihan kosong lagi setiap dibuka.
function FormTautkanWali({ murid, onSelesai }: { murid: MuridDetail; onSelesai: () => void }) {
  const [cari, setCari] = useState("");
  const [waliId, setWaliId] = useState<number | null>(null);
  const [hubungan, setHubungan] = useState<Hubungan | null>(null);
  const daftar = useDaftarWaliMurid({ search: cari, halaman: 1 });
  const tautkan = useTautkanWali(murid.id);
  const sudahTertaut = new Set(murid.wali.map((wali) => wali.id));

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        if (waliId === null || hubungan === null) return;
        tautkan.mutate(
          { wali_murid_id: waliId, hubungan },
          {
            onSuccess: (hasil) => {
              toast.success(hasil.message);
              onSelesai();
            },
          },
        );
      }}
    >
      <KolomCari nilai={cari} onUbah={setCari} label="Cari akun wali" placeholder="Cari nama, NIS, atau nomor HP" />
      <div className="max-h-56 overflow-y-auto rounded-lg border border-border">
        {daftar.isPending ? (
          <Skeleton aria-label="Memuat daftar wali" className="m-2 h-20" />
        ) : daftar.isLoadingError ? (
          <p className="p-3 text-destructive">{pesanError(daftar.error)}</p>
        ) : daftar.data.data.length === 0 ? (
          <p className="p-3 text-muted-foreground">{cari ? "Tidak ada akun wali yang cocok." : "Belum ada akun wali."}</p>
        ) : (
          <ul className="divide-y divide-border">
            {daftar.data.data.map((wali) => {
              const tertaut = sudahTertaut.has(wali.id);
              return (
                <li key={wali.id}>
                  <label className="flex min-h-14 cursor-pointer items-center gap-3 px-3 py-2 has-disabled:cursor-not-allowed has-disabled:opacity-60">
                    <input
                      type="radio"
                      name="pilih-wali"
                      className="size-5 shrink-0 accent-primary"
                      disabled={tertaut}
                      checked={waliId === wali.id}
                      onChange={() => setWaliId(wali.id)}
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-bold">{wali.user.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {tertaut
                          ? `Sudah tertaut ke ${murid.nama_panggilan}`
                          : [wali.user.username, `${wali.jumlah_anak} anak`, wali.user.no_hp, wali.user.status === "nonaktif" ? "akun nonaktif" : null]
                              .filter(Boolean)
                              .join(" · ")}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <label className="flex flex-col gap-1.5 font-bold">
        Hubungan dengan {murid.nama_panggilan}
        <select
          value={hubungan ?? ""}
          onChange={(event) => setHubungan(HUBUNGAN.find((nilai) => nilai === event.target.value) ?? null)}
          className="h-11 rounded-md border border-input bg-card px-2 font-normal md:h-10 pointer-coarse:min-h-11"
        >
          <option value="" disabled>
            Pilih hubungan
          </option>
          {HUBUNGAN.map((nilai) => (
            <option key={nilai} value={nilai}>
              {LABEL_HUBUNGAN[nilai]}
            </option>
          ))}
        </select>
      </label>
      {tautkan.isError ? <KotakPesan nada="bahaya">{pesanError(tautkan.error)}</KotakPesan> : null}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onSelesai}>
          Batal
        </Button>
        <Button type="submit" disabled={waliId === null || hubungan === null || tautkan.isPending}>
          {tautkan.isPending ? "Menautkan..." : "Tautkan Wali"}
        </Button>
      </DialogFooter>
    </form>
  );
}

/** Menautkan akun wali yang sudah ada, misalnya ayah setelah ibu (`POST /murid/{id}/wali`). */
export function DialogTautkanWali({ murid }: { murid: MuridDetail }) {
  const [terbuka, setTerbuka] = useState(false);

  return (
    <Dialog open={terbuka} onOpenChange={setTerbuka}>
      <DialogTrigger asChild>
        <Button variant="outline">Tautkan Wali</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Tautkan wali ke {murid.nama_panggilan}</DialogTitle>
          <DialogDescription>
            Pilih akun wali yang sudah ada, misalnya ayah atau ibu yang belum tertaut.
            {murid.wali.length === 0 ? " Wali ini menjadi kontak utama." : ""}
          </DialogDescription>
        </DialogHeader>
        <FormTautkanWali murid={murid} onSelesai={() => setTerbuka(false)} />
      </DialogContent>
    </Dialog>
  );
}
