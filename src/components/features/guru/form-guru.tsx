"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch, type DefaultValues } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { FotoProfil } from "@/components/shared/foto-profil";
import { KolomRadio } from "@/components/shared/kolom-radio";
import { KolomArea, KolomPassword, KolomTeks } from "@/components/shared/kolom-teks";
import { ZonaUnggah } from "@/components/shared/zona-unggah";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { pesanError, terapkanErrorValidasi } from "@/lib/api/errors";
import type { BodyGuru } from "@/lib/api/guru";
import { skemaEmail, skemaNama, skemaNomorHp } from "@/lib/auth/skema";
import { OPSI_JENIS_KELAMIN } from "@/lib/constants/label";
import { hariIniJakarta } from "@/lib/tanggal";
import type { Guru } from "@/types/domain";

const teksOpsional = (maks: number) => z.string().trim().max(maks, `Maksimal ${maks} karakter.`);

const skemaGuru = z.object({
  name: skemaNama,
  email: skemaEmail,
  no_hp: skemaNomorHp,
  jenis_kelamin: z.enum(["L", "P"], { error: "Pilih jenis kelamin." }),
  jabatan: z.string().trim().min(1, "Jabatan wajib diisi.").max(100, "Maksimal 100 karakter."),
  nip: teksOpsional(30),
  nuptk: z.string().trim().regex(/^(\d{16})?$/, "NUPTK berisi 16 angka. Boleh dikosongkan."),
  tempat_lahir: teksOpsional(100),
  tanggal_lahir: z.string(),
  alamat: teksOpsional(500),
  pendidikan_terakhir: teksOpsional(100),
  tampil_di_landing: z.boolean(),
  foto: z.array(z.custom<File>((nilai) => nilai instanceof File)).max(1),
  current_password: z.string(),
});

type NilaiGuru = z.infer<typeof skemaGuru>;

/** `emailSendiri` hanya diisi untuk profil Kepala Sekolah: mengganti email akunnya sendiri harus disertai password. */
const gantiEmailSendiri = (emailSendiri: string | null, email: string) =>
  emailSendiri !== null && email.trim().toLowerCase() !== emailSendiri;

const skemaForm = (emailSendiri: string | null) =>
  skemaGuru.refine((nilai) => !gantiEmailSendiri(emailSendiri, nilai.email) || nilai.current_password !== "", {
    path: ["current_password"],
    message: "Masukkan password Anda.",
  });

const FIELD = [
  "name", "email", "no_hp", "jenis_kelamin", "jabatan", "nip", "nuptk", "tempat_lahir", "tanggal_lahir", "alamat",
  "pendidikan_terakhir", "tampil_di_landing", "foto", "current_password",
] as const;

function nilaiAwal(guru: Guru | null): DefaultValues<NilaiGuru> {
  return {
    name: guru?.user.name ?? "",
    email: guru?.user.email ?? "",
    no_hp: guru?.user.no_hp ?? "",
    jenis_kelamin: guru?.jenis_kelamin ?? undefined,
    jabatan: guru?.jabatan ?? "Guru Kelas",
    nip: guru?.nip ?? "",
    nuptk: guru?.nuptk ?? "",
    tempat_lahir: guru?.tempat_lahir ?? "",
    tanggal_lahir: guru?.tanggal_lahir ?? "",
    alamat: guru?.alamat ?? "",
    pendidikan_terakhir: guru?.pendidikan_terakhir ?? "",
    tampil_di_landing: guru?.tampil_di_landing ?? false,
    foto: [],
    current_password: "",
  };
}

// Isian kosong dikirim sebagai "" (backend mengubahnya jadi null); foto hanya dikirim kalau diganti.
function keBody({ foto, current_password, ...nilai }: NilaiGuru): BodyGuru {
  return { ...nilai, foto: foto[0] ?? null, ...(current_password ? { current_password } : {}) };
}

type FormGuruProps = {
  guru: Guru | null;
  kirim: (body: BodyGuru) => Promise<unknown>;
  labelSimpan: string;
};

/** Tambah atau ubah guru. Izin modul guru diatur di halaman Hak Akses Guru (A2.13). */
export function FormGuru({ guru, kirim, labelSimpan }: FormGuruProps) {
  const emailSendiri = guru?.user.role === "super_admin" ? guru.user.email : null;
  const form = useForm<NilaiGuru>({ resolver: zodResolver(skemaForm(emailSendiri)), defaultValues: nilaiAwal(guru) });
  const { errors, isSubmitting } = form.formState;
  const email = useWatch({ control: form.control, name: "email" });

  const simpan = form.handleSubmit(async (nilai) => {
    try {
      // Isiannya tetap menyimpan ketikan sesudah hilang (email dikembalikan), jadi dibuang di sini.
      await kirim(keBody(gantiEmailSendiri(emailSendiri, nilai.email) ? nilai : { ...nilai, current_password: "" }));
      form.reset({ ...nilai, foto: [], current_password: "" });
    } catch (error) {
      if (!terapkanErrorValidasi(error, form.setError, FIELD)) toast.error(pesanError(error));
    }
  });

  return (
    <form method="post" noValidate onSubmit={(event) => void simpan(event)}>
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <KolomTeks label="Nama lengkap" autoComplete="off" error={errors.name?.message} {...form.register("name")} />
          <KolomTeks label="Jabatan" error={errors.jabatan?.message} {...form.register("jabatan")} />
          <KolomTeks
            label="Email Google"
            type="email"
            autoComplete="off"
            deskripsi={
              emailSendiri !== null
                ? "Dipakai untuk masuk. Mengganti email melepas akun Google yang lama."
                : guru
                  ? "Guru masuk dengan akun Google beremail ini, jadi pakai alamat Gmail. Mengganti email melepas akun Google yang lama."
                  : "Guru masuk dengan akun Google beremail ini, jadi pakai alamat Gmail."
            }
            error={errors.email?.message}
            {...form.register("email")}
          />
          <KolomTeks label="Nomor HP" type="tel" inputMode="numeric" placeholder="08xxxxxxxxxx" error={errors.no_hp?.message} {...form.register("no_hp")} />
          {gantiEmailSendiri(emailSendiri, email) ? (
            <KolomPassword
              label="Password Anda"
              autoComplete="current-password"
              deskripsi="Diperlukan untuk mengganti email. Setelah disimpan, Anda keluar dari semua perangkat dan masuk lagi dengan email baru."
              error={errors.current_password?.message}
              {...form.register("current_password")}
            />
          ) : null}
        </div>
        <Controller
          control={form.control}
          name="jenis_kelamin"
          render={({ field }) => (
            <KolomRadio label="Jenis kelamin" opsi={OPSI_JENIS_KELAMIN} nilai={field.value} onUbah={field.onChange} error={errors.jenis_kelamin?.message} />
          )}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <KolomTeks label="NIP (opsional)" error={errors.nip?.message} {...form.register("nip")} />
          <KolomTeks label="NUPTK (opsional)" inputMode="numeric" maxLength={16} error={errors.nuptk?.message} {...form.register("nuptk")} />
          <KolomTeks label="Tempat lahir (opsional)" error={errors.tempat_lahir?.message} {...form.register("tempat_lahir")} />
          <KolomTeks label="Tanggal lahir (opsional)" type="date" max={hariIniJakarta()} error={errors.tanggal_lahir?.message} {...form.register("tanggal_lahir")} />
          <KolomTeks label="Pendidikan terakhir (opsional)" placeholder="S1 PG-PAUD" error={errors.pendidikan_terakhir?.message} {...form.register("pendidikan_terakhir")} />
        </div>
        <KolomArea label="Alamat (opsional)" rows={2} error={errors.alamat?.message} {...form.register("alamat")} />
        <Controller
          control={form.control}
          name="foto"
          render={({ field }) => (
            <div className="flex items-start gap-4">
              {guru && field.value.length === 0 ? <FotoProfil nama={guru.user.name} url={guru.foto_url} ukuran={80} className="mt-7 size-20 text-xl" /> : null}
              <div className="flex-1">
                <ZonaUnggah
                  label={guru?.foto_url ? "Ganti foto" : "Foto (opsional)"}
                  deskripsi="Tampil di halaman depan website kalau pilihan di bawah dinyalakan."
                  nilai={field.value}
                  onUbah={field.onChange}
                  error={errors.foto?.message}
                />
              </div>
            </div>
          )}
        />
        <Controller
          control={form.control}
          name="tampil_di_landing"
          render={({ field }) => (
            <Field orientation="horizontal" className="items-start justify-between gap-4 rounded-lg border border-border p-3">
              <div>
                <FieldLabel htmlFor="guru-tampil-di-landing">Tampilkan di halaman depan</FieldLabel>
                <FieldDescription>Nama, jabatan, dan foto tampil di bagian guru.</FieldDescription>
              </div>
              <Switch id="guru-tampil-di-landing" checked={field.value} onCheckedChange={field.onChange} />
            </Field>
          )}
        />
        <Button type="submit" size="lg" disabled={isSubmitting} className="self-start">
          {isSubmitting ? "Menyimpan..." : labelSimpan}
        </Button>
      </FieldGroup>
    </form>
  );
}
