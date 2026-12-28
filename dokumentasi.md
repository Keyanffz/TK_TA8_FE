# Dokumentasi Frontend TK Tarbiyatul Athfal 8

Website publik dan dashboard sistem informasi TK Tarbiyatul Athfal 8 (TK Muslimat NU Kota Semarang). Acuan desain dan kontrak API: `PROMPT_FE_TK.md`. Backend Laravel ada di repo terpisah (`../TK_TA8_BE`), dengan dokumentasi di `../TK_TA8_BE/dokumentasi.md`.

## Status

| Fase | Status |
|---|---|
| 0. Analisis | Selesai, rencana disetujui (Arah desain A "Buku Cerita") |
| 1. Fondasi | Selesai |
| 2. Publik & auth | Selesai, disetujui (revisi login terpisah, warna, font, gerak sudah di-merge dan dipakai) |
| Penyesuaian login wali NIS (sebelum Fase 4) | Selesai |
| 3. Shell dashboard | Selesai (review Fase 3 tanpa revisi) |
| 4. Master data | Selesai, disetujui (perbaikan setelah review: lihat "Review Fase 4–5") |
| 5. Keuangan | Selesai, disetujui (perbaikan setelah review: lihat "Review Fase 4–5") |
| 6. Akademik & komunikasi | Selesai, disetujui (lihat "Review Fase 6–7") |
| 7. PPDB, CMS, pengaturan | Selesai, disetujui (lihat "Review Fase 6–7") |
| 8. Integrasi & polish | Selesai, disetujui (lihat "Review Fase 8") |
| Login terpisah (endpoint auth baru backend) | Selesai, disetujui (lihat "Keputusan login terpisah") |
| Area `/mudarris` untuk guru dan Kepala Sekolah | Selesai, disetujui (lihat "Keputusan area /mudarris") |
| Login Google staff, guru tanpa pendaftaran mandiri (branch `fe/login-google-staff`) | Selesai, disetujui (lihat "Keputusan login Google staff") |
| `/mudarris/login` satu form (branch `fe/login-staff-satu-form`) | Selesai, disetujui (lihat "Keputusan login Google staff") |
| Absensi guru dan Kepala Sekolah (branch `fe/absensi`) | Selesai, disetujui, di-merge (PR #6) |
| Absensi harian, Catat Absen Masuk, riwayat terbaru (branch `fe/absensi-harian`) | Selesai, diuji di browser, di-merge (PR #7) |
| Izin dan sakit, pulang lebih awal, notifikasi absensi, rekap 1–3 bulan (branch `fe/absensi-lanjutan`) | Selesai, diuji di browser, di-merge (PR #11; backend PR #11) |
| Perapian sesuai Bagian C untuk revisi hari ini (branch `fe/rapikan-slop`) | Selesai, di-merge (PR #12) |
| Flowchart A6 absensi (branch `fe/flowchart-a6`) | Selesai, di-merge (PR #13) |
| Catat Absen Pulang untuk guru yang lupa absen pulang (branch `fe/absensi-pulang`) | Selesai, diuji di browser, di-merge (PR #8; backend PR #10) |
| Hak akses guru, status murid, alumni, import murid (branch `fe/hak-akses-status-murid`) | Selesai, di-merge (PR #17; lihat "Keputusan hak akses guru dan status murid") |
| Tampilan error (sambungan, server sekolah, halaman) dan halaman 404 yang disamakan (branch `ccr-b869340b-k7sh7n`) | Selesai, diuji di browser, di-merge (PR #20; lihat "Keputusan tampilan error") |
| Foto absen masuk dan pulang hanya dari kamera dengan tampilan error kamera, galeri untuk izin, sakit, dan pulang lebih awal (branch `claude/modest-clarke-625zwd`) | Selesai, diuji di browser dengan backend tiruan, di-merge ke `main` tanpa PR atas permintaan pemilik repo (lihat "Keputusan absensi" nomor 14–16); diuji ulang dengan backend asli di branch `fe/lampiran-pengumuman` |
| README, `package-lock.json`, dan perapian dokumentasi (branch `claude/modest-clarke-625zwd`) | Selesai, di-merge ke `main` tanpa PR atas permintaan pemilik repo |
| Lampiran pengumuman (kontrak di branch `claude/modest-clarke-625zwd`, kode di `fe/lampiran-pengumuman`; backend `be/lampiran-pengumuman`) | Selesai, diuji di browser bersama backend asli, di-merge (PR #21; backend PR #17; lihat "Keputusan lampiran pengumuman") |
| Pesan unggahan yang ditolak PHP dari backend PR #19 (branch `ccr-321f1c6b-kacabx`) | Selesai; kode FE tidak berubah, hanya kutipan pesan di dokumen; di-merge (PR #22) |
| Revisi sekolah R1: penolakan saat menyimpan murid terlihat di formulir (branch `fe/perbaikan-tambah-murid`; backend `be/perbaikan-tambah-murid`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`; belum diuji di browser |
| Revisi sekolah R2: PPDB tanpa unggah berkas, halaman rapor wali murid dihapus, contoh "uang pendidikan" (branch `fe/revisi-kecil`; backend `be/revisi-kecil`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`; belum diuji di browser |
| Revisi sekolah R3: pembayaran tunai dengan cicilan, wali kelas ikut mencatat, pembatalan pembayaran (branch `fe/pembayaran-tunai-cicilan`, di atas `fe/revisi-kecil`; backend `be/pembayaran-tunai-cicilan`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`, uji curl lewat proxy `next start`; belum diuji di browser |
| Revisi sekolah R4: ekspor rekap absensi Excel dan PDF, lampiran koreksi, akses absen susulan (branch `fe/absensi-ekspor-susulan`, di atas `fe/pembayaran-tunai-cicilan`; backend `be/absensi-ekspor-susulan`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`, uji curl lewat proxy `next start`; belum diuji di browser |
| Revisi sekolah R5: absensi murid di detail kelas (branch `fe/absensi-murid`, di atas `fe/absensi-ekspor-susulan`; backend `be/absensi-murid`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`, uji curl lewat proxy `next start`; belum diuji di browser |
| Revisi sekolah R6: unduh rapor satu kelas (branch `fe/ekspor-rapor-kelas`, di atas `fe/absensi-murid`; backend `be/ekspor-rapor-kelas`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`, uji curl lewat proxy `next start`; belum diuji di browser. Template kertas rapor menunggu contoh dari sekolah |
| Revisi sekolah R7: image Docker (branch `fe/docker`, di atas `fe/ekspor-rapor-kelas`; compose di backend `be/docker`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`, build image dan `docker compose up` diuji di laptop. Pindah ke VPS belum |
| Keputusan pemilik repo atas pertanyaan R3–R6: ikon notifikasi pembayaran dibatalkan, tab Hari Sekolah di detail kelas (branch `fe/keputusan-revisi`, di atas `fe/docker`; backend `be/keputusan-revisi`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`; belum diuji di browser dan belum lewat proxy `next start` |
| Jam absensi per hari di Pengaturan Absensi, jam hari ini di halaman Absensi, jam masuk/pulang di ekspor rekap (branch `fe/jam-absensi`; backend `be/jam-absensi`) | Selesai, di-merge (PR #33; backend #29); lint, typecheck, build, `check:slop`, uji di Chromium 390 px dengan backend asli; belum diuji di HP sungguhan |
| Audit dan perbaikan AI-slop (branch `fe/anti-slop`; backend `be/anti-slop`) | Selesai, di-merge (PR #34; backend #30); lint, typecheck, build, `check:slop`; keadaan kosong beranda Kepala Sekolah dan label Tambah Tanggal dicek di Chromium 390 px |
| Jam absensi per rentang tanggal di Pengaturan Absensi (branch `fe/jam-tanggal`; backend `be/jam-tanggal`) | Selesai, di-merge (PR #37; backend #31); lint, typecheck, build, `check:slop`, uji di Chromium 390 px |
| Pesan error backend di kolom tab pengaturan (branch `fe/pesan-error-pengaturan`) | Selesai, di-merge (PR #35); lint, typecheck, build, `check:slop`, uji di Chromium dengan balasan 422 tiruan |
| Usulan tampilan: ringkasan sekolah di beranda Kepala Sekolah, hero dan Visi/Misi landing, detail rekap bulanan di HP (branch `fe/usulan-tampilan`) | Selesai, di-merge (PR #36); lint, typecheck, build, `check:slop`, uji di Chromium 390 px dan 1280 px |
| Perbaikan dari uji browser 14 November: pilihan select yang opsinya dimuat belakangan, teks tagihan wali kelas, tampilan 404 data (branch `fe/perbaikan-uji-browser`; backend `be/perbaikan-uji-browser`) | Selesai, di-merge (PR #38; backend #32); lint, typecheck, build, `check:slop`, diuji di browser dengan backend asli (lihat "Keputusan perbaikan uji browser") |
| Temuan kecil uji browser dan keputusan onboarding wali (branch `fe/temuan-kecil-uji`; backend `be/temuan-kecil-uji`) | Selesai, di-merge (PR #39; backend #33); lint, typecheck, build, `check:slop`, diuji di browser dengan backend asli (lihat "Keputusan temuan kecil uji browser") |
| Pratinjau dan foto kamera absensi dicerminkan (branch `fe/update-kamera`) | Selesai, di-merge (PR #40); lint, typecheck, build, `check:slop`, absen masuk diuji di Chrome dengan kamera tiruan dan backend asli; belum diuji di HP sungguhan |
| NIS murid diisi Kepala Sekolah: halaman Murid Menunggu NIS (tabel dan Excel), isi/ubah NIS di detail murid, NIS kosong tampil "-" (branch `fe/nis-manual`; backend `be/nis-manual`) | Selesai, di-merge (PR #41; backend #34); lint, typecheck, build, `check:slop`, dicek di browser bawaan app dengan backend dan database uji (lihat Changelog) |
| Formulir data murid sesuai formulir resmi sekolah (branch `fe/formulir-murid`; backend `be/formulir-murid`) | Selesai, menunggu review. Lint, typecheck, build, `check:slop` bersih; belum dicek di browser (dicek pemilik repo) |
| Perbaikan dua temuan sedang review tampilan 17 November (branch `fe/perbaikan-review-tampilan`) | Selesai, menunggu review. Kepala detail murid di layar 1280px tidak lagi menimpa nama (kolom nama diberi `basis-64`); kartu daftar murid di mobile menaruh badge di baris sendiri supaya nama dan NIS tidak terpotong. Lint, typecheck, `check:slop` bersih; dicek di Chrome headless 390px dan 1280px. 12 temuan kecil lain belum dikerjakan (lihat `~/review-tk/2026-11-17/RINGKASAN.md`) |
| Revisi tampilan formulir pendaftaran murid baru: nama panggilan satu kata, NIK hanya angka, keadaan ayah dan ibu di langkah Orang Tua (status yatim/piatu tidak ditanyakan lagi), latar halaman daftar (branch `fe/revisi-formulir-ppdb`) | Selesai, menunggu review. Lint, typecheck, build, `check:slop` bersih; belum dicek di browser. Kewarganegaraan sebagai teks bebas belum dikerjakan, menunggu perubahan backend (lihat "Keputusan revisi formulir pendaftaran") |
| Revisi dari review landing dan PPDB 24 November: efek hover kartu baru, galeri landing berjalan, tautan Semua pengumuman di bawah, isian angka dan contoh isian di formulir, penegasan kontak utama dan berkas (branch `fe/revisi-review-landing-ppdb`) | Selesai, menunggu review. Lint, typecheck, build, `check:slop` bersih; belum dicek di browser (dicek pemilik repo) |
| Import murid menerima Excel rekapan guru: agama dan tanggal masuk bawaan di langkah Unggah File, teks langkah Unduh Template (branch `fe/import-excel-guru`; backend `be/import-excel-guru`) | Selesai, menunggu review; lint, typecheck, build, `check:slop`; uji browser halaman import dengan backend lokal dan file gaya guru buatan |
| Audit FE 2026-12-24, Fase 1: dependensi (T2, R5) | Selesai; lint, typecheck, build, `check:slop`, build image Docker, uji gambar galeri dan login di container; di-deploy 2026-12-24 |
| Audit FE 2026-12-24, Fase 2: isian yang hilang (T1, T3, S6, S8) | Selesai; lint, typecheck, build, `check:slop`, uji browser; di-deploy 2026-12-24 |
| Audit FE 2026-12-24, Fase 3: keamanan (T4, T5, R2, S5, R7, S3, S4) | Selesai; lint, typecheck, build, `check:slop`, uji lokal; di-deploy 2026-12-24; HSTS masih perlu dipasang di Nginx |
| Audit FE 2026-12-24, Fase 4: sesi habis dan wali kedua (T7, T6) | Selesai; lint, typecheck, build, `check:slop`, uji browser; di-deploy 2026-12-24 |
| Audit FE 2026-12-24, Fase 5: tampilan dan aksesibilitas (S9, S10, R1, R8-R11, A7, A8) | Selesai; lint, typecheck, build, `check:slop`, ukur di browser 375 px dan cek 1280 px; di-deploy 2026-12-24 |
| Audit FE 2026-12-24, Fase 6: kerapian (S7, R3, R4, R6) | Selesai; tes unit, lint, typecheck, build, `check:slop`; CI GitHub Actions baru; di-deploy 2026-12-24 |
| Sisa temuan audit Desember: teks kode kartu akun, password awal setelah reset, laporan gagal import .xlsx (branch `fe/temuan-sisa-desember`; backend `be/temuan-sisa-desember`) | Selesai, menunggu review; lint, typecheck, test, build, `check:slop`, uji browser lokal |
| Tombol unduh aplikasi Android di beranda ketiga role (branch `fe/unduh-aplikasi`; app di repo `TK_TA8_Mobile`) | Selesai, menunggu review; lint, typecheck, test, build, `check:slop`, uji curl lewat `next start`; belum dicek di browser (dicek pemilik repo) |
| Tampilan semua role: pita unduh yang mengecil jadi ikon, perbaikan tampilan HP, tautan kembali, dan teks per role (branch `fe/unduh-semua-role`) | Selesai, menunggu review; lint, typecheck, test, build, `check:slop`, uji browser lokal di 360 dan 1280 px. Baru boleh di-deploy sesudah app 1.1.0 terbit |
| Judul kolom tabel lebih jelas dan bahasa lebih formal di semua teks UI (branch `fe/bahasa-formal`) | Selesai, menunggu review; lint, typecheck, test, build, `check:slop`, uji browser lokal di 320, 360, 768, dan 1280 px |

Mode mock tidak dipakai: `api.json` final dari backend sudah tersedia sejak Fase 1, jadi semua request memakai backend asli dan tipe hasil generate. Tidak ada endpoint mock.

## Stack terpasang

| Paket | Versi | Catatan |
|---|---|---|
| Node.js | 24 LTS (`.nvmrc`) | `engines.node >= 24` |
| next | 16.5.3 | App Router, Turbopack; route guard memakai `src/proxy.ts` (pengganti `middleware.ts` sejak Next 16) |
| react, react-dom | 19.3.0 | |
| typescript | 5.9.3 | Bukan 7.x: typescript-eslint 8.70 butuh TS `<6.1`, openapi-typescript 7.13 punya peer `^5.x` |
| tailwindcss, @tailwindcss/postcss | 4.3.3 | |
| shadcn (CLI + `shadcn/tailwind.css`) | 4.24.1 | devDependencies, hanya dipakai saat build; style `radix-nova`, komponen di `src/components/ui` |
| radix-ui | 1.6.7 | primitive untuk komponen shadcn |
| cn | 0.4.0 | pengganti clsx + tailwind-merge yang dipakai shadcn 4 |
| tw-animate-css | 1.4.0 | animasi buka dan tutup komponen shadcn (dialog, sheet, popover), diimpor di `globals.css` |
| @tanstack/react-query | 5.104.0 | |
| @tanstack/react-table | 8.21.3 | Bukan 9.x: pola DataTable shadcn masih memakai API v8 |
| react-hook-form, zod, @hookform/resolvers | 7.89.0, 4.6.7, 5.9.1 | |
| recharts | 3.10.1 | |
| nuqs | 2.10.1 | |
| openapi-typescript, openapi-fetch | 7.13.0, 0.17.0 | |
| @tiptap/react, @tiptap/starter-kit, @tiptap/pm | 3.31.3 | |
| date-fns | 4.4.0 | |
| sonner | 2.0.8 | |
| browser-image-compression | 2.0.2 | |
| lucide-react | 1.48.0 | |
| leaflet, @types/leaflet | 1.9.4, 1.9.22 | Peta lokasi sekolah di pengaturan absensi; tile dari `tile.openstreetmap.org` |
| eslint, eslint-config-next | 9.39.5, 16.5.3 | |
| server-only | 0.0.1 | penanda modul yang hanya boleh diimpor di server |

## Instalasi dan menjalankan

Prasyarat: Node.js 24, backend berjalan (default `http://localhost:8000`). `npm run build` tetap berhasil kalau backend mati (lihat Keputusan Fase 8).

```bash
nvm use            # membaca .nvmrc
npm install
cp .env.example .env.local
npm run gen:api    # generate src/types/api.d.ts dari api.json backend
npm run dev        # http://localhost:3000
```

CI (`.github/workflows/ci.yml`) menjalankan lint, typecheck, test, `check:slop`, dan build pada setiap pull request dan push ke `main`.

Untuk instalasi bersih dengan versi persis dari `package-lock.json` (misalnya di server deploy atau CI), pakai `npm ci`.

Setelah mengubah dependensi, rapikan `package-lock.json` dengan npm yang dipakai image Docker. npm lokal 11.6 membuang entri `@emnapi/*` yang diwajibkan npm 11.21 di `node:24-bookworm-slim`, sehingga `npm ci` saat build image gagal.

```bash
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:24-bookworm-slim npm install --package-lock-only --ignore-scripts
```

Perintah lain:

| Perintah | Isi |
|---|---|
| `npm run build` / `npm start` | build dan jalankan mode produksi |
| `npm run lint` | `eslint .` (Next 16 tidak punya `next lint` lagi) |
| `npm run typecheck` | `next typegen && tsc --noEmit`; `next typegen` membuat tipe route (`LayoutProps`, `RouteContext`) tanpa build |
| `npm test` | `node --test` untuk `src/**/*.test.ts`, tanpa dependensi tambahan |
| `npm run gen:api` | `node --env-file-if-exists=.env.local scripts/gen-api.mjs`, membaca `API_SPEC_PATH` |
| `npm run check:slop` | `scripts/check-slop.sh`, pemeriksaan Bagian C6 |

`src/types/api.d.ts` hasil generate di-commit dan tidak diedit manual. Jalankan ulang `npm run gen:api` setiap `api.json` backend berubah.

Mode dev hanya menerima sambungan HMR dari `localhost` dan domain di `allowedDevOrigins` (`next.config.ts`). Domain lain, misalnya `tkta8-fe.test` lewat reverse proxy Nginx lokal, harus didaftarkan di situ; kalau tidak, halaman tampil tetapi tidak interaktif.

## Variabel `.env`

| Variabel | Dipakai di | Keterangan |
|---|---|---|
| `BE_API_URL` | server (route handler, Server Component, `next.config.ts`) | Base URL API termasuk `/api/v1`. Harus alamat yang juga bisa dibuka browser, karena signed URL file private dibentuk backend dari host request yang diterimanya. Origin-nya juga dipakai untuk `images.remotePatterns` (`/storage/**`). |
| `API_SPEC_PATH` | `npm run gen:api` | Path atau URL `api.json`. Lokal: `../TK_TA8_BE/storage/api-docs/api.json`. |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | browser (tombol Google di `/mudarris/login`) | Client ID OAuth jenis Web application, sama dengan `GOOGLE_CLIENT_ID` backend. Dibaca saat build, jadi build ulang setelah mengubahnya. Kosong → tombol Google diganti pesan, login password Kepala Sekolah tetap bisa dipakai. |

## Arsitektur

### Autentikasi (BFF)

- Browser tidak pernah memegang token. `POST /api/auth/staff/google` (ID token Google `credential`, ke backend `/auth/staff/google`), `POST /api/auth/staff/login` (email + password Kepala Sekolah, ke `/auth/staff/login`), dan `POST /api/auth/wali/login` (NIS anak, ke `/auth/wali/login`) meneruskan body ke backend (ditambah `perangkat: "web"`), lalu menyimpan token di cookie `tk_token` (httpOnly, `secure` di produksi, sameSite lax, 30 hari) dan `tk_role` (bukan httpOnly, hanya nama role). Cookie hanya dipasang kalau `user.role` milik endpoint itu (`super_admin`/`guru` untuk Google, `super_admin` untuk login password staff, `wali_murid` untuk wali). Respons ke browser berisi `user` tanpa token; header `Retry-After` dari 429 ikut diteruskan.
- Tujuan setelah masuk (`tujuanSetelahMasuk()`): `wajib_ganti_password` → `/dashboard/ganti-password`; wali dengan `profil_lengkap = false` → `/dashboard/onboarding`; selain itu `?next=` atau beranda role (`/dashboard` untuk wali, `/mudarris` untuk guru dan Kepala Sekolah).
- Form berisi password (yang memakai `KolomPassword`) ditulis dengan `method="post"`. Dengan JavaScript, `handleSubmit` menahan submit bawaan. Kalau form terkirim sebelum hydration (bundle belum termuat), browser memakai submit bawaan, dan tanpa `method` isian ikut masuk ke URL. `proxy.ts` membalas POST itu dengan 303 ke alamat yang sama, jadi halaman dimuat ulang lewat GET (lihat Route guard).
- `POST /api/auth/logout` memanggil `/auth/logout` backend lalu menghapus `tk_token`, `tk_role`, `tk_anak`. Cookie tetap dihapus walau backend tidak bisa dihubungi. Browser lalu dimuat ulang penuh ke halaman login sesuai role (`ruteLogin()`).
- `GET /api/auth/sesi-habis?next=` menghapus cookie lalu redirect ke halaman login sesuai `tk_role` (`/mudarris/login` untuk guru dan Kepala Sekolah, selain itu `/login`) dengan `?next=`. Dipakai layout dashboard saat `/auth/me` menolak token, karena Server Component tidak bisa menghapus cookie. Header `Location`-nya relatif, karena di balik reverse proxy origin request di route handler adalah alamat server Next.js (`localhost:3000`), bukan domain yang dibuka browser.
- `/api/proxy/[...path]` meneruskan method, query, header `Content-Type`/`Content-Length`, dan body (stream, termasuk multipart dan PUT multipart) ke `{BE_API_URL}/...` dengan `Authorization: Bearer` dari cookie. Respons diteruskan sebagai stream beserta `Content-Type`, `Content-Disposition`, `Cache-Control`, `Retry-After`, dan header rate limit. Backend membalas 401 → cookie sesi dihapus.
- Request yang mengubah data (selain GET/HEAD) ke `/api/proxy` dan `/api/auth/*` ditolak 403 kalau header `Origin` bukan host FE sendiri.
- Segmen path `.` dan `..` di proxy ditolak supaya tidak bisa keluar dari prefix `/api/v1`.
- Backend tidak bisa dihubungi → 502 dengan bentuk error A7 (`code: SERVER_ERROR`), penyebabnya dicatat di log server.

### Penerusan IP klien

Rate limit backend dihitung per IP klien. Semua route handler yang memanggil backend (`/api/proxy`, `/api/auth/*`) meneruskan rantai `X-Forwarded-For` dari request masuk apa adanya (`headerKeBackend()` di `src/lib/api/be.ts`). Next.js mengisi header ini dengan IP socket hanya kalau request masuk belum membawanya.

`X-Forwarded-Host` dan `X-Forwarded-Proto` sengaja tidak diteruskan: backend membentuk signed URL `GET /media/{token}` dari host request, dan URL itu harus tetap menunjuk host backend.

Request dari Server Component ke endpoint publik (landing, ISR) tidak membawa `X-Forwarded-For` karena hasilnya di-cache dan dipakai bersama; backend menghitungnya sebagai IP server FE.

### Route guard

- `src/proxy.ts` (matcher `/dashboard/:path*`, `/mudarris/:path*`, `/login`): wali murid di `/dashboard/*`, guru dan Kepala Sekolah di `/mudarris/*`. Tanpa cookie `tk_token`: `/dashboard/*` → `/login?next=...`, `/mudarris/*` → `/mudarris/login?next=...`; halaman akun (`/mudarris/login`, `/lupa-password`, `/reset-password`) tetap terbuka. Sudah punya cookie buka `/login` atau `/mudarris/login` → beranda sesuai `tk_role`. `tk_role` staff membuka `/dashboard/x` → `/mudarris/x` (tautan notifikasi yang tersimpan sebelum area dipisah, bookmark); `tk_role` wali membuka `/mudarris/*` → `/dashboard?akses=ditolak`. Kedua halaman login `force-dynamic` supaya tidak diambil dari cache browser tanpa melewati proxy. POST ke path yang dicocokkan dibalas 303 ke alamat yang sama sebelum cookie diperiksa. Halaman tidak menerima POST (data dikirim lewat `/api`, dan aplikasi tidak punya Server Action), sedangkan redirect 307 berikutnya akan mengulang POST, misalnya ke `/api/auth/sesi-habis` yang hanya menerima GET. `/api` sengaja tidak dicocokkan karena proxy Next.js membatasi body 10 MB (`proxyClientMaxBodySize`), sedangkan unggahan kegiatan bisa lebih besar.
- `src/app/dashboard/layout.tsx` (wali) dan `src/app/mudarris/layout.tsx` (guru, Kepala Sekolah) memanggil `ambilSesi()` (`GET /auth/me`, di-cache per request) dan memeriksa role sebenarnya: staff di `/dashboard` → `/mudarris`, wali di `/mudarris` → `/dashboard?akses=ditolak`. Token ditolak (401 atau `ACCOUNT_*`) → `/api/auth/sesi-habis`. Di dalam `/mudarris`, halaman khusus Kepala Sekolah atau yang butuh izin modul (A2.13) memakai `wajibAkses()` dengan syaratnya, misalnya `sesi.isSuperAdmin` atau `punyaIzin(sesi, "keuangan")` (→ `/mudarris?akses=ditolak`). Urutan wajib wali: `wajib_ganti_password` → semua path selain `/dashboard/ganti-password` diarahkan ke sana; lalu `profil_lengkap = false` → `/dashboard/onboarding`. Kedua halaman itu tampil tanpa menu (`KerangkaTanpaMenu`).
- Layout tidak dirender ulang saat navigasi di browser, jadi `Providers` juga menangani `PASSWORD_WAJIB_DIGANTI` dari query/mutation mana pun dengan mengarahkan ke `/dashboard/ganti-password`.
- Halaman `/dashboard` dan `/mudarris` ada di route group `(halaman)` bersama `loading.tsx`; `[...lainnya]`, `layout.tsx`, `not-found.tsx`, dan `error.tsx` ada di luarnya. Alamat yang tidak dikenal (termasuk `/mudarris/daftar` dan `/mudarris/menunggu-persetujuan` yang sudah dihapus) membalas 404 sungguhan di dalam kerangka untuk pengguna yang sudah masuk, karena respons di bawah loading boundary sudah di-stream sebagai 200 sebelum `notFound()` dipanggil. Tanpa sesi, proxy tetap mengarahkan ke halaman login.
- Otorisasi sebenarnya tetap di backend.

### Data fetching

- Browser: `api` (`src/lib/api/client.ts`), openapi-fetch dengan `paths` dari `api.d.ts` dan `baseUrl: "/api/proxy"`. `ambilData()` mengubah hasilnya menjadi data atau melempar `ApiError`.
- Server Component: `apiServer({ token, revalidate, tags })` (`src/lib/api/server.ts`). Opsi cache Next.js dipasang lewat `fetch` kustom, karena openapi-fetch membungkus request dalam objek `Request` dan opsi `next` di dalamnya tidak terbaca fetch Next.js.
- React Query: `staleTime` 60 detik (jauh di bawah masa berlaku signed URL 30 menit), tidak mencoba ulang error 4xx. Error 401 di query atau mutation mana pun mengosongkan cache lalu mengarahkan ke halaman login sesuai role sesi (dibaca dari `['me']` sebelum cache dikosongkan) dengan `?next=`.
- Sesi di React Query dengan key `['me']`, diisi dari server lewat `HydrationBoundary` di layout dashboard. `useSession()` → `{ user, role, isSuperAdmin, isGuru, isWali, izin, beranda }`; `izin` adalah izin per modul dari `/auth/me` dan diperiksa lewat `punyaIzin(sesi, modul, level)` (`src/lib/auth/role.ts`); `beranda` (`/dashboard` atau `/mudarris`) dipakai komponen kerangka (sidebar, topbar, menu) untuk membentuk tautan.
- Error terpusat di `src/lib/api/errors.ts`: `ApiError { status, code, message, errors }`, `pesanError()` untuk toast, `terapkanErrorValidasi()` memasang `errors` VALIDATION_ERROR ke field react-hook-form.

## Keputusan Fase 2

- Teks UI memakai sapaan "Anda", sama dengan pesan dari backend (disetujui saat review; B3 dan aturan kerja di `PROMPT_FE_TK.md` sudah disesuaikan).
- Data publik diambil di Server Component lewat `src/lib/api/publik.ts` dengan `revalidate` 300 detik dan tag per jenis data. `ambilProfilSekolah()` dibungkus `cache()` React karena dipanggil layout dan halaman.
- `GET /public/profil` dibaca dari tipe hasil generate lalu diubah ke objek `ProfilSekolah` (`src/lib/api/pengaturan.ts`). String kosong dianggap belum diisi, jadi NPSN, peta, dan sambutan yang kosong di data demo tidak memunculkan elemen kosong.
- Identitas "TK Muslimat NU Kota Semarang" tidak ada di kunci pengaturan A4, jadi disimpan sebagai konstanta `NAUNGAN_SEKOLAH` dan ditampilkan di footer, bagian profil, dan panel halaman auth.
- Hero tanpa gambar CMS menampilkan logo sekolah di lingkaran putih dengan sembilan bintang; kalau ada gambar, foto dipotong berbentuk perisai logo. Section guru hanya tampil kalau minimal satu guru punya foto; guru tanpa foto tampil kecil (inisial + nama) di bawah potret. Fasilitas tanpa foto diberi label "Foto fasilitas belum diunggah".
- Foto Kepala Sekolah di sambutan diambil dari `/public/guru` dengan jabatan "Kepala Sekolah" (backend menaruhnya paling depan).
- Agenda di landing: agenda publik bulan ini dan bulan depan yang belum selesai (dibanding tanggal hari ini di Asia/Jakarta), paling banyak 4, disaring per id karena agenda lintas bulan muncul di dua bulan.
- Galeri terbaru: komposisi mengikuti jumlah album (2 kolom sama besar untuk 1–2 album, mosaik untuk 3 atau 5 album).
- Ikon program/keunggulan dari CMS dibatasi ke daftar `IKON_CMS` (28 ikon lucide, kunci kebab-case). Nama di luar daftar tidak ditampilkan. Daftar ini juga menjadi pilihan ikon di CMS Fase 7.
- Peta hanya ditampilkan untuk alamat sematan Google Maps (`POLA_SEMATAN_PETA`, sama dengan BE): `https`, host `www.google.com`, `www.google.co.id`, atau `maps.google.com`, jalur `/maps`.
- HTML dari CMS/pengumuman dirender apa adanya (`KontenHtml`) karena backend sudah menyanitasinya dengan Purify; gayanya di kelas `.konten-html` (`globals.css`).
- Skeleton `loading.tsx` hanya dipasang di route group `pengumuman/(daftar)` dan `galeri/(daftar)`. Kalau dipasang di level `(public)`, halaman detail sudah mengirim status 200 sebelum `notFound()` dipanggil, sehingga slug yang tidak ada tidak membalas 404.
- Login dipisah (revisi review Fase 2; diganti lagi, lihat "Keputusan login terpisah"): `/login` halaman pilihan, `/login/wali` (NIS anak + password, sejak penyesuaian sebelum Fase 4; sebelumnya Google), `/login/guru` (email + password). `?next=` dibawa dari halaman pilihan. Semua tautan memakai `RUTE_LOGIN`/`urlLogin()` (`src/lib/auth/rute-login.ts`). Kode `ACCOUNT_PENDING` → `/menunggu-persetujuan`; `ACCOUNT_REJECTED`, `ACCOUNT_INACTIVE`, dan `TOO_MANY_REQUESTS` ditampilkan di atas form dengan pesan dari backend (termasuk alasan penolakan dan lama tunggu); `VALIDATION_ERROR` dipasang ke field.
- Validasi form di browser mengikuti aturan backend (`src/lib/auth/skema.ts`): password minimal 8 karakter berisi huruf dan angka, nomor HP diawali 08 dengan 10–15 angka. Backend tetap pemeriksa akhir.
- Pendaftaran guru, lupa password, dan reset password memanggil backend lewat `/api/proxy` (endpoint publik tanpa token).

## Keputusan Fase 3

- **Kerangka** (`src/components/layout/dashboard/`): sidebar hijau di desktop untuk semua role (bisa diciutkan, pilihan disimpan di cookie `tk_sidebar` dan dibaca server supaya tidak berkedip), sheet menu di HP untuk SA/G, bottom nav di HP untuk wali (Beranda, Tagihan, Kegiatan, Pengumuman, Lainnya). Topbar hijau di HP dan putih di desktop: pemilih anak (W), lonceng notifikasi, menu akun (Profil Saya, Keluar).
- **Menu** dari satu konfigurasi `MENU` di `src/lib/navigation.ts` (grup Utama, Akademik, Keuangan, Sekolah, Website & Pengaturan). Item tampil kalau role cocok atau (untuk item `keuangan`) guru punya `kelola_keuangan`. Item aktif = yang href-nya paling panjang cocok dengan path.
- **Penjaga onboarding di server**: `proxy.ts` menaruh path yang dibuka di header `x-tk-path` untuk semua `/dashboard/*`, lalu layout dashboard mengarahkan wali dengan `profil_lengkap = false` ke `/dashboard/onboarding` sebelum halaman apa pun dirender. Halaman onboarding tampil tanpa menu.
- **Akses per role**: `wajibAkses()` (`src/lib/auth/akses.ts`) di halaman server; yang tidak berhak diarahkan ke `/dashboard?akses=ditolak` lalu `PesanAksesDitolak` menampilkan toast "Anda tidak punya akses ke halaman itu." dan membersihkan URL. Sesi yang ditolak backend diarahkan ke `/api/auth/sesi-habis?next=<path sekarang>`.
- **Anak aktif**: cookie `tk_anak` (ditulis dari browser), dibaca layout server sebagai nilai awal, disimpan di konteks `AnakAktifProvider`. Id yang tidak ada di daftar anak sesi diganti anak pertama. Beranda wali memanggil `GET /dashboard?murid_id=` dengan query key `["dashboard", muridId]`, jadi ganti anak tidak perlu memuat ulang halaman.
- **Data dashboard** diambil di browser lewat React Query (`src/lib/api/dashboard.ts`), dengan kerangka skeleton saat memuat dan `GalatMuat` (pesan + Muat Ulang) saat gagal. Bentuk `data` (anyOf tiga bentuk) dipastikan lewat kunci khas: `statistik` (SA), `kelas_saya` (G), `tagihan_aktif` (W).
- **Notifikasi**: badge `GET /notifikasi/belum-dibaca` diperbarui tiap 60 detik (React Query tidak menjalankan interval di tab latar belakang); popover memuat 6 notifikasi terbaru hanya saat dibuka. Klik notifikasi menandai dibaca lalu membuka `url` dari backend.
- **Query string**: `serialisasiQuery()` (`src/lib/api/query-string.ts`) dipakai client browser dan server. Array dikirim `kunci[]=`, nilai kosong (`undefined`, `null`, string kosong) tidak dikirim. Boolean dikirim `true`/`false` apa adanya (backend menerimanya sejak revisi audit).
- **Beranda wali**: satu hal terpenting adalah kartu tagihan (total belum dibayar besar, tombol "Bayar Sekarang" ke detail tagihan kalau hanya satu, ke daftar kalau lebih). Kartu memerah dengan judul "Ada tagihan yang lewat jatuh tempo" kalau ada status `terlambat`; tagihan `menunggu_verifikasi` diberi catatan bahwa bukti sedang diperiksa. Tanpa tagihan aktif tampil "Semua tagihan ... sudah lunas". Wali tanpa anak tertaut melihat ajakan Tautkan Anak / Daftar PPDB. Di desktop agenda mengisi kolom samping tagihan; di HP agenda paling bawah (urutan B5).
- **Beranda guru**: kartu kelas diampu (jumlah murid menghitung naik) dan kartu "Verifikasi Pembayaran" untuk guru petugas keuangan (`pembayaran_menunggu` bukan null). Progres rapor satu batang per status terhadap `total` (murid aktif), ditambah jumlah yang belum dibuat. "Tagihan Jatuh Tempo Bulan Ini" menampilkan persen lunas dari `keuangan_kelas` (jumlah tagihan, bukan rupiah; hanya dilihat).
- **Beranda Kepala Sekolah**: panel "Perlu Tindakan" di blok hijau (kartu putih untuk yang jumlahnya lebih dari 0, hijau tua untuk yang kosong, tautan ke halaman terkait), empat angka statistik, keuangan bulan ini dengan batang persen lunas, grafik pemasukan 12 bulan (Recharts, satu seri berwarna `primary`, tooltip per batang, tabel tersembunyi untuk pembaca layar), pengumuman dan agenda.
- Sapaan beranda memakai "Assalamu'alaikum, {nama}" dan tanggal hari ini (Asia/Jakarta), sesuai sekolah Muslimat NU.
- Foto murid dan foto kegiatan berupa signed URL yang kedaluwarsa, jadi ditampilkan lewat `next/image` dengan `unoptimized` (`FotoProfil`, `KartuAnak`, `KegiatanRingkas`).
- Foto profil dikompres di browser (`browser-image-compression`, maks 1 MB dan sisi 1600 px) lalu dikirim sebagai multipart `PUT /auth/profil` lewat `bodySerializer` openapi-fetch.
- Komponen shadcn `dropdown-menu`, `popover`, `textarea` ditulis manual mengikuti pola shadcn karena `ui.shadcn.com` diblokir kebijakan jaringan container (403).
- `EmptyState` sekarang memakai ilustrasi perisai logo dengan bintang melayang; `StatusBadge`, `KepalaHalaman` (PageHeader), `GalatMuat`, `HalamanKosong` (tampilan 404 dan error, sekarang di semua area; lihat "Keputusan tampilan error") ditambahkan sebagai komponen bersama.

## Keputusan Fase 4

- **Tabel**: `TabelData` (`src/components/shared/tabel-data.tsx`) memakai `@tanstack/react-table` dengan paginasi dari backend (`manualPagination`). Di bawah `md` tiap baris dirender lewat prop `kartu` (B8: tabel menjadi kartu di HP). Saringan, pencarian, dan halaman disimpan di query string lewat `nuqs` (`?status=`, `?cari=`, `?kelas=`, `?page=`); mengubah saringan mengembalikan ke halaman 1.
- `react-hooks/incompatible-library` dimatikan di `eslint.config.mjs`: aturan itu hanya memberi tahu React Compiler melewati komponen yang memakai `useReactTable`, dan React Compiler tidak diaktifkan.
- **Konfirmasi**: semua aksi yang sulit dibatalkan (hapus, tolak, nonaktifkan, reset password, pindah kontak utama, keluarkan murid, simpan kenaikan) lewat `DialogKonfirmasi`. Error backend (misalnya `BUSINESS_RULE` saat menghapus tahun ajaran yang sudah dipakai) tampil di dalam dialog, bukan toast, supaya alasan terbaca.
- **Multipart** (guru, murid): isian teks kosong dikirim `""` (Laravel `ConvertEmptyStringsToNull` menjadikannya null, jadi bisa mengosongkan), `null` tidak dikirim sama sekali (foto hanya dikirim kalau diganti), boolean `1`/`0` (`keFormData`).
- **Guru**: tab status `aktif`, `pending` (dengan jumlah dari `meta.total`), `nonaktif`, dan `ditolak` (B4 hanya menyebut tiga; guru ditolak perlu terlihat untuk melihat alasannya). Profil guru Kepala Sekolah dikenali dari `user.role = super_admin`: aksi status disembunyikan dan `bisa_kelola_keuangan` tidak dikirim. `password_awal` dari `POST /guru` hanya disimpan di state halaman dan hilang saat halaman ditinggalkan.
- **Kelas**: pilihan wali kelas/pendamping = guru aktif (`GET /guru`) ditambah profil guru Kepala Sekolah dari sesi (`user.guru`), karena profil itu tidak ada di `GET /guru`. Guru hanya melihat daftar kelas yang diampu tanpa saringan tahun ajaran.
- **Kenaikan kelas** (`/dashboard/tahun-ajaran/kenaikan`): murid dengan `status_kelas = aktif` di tiap kelas tahun ajaran asal. Saran awal dihitung tanpa disimpan (`saranPenempatan`), hanya perubahan pengguna yang disimpan di state, jadi ganti tahun ajaran tujuan langsung memperbarui saran. Tombol simpan nonaktif selama ada murid naik/tinggal tanpa kelas tujuan.
- **Kartu akun**: `GET /murid/{id}/kartu-akun` diambil sebagai Blob; "Unduh" menyimpan `kartu-akun-<NIS>.pdf`, "Cetak" membuka PDF di tab baru (tab dibuka sebelum permintaan supaya tidak diblokir sebagai pop-up, lalu ditutup lagi kalau gagal). Penolakan `BUSINESS_RULE` ditampilkan apa adanya di kartu.
- **Wali murid**: `PUT /wali-murid/{id}` hanya mengirim field yang berubah. Nomor HP, alamat, dan pekerjaan wajib kalau sebelumnya sudah terisi, boleh tetap kosong untuk akun otomatis yang belum onboarding. Dialog reset password menyebut anak yang tanggal lahirnya menjadi password (kontak utama pertama); wali yang bukan kontak utama diberi keterangan bahwa backend akan menolak.
- **Banner beranda wali** ada di `/dashboard/pengaturan` (satu-satunya bagian di halaman itu sampai Fase 7). `GET /pengaturan` bertipe objek bebas, jadi `beranda.info_wali` dibaca dengan zod (`skemaInfoWali`); kalau bentuknya tidak cocok, form mulai dari keadaan nonaktif. Pesan validasi backend berkunci `items.beranda.info_wali.<field>` dipasang ke field berdasarkan akhiran kuncinya.

## Keputusan Fase 5

- **Satu route, isi per peran**: `/dashboard/tagihan` untuk wali berisi kartu tagihan anak aktif (tab Belum lunas/Lunas, total belum dibayar di atas); untuk petugas keuangan dan guru berisi tabel dengan saringan (status, bulan, kelas, jenis, pencarian). `/dashboard/tagihan/[id]` memakai `DetailTagihan` dengan prop `peran` (`wali`, `keuangan`, `kepala-sekolah`, `guru`).
- Tagihan anak untuk wali diambil sekaligus (`per_page` 100, satu anak paling banyak belasan tagihan per tahun) lalu dikelompokkan di browser, karena `filter[status]` hanya menerima satu status.
- **Kapan tagihan bisa dibayar/diubah/dibatalkan**: `tagihanTerbuka()` = `belum_bayar` atau `terlambat` (sama dengan pemeriksaan backend: bukan lunas, bukan dibatalkan, tidak ada pembayaran menunggu). Aktifkan kembali hanya tampil untuk Kepala Sekolah pada tagihan `dibatalkan`.
- **Bukti transfer wali** hanya gambar (backend menolak PDF di sini); foto dikecilkan di browser. Nama pemilik rekening terisi nama wali dari sesi sebagai awal. `metode: "transfer"` ikut dikirim karena wajib di tipe `BayarTagihanRequest`, meski backend tidak memakainya untuk wali.
- **Catat pembayaran** oleh petugas: untuk tunai hanya `metode` dan `tanggal_bayar` yang dikirim (bank, pengirim, dan bukti dilarang backend untuk tunai).
- **Ubah tagihan** hanya mengirim field yang berubah. Jatuh tempo yang tidak diubah boleh sudah lewat; yang diubah paling cepat hari ini. Toast memberi tahu kalau potongan membuat tagihan langsung lunas.
- **Antrean verifikasi** (`/dashboard/pembayaran`, tab Menunggu Verifikasi) urut dari yang paling lama menunggu (`sort=created_at`), bukti tampil besar dan bisa diperbesar. Terima/tolak juga tersedia di riwayat pembayaran detail tagihan. Wali di route yang sama melihat riwayat pembayarannya dengan kwitansi.
- **Laporan**: rentang bawaan dari tanggal mulai tahun ajaran aktif sampai hari ini (disimpan di URL). Backend menghitung tagihan berdasarkan jatuh tempo dan pemasukan berdasarkan tanggal bayar; keterangan di kartu ringkasan menyebut ini. Grafik: batang bertumpuk terbayar + belum terbayar per bulan (jumlahnya total tagihan). Warna `--grafik-terbayar` `#0A6E04` dan `--grafik-belum` `#C07C10` diperiksa dengan validator palet skill dataviz: lolos pemisahan buta warna (ΔE protan 10,7), batas penglihatan normal, dan kontras minimal 3:1 (oranye 3,42:1 di atas kartu putih, 3,23:1 di atas latar krem). Sebelum review warnanya `#D08A1A` (2,86:1). Legenda dan tabel per bulan tetap selalu tampil. Satu sumbu Y, tooltip per batang.
- **Tunggakan** menampilkan kontak utama wali dengan tautan `tel:`. Tombol "Kirim Pengumuman" (B4) ditambahkan di Fase 6 (lihat Keputusan Fase 6).
- `PilihMurid` (cari murid aktif, pilih satu atau banyak) dipakai tagihan sekali bayar, keringanan, dan penempatan murid; `TambahMuridKelas` Fase 4 ikut dipindah ke komponen ini.

## Review Fase 4–5

- Keputusan Fase 4 dan 5 disetujui pemilik repo.
- Oranye grafik laporan digelapkan ke `#C07C10` (lihat Keputusan Fase 5).
- **Kenaikan kelas**: `POST /kelas/kenaikan` tidak punya field tahun ajaran asal; backend selalu memakai tahun ajaran aktif. Wizard sebelumnya membolehkan memilih asal lain, sehingga simpan gagal dengan "Murid berikut tidak punya kelas aktif di tahun ajaran 2026/2027". Pilihan asal diganti teks tetap "(tahun ajaran aktif)"; tanpa tahun ajaran aktif tampil pesan untuk mengaktifkannya.
- **Guru ditolak**: kolom Keterangan di tab Ditolak berisi alasan penolakan (sebelumnya kosong, alasan hanya di detail).
- **Saringan bulan tagihan**: `<input type="month">` tidak didukung Firefox dan tampil sebagai kotak kosong tanpa label. Diganti pilihan "Semua bulan" + bulan-bulan tahun ajaran aktif (`daftarBulan()` di `src/lib/tanggal.ts`, `formatBulan()` di `src/lib/format.ts`).
- **Tampilan HP petugas keuangan**: saringan tanggal di riwayat pembayaran diberi label terlihat "Tanggal bayar"; nominal di antrean verifikasi dan riwayat tidak lagi terpotong dua baris ("Rp / 150.000").

Pengujian alur yang belum pernah diuji (dev server ke backend lokal, Firefox headless lewat puppeteer-core di luar repo):

- Tambah guru "Laila Nurhidayah, S.Pd." dengan foto → kotak password awal tampil, detail guru menampilkan foto dari `/storage/guru/...`.
- Guru pending: setujui Fitri Handayani (toast, pindah ke tab Aktif, login backend berhasil); tolak Ahmad Fauzi tanpa alasan → "Alasan penolakan wajib diisi."; dengan alasan → login backend membalas `ACCOUNT_REJECTED` beserta alasannya.
- Tambah murid "Kinanti Ayu Lestari" → NIS `TA20260031`, toast akun wali otomatis, detail menampilkan "Wali Kinan" (kontak utama, username NIS); kartu akun `GET /murid/62/kartu-akun` 200 PDF; login wali `TA20260031` + `14032021` berhasil. Unggah foto murid lewat Ubah Data → foto tampil di detail (signed URL).
- Hapus murid "Raka Aditya Pratama" (`TA20260032`) → kembali ke daftar, `GET /murid/63` 404, akun otomatisnya `ACCOUNT_INACTIVE`.
- Simpan kenaikan kelas: supaya 60 murid demo tidak ikut naik, dibuat kelas uji TK A1 di 2027/2028 (berisi Kinanti) dan tahun ajaran 2028/2029 dengan TK B1, lalu 2027/2028 diaktifkan sementara. Wizard → Simpan → "1 murid naik kelas, 0 tinggal kelas, 0 lulus", Kinanti ada di TK B1 2028/2029. Tahun ajaran aktif dikembalikan ke 2026/2027.
- Tagihan sekali bayar Uang Kegiatan untuk Kinanti (murid tertentu) → "1 tagihan dibuat." (tagihan 241); catat pembayaran transfer dengan bukti, bank BRI, nama pengirim → lunas, pembayaran `diterima` dengan `bukti_url`.
- Tampilan HP (390 px) guru petugas keuangan `siti.rahmawati`: tagihan, detail tagihan, antrean, riwayat pembayaran, keringanan, laporan, tunggakan tanpa scroll horizontal; temuan diperbaiki di atas.
- Data backend yang berubah: guru Laila (id 10) dan persetujuan/penolakan dua guru pending, murid Kinanti (id 62) beserta akun walinya, murid Raka (terhapus), kelas TK A1 2027/2028 (id 5), tahun ajaran 2028/2029 (id 3) dengan TK B1 (id 6), tagihan 241 lunas.

## Keputusan Fase 6

- **Kegiatan kelas**: feed berisi kartu "foto tempel" (foto utama + dua foto kecil, sisa foto sebagai "+n"), efek muncul `jatuh`. Wali melihat kegiatan kelas anak aktif; id kelas diambil dari `GET /wali/anak` (`useAnakWali`, `src/lib/api/wali.ts`) karena `anak` di sesi hanya memuat nama kelas. Anak tanpa kelas aktif → feed tanpa saringan kelas (kegiatan kelas lama tetap terlihat, backend yang membatasi).
- Kepala Sekolah dan guru memakai saringan kelas dari `useKelasAktif()` (`GET /kelas` tahun ajaran aktif; untuk guru backend sudah membatasi ke kelas yang diampu). Pilihan kelas yang sama dipakai form kegiatan dan sasaran pengumuman.
- **Kelola foto** (pembuat kegiatan atau Kepala Sekolah): keterangan per foto (`PUT /kegiatan-foto/{id}`), geser atas/bawah (urutan ditulis ulang 1..n hanya untuk foto yang nilainya berubah), hapus, tambah foto (sisa kuota 30 per kegiatan, 10 per unggahan). Lightbox memakai `GridFotoGaleri` dengan prop `privat` (signed URL, `unoptimized`) dan `keteranganDiBawah`.
- **Rapor**: guru memilih kelas dan semester (bawaan `semester_aktif` tahun ajaran aktif), daftar murid aktif beserta status rapornya, "Buat Draft" lalu editor. Editor: tinggi/berat (koma atau titik, satu desimal, rentang sama dengan backend), deskripsi per elemen dengan deskripsi elemen sebagai panduan, satu foto per elemen (hanya pembuat saat draft/revisi), catatan guru. Tombol ajukan/terbitkan nonaktif selama ada perubahan belum disimpan, supaya isi terbaru yang dikirim.
- Kepala Sekolah: tab "Menunggu Review" (urut paling lama diajukan), "Semua Rapor" (saringan status, kelas, semester, cari), dan "Kelas Saya" kalau profil gurunya mengampu kelas (memakai `kelas_diampu` dari sesi, karena `GET /kelas` baginya berisi semua kelas). Rapor diajukan bisa diperbaiki ("Simpan Perbaikan"), diterbitkan, atau dikembalikan dengan catatan; rapor terbit bisa ditarik dengan catatan.
- **Rapor ditarik untuk wali**: backend membalas 404 kalau wali membuka rapor yang belum/tidak lagi terbit. Halaman detail wali mengubah 404 itu menjadi kotak "Rapor ini belum bisa dibuka" dengan penjelasan bahwa rapor sedang diperiksa ulang dan notifikasi akan dikirim saat terbit. Status rapor tidak ditampilkan ke wali.
- PDF rapor: wali "Unduh PDF" (simpan file `rapor-<NIS>-<tahun ajaran>-semester-<n>.pdf`), guru dan Kepala Sekolah "Pratinjau PDF" di tab baru (bertanda pratinjau dari backend sebelum terbit).
- **Pengumuman**: editor bersama `EditorTeks` (`src/components/shared/editor-teks.tsx`, Tiptap StarterKit v3 yang sudah memuat Link dan Underline; tanpa code/codeBlock; `immediatelyRender: false`). Toolbar: tebal, miring, garis bawah, subjudul, daftar poin/nomor, tautan (popover), urungkan/ulangi. Dipakai lagi di CMS Fase 7.
- Sasaran: Kepala Sekolah semua target; guru hanya "Kelas tertentu" dan "Murid tertentu" (backend menolak target lain). Pengumuman baru: "Terbitkan Pengumuman" atau "Simpan Draft"; pengumuman terbit hanya "Simpan Perubahan". "Tampilkan di website" hanya untuk Kepala Sekolah dengan target Semua. Penulis dan Kepala Sekolah melihat tab Semua/Terbit/Draft dan sasaran; wali hanya feed.
- **Kirim pengumuman dari Tunggakan**: tombol membuka `/dashboard/pengumuman/baru?dari=tunggakan&kelas=` yang memuat ulang `GET /laporan/tunggakan` dengan saringan kelas yang sama, lalu mengisi judul, isi pengingat, dan semua murid penunggak sebagai sasaran. Guru petugas keuangan hanya bisa menyasar murid di kelas yang dia ampu, jadi murid kelas lain tidak dipilih dan jumlahnya disebut di atas form. Id murid tidak ditaruh di URL.
- **Agenda**: kalender Senin–Minggu, hari ini dilingkari hijau, Minggu merah, label agenda di desktop dan titik berwarna di HP (`NADA_JENIS_AGENDA`: kegiatan hijau, libur merah, rapat biru, lainnya abu). Bulan (`?bulan=`) dan hari terpilih (`?hari=`) di URL; memilih hari menyaring daftar di samping. Kepala Sekolah menambah (tanggal awal = hari terpilih), mengubah, menghapus lewat dialog; agenda tidak publik diberi badge "Internal".

## Keputusan Fase 7

- **PPDB Kepala Sekolah** (`/dashboard/ppdb`): ringkasan status (dibuka/ditutup, tahun ajaran tujuan, sisa kuota, jadwal) dari `GET /public/ppdb` lewat proxy, dengan tautan "Atur PPDB" ke tab PPDB di Pengaturan. Tabel pendaftar per status: Baru (`diajukan`, bawaan), Dokumen OK (`diverifikasi`), Diterima, Ditolak, Semua; jumlah di tab Baru dan Dokumen OK.
- Detail (`/dashboard/ppdb/[id]`): data anak, orang tua, dokumen (signed URL dibuka di tab baru; pratinjau gambar, ikon berkas kalau gagal dimuat karena PDF tidak bisa dikenali dari URL terenkripsi). Aksi mengikuti A6/backend: `diajukan` → "Dokumen Sudah Sesuai" (verifikasi) atau tolak; `diverifikasi` → terima atau tolak. Dialog terima: kelas opsional, hanya kelas di tahun ajaran tujuan, kelompok yang sama didahulukan, kelas penuh tidak bisa dipilih; teks menjelaskan akun wali yang ditautkan atau dibuat otomatis. Setelah diterima tampil NIS dan tautan ke data murid (kartu akun ada di sana).
- Halaman detail yang sama dipakai wali (tujuan notifikasi `pendaftaran_diproses`, `/dashboard/ppdb/{id}`) tanpa tombol keputusan dan tanpa baris akun wali; kartu di "Pendaftaran Anda" sekarang menaut ke detail.
- **CMS** (`/dashboard/website`): tab Profil Sekolah, Pembuka, Program, Keunggulan, Fasilitas (label "Pembuka" untuk `landing.hero`). Tiap tab form sendiri dan disimpan sendiri lewat `PUT /pengaturan` dengan kunci tab itu saja. Gambar (logo, pembuka, fasilitas) langsung diunggah saat dipilih (`POST /pengaturan/upload`, dikompres di browser) dan path-nya baru tersimpan saat tab disimpan. Misi, program, keunggulan, fasilitas memakai daftar dinamis dengan tambah, hapus, naik/turun (maks 20, sama dengan backend). Ikon dipilih dari `IKON_CMS` dengan label Indonesia (`LABEL_IKON_CMS`). Alamat peta diperiksa dengan `POLA_SEMATAN_PETA` (sama dengan BE dan syarat tampil di landing).
- Pesan validasi backend berkunci `items.<kunci>.<path>` dipasang ke field lewat `pesanErrorPengaturan()`.
- **Perubahan belum disimpan**: `usePeringatanBelumDisimpan()` memasang `beforeunload` dan menangkap klik tautan internal (fase capture) serta tombol Kembali/Maju (listener `popstate` dari `src/instrumentation-client.ts`) dengan `window.confirm`; pindah tab juga meminta konfirmasi. Tabs memakai `activationMode="manual"`: dengan mode otomatis Radix mengaktifkan tab saat tombolnya mendapat fokus, sehingga setelah konfirmasi ditutup fokus kembali ke tombol tab dan konfirmasi muncul terus (ditemukan saat uji). Berlaku juga di Pengaturan.
- **"Lihat Pratinjau"** membuka `/` di tab baru.
- **Revalidate**: `POST /api/revalidate` `{ tags }` (route handler) memeriksa origin, sesi Kepala Sekolah (`ambilSesi`), dan tag yang dikenal (`TAG_PUBLIK`), lalu `revalidateTag(tag, { expire: 0 })` supaya kunjungan berikutnya langsung mengambil data baru (bukan isi lama sekali lagi seperti profil `"max"`). Dipanggil dari `segarkanWebsite()` setelah menyimpan: profil/landing → `publik-profil`, PPDB (pengaturan dan keputusan pendaftaran, karena sisa kuota) → `publik-ppdb`, galeri → `publik-galeri`, pengumuman oleh Kepala Sekolah → `publik-pengumuman`, agenda → `publik-agenda`, guru → `publik-guru`. Kegagalan revalidate hanya dicatat di konsol; datanya sudah tersimpan dan ISR tetap kedaluwarsa dalam 5 menit.
- **Keunggulan di landing** sekarang menampilkan ikon pilihan CMS di dalam bintang (sebelumnya nomor urut). Kontrak mewajibkan `ikon` untuk keunggulan dan CMS memintanya, jadi ikon yang tidak ditampilkan akan membingungkan; nomor tetap dipakai kalau ikonnya tidak ada di `IKON_CMS`. Mengubah tampilan landing yang disetujui di Fase 2 (saat itu data keunggulan kosong); disetujui di review Fase 6–7.
- **Galeri** (`/dashboard/website/galeri`, `/[id]`): kartu album dengan sampul, jumlah foto, dan status tampil/disembunyikan; dialog album (judul, tanggal, deskripsi, sampul opsional, tampil di website; album baru tersembunyi); detail album dengan kelola foto dan tautan "Lihat di Website" untuk album publik. Pengelolaan foto kegiatan dan galeri memakai satu komponen `KelolaFoto` (`src/components/shared/kelola-foto.tsx`).
- **Pengaturan** (`/dashboard/pengaturan`, `?tab=`): Rekening (maks 5, format nomor sama dengan backend), Tagihan (jatuh tempo 1–28, pengingat 1–14 hari), PPDB (buka/tutup, tahun ajaran tujuan wajib kalau dibuka, jadwal, kuota 0–1000, info dengan Tiptap), Beranda Wali (form Fase 4), Elemen Penilaian (tambah/ubah lewat dialog, kode huruf besar/angka/garis bawah, hapus ditolak backend kalau sudah dipakai rapor dengan saran menonaktifkan).
- **Log aktivitas** (`/dashboard/log-aktivitas`): tabel waktu, pelaku (atau "Sistem"), jenis, aktivitas, dan tautan ke data terkait untuk subjek yang punya halaman (murid, guru, wali murid, tagihan, rapor, pendaftaran). Saringan jenis dan tanggal di URL.

## Review Fase 6–7

Semua keputusan Fase 6 dan 7 disetujui pemilik repo (setelah penutupan Fase 8). Daftar yang direview:

| Kode | Keputusan |
|---|---|
| F6-1 | Feed kegiatan wali memakai id kelas dari `GET /wali/anak`; anak tanpa kelas aktif melihat feed tanpa saringan kelas (backend yang membatasi). |
| F6-2 | Kelola foto kegiatan: keterangan per foto, geser naik/turun (urutan ditulis ulang 1..n), kuota 30 per kegiatan dan 10 per unggahan. |
| F6-3 | Tombol ajukan/terbitkan rapor nonaktif selama ada perubahan belum disimpan. |
| F6-4 | Kepala Sekolah di Rapor: tab Menunggu Review, Semua Rapor, dan Kelas Saya (kalau profil gurunya mengampu kelas). |
| F6-5 | Rapor yang ditarik: 404 untuk wali ditampilkan sebagai "Rapor ini belum bisa dibuka"; status rapor tidak ditampilkan ke wali. |
| F6-6 | PDF rapor: wali "Unduh PDF", guru dan Kepala Sekolah "Pratinjau PDF" di tab baru. |
| F6-7 | Pengumuman: toolbar Tiptap tanpa code/codeBlock; guru hanya sasaran kelas atau murid tertentu; "Tampilkan di website" hanya Kepala Sekolah dengan sasaran Semua. |
| F6-8 | Kirim pengumuman dari Tunggakan: judul, isi, dan murid penunggak diisi otomatis; guru petugas keuangan hanya murid di kelasnya; id murid tidak di URL. |
| F6-9 | Agenda: kalender Senin–Minggu, warna per jenis, bulan dan hari terpilih di URL, badge "Internal". |
| F7-1 | PPDB Kepala Sekolah: ringkasan dari `GET /public/ppdb`, tab Baru, Dokumen OK, Diterima, Ditolak, Semua. |
| F7-2 | Dialog terima pendaftar: kelas opsional, hanya kelas tahun ajaran tujuan, kelompok yang sama didahulukan, kelas penuh tidak bisa dipilih; wali memakai halaman detail yang sama tanpa tombol keputusan. |
| F7-3 | CMS: tab Hero berlabel "Pembuka"; gambar diunggah saat dipilih dan path-nya baru tersimpan saat tab disimpan (file yang tidak jadi disimpan tertinggal di server, lihat "Rencana perbaikan berikutnya"); daftar maks 20; ikon dari `IKON_CMS` berlabel Indonesia; peta hanya Google Maps. |
| F7-4 | Peringatan perubahan belum disimpan dengan `window.confirm`; tabs `activationMode="manual"`. |
| F7-5 | "Lihat Pratinjau" membuka `/` di tab baru (hanya isi yang sudah disimpan). |
| F7-6 | Revalidate per tag dengan `expire: 0`; kegagalan hanya dicatat di konsol, ISR tetap kedaluwarsa dalam 5 menit. |
| F7-7 | Keunggulan di landing menampilkan ikon CMS di dalam bintang. |
| F7-8 | Album galeri baru tersembunyi; foto kegiatan dan galeri memakai satu komponen `KelolaFoto`. |
| F7-9 | Batas pengaturan sama dengan backend (rekening maks 5, jatuh tempo 1–28, pengingat 1–14 hari, kuota 0–1000); elemen penilaian yang dipakai rapor tidak bisa dihapus, disarankan dinonaktifkan. |
| F7-10 | Log aktivitas menaut ke halaman murid, guru, wali murid, tagihan, rapor, atau pendaftaran terkait. |

## Keputusan Fase 8

- **Data publik saat backend gagal** (`src/lib/api/publik.ts`): error backend dicatat di log server (`console.error`) lalu dilempar, sehingga halaman menampilkan error boundary. `null` hanya untuk 404 asli dari backend (slug pengumuman/galeri tidak ada), yang diteruskan ke `notFound()`. Tidak ada data cadangan.
- **Build tanpa backend**: `next build` menyetel `NEXT_PHASE=phase-production-build` sebelum prerender. Kalau pengambilan data publik gagal pada fase itu, `connection()` dipanggil sehingga prerender halaman dihentikan dan route menjadi dinamis (dirender saat diminta, fetch tetap di-cache 5 menit dengan tag). Halaman tidak di-prerender dengan data kosong, karena isi kosong itu akan disajikan dari cache ISR sampai revalidate. Dengan backend hidup saat build, `/`, `/ppdb`, `/ppdb/daftar`, `/ppdb/status`, `/daftar-guru`, `/lupa-password`, dan `/menunggu-persetujuan` tetap ISR 5 menit.
- **Error boundary root** (`src/app/error.tsx`): error dari layout `(public)`, `(auth)`, dan `dashboard` (misalnya profil sekolah atau sesi yang gagal diambil) tidak ditangkap `error.tsx` di segmen yang sama. Semua error boundary memakai `retry` (Next 16: `router.refresh()` lalu `reset()`), karena `reset` saja tidak mengambil ulang data Server Component.
- **Grafik** (beranda Kepala Sekolah, laporan): container `aria-hidden` dan `accessibilityLayer={false}`. Recharts 3 memberi `<svg>` `tabIndex=0` dan `role="application"` secara bawaan, sehingga grafik yang disembunyikan tetap bisa difokus. Data dibacakan dari tabel (tersembunyi di beranda, terlihat di laporan).
- **Kontak di landing**: `dl > div > dt + dd`, ikon di dalam `dt` diposisikan absolut. Struktur sebelumnya (`dt`/`dd` dua lapis di dalam `dl`) tidak valid.
- **Baris simpan CMS/pengaturan** (`TombolSimpanTab`): `sticky bottom-4` di semua ukuran. `bottom-20` sebelumnya disalin dari editor rapor; halaman ini hanya untuk Kepala Sekolah, yang di HP tidak punya navigasi bawah (hanya wali), jadi jarak 80 px tidak diperlukan. Diuji di 390 px: tombol tidak tertutup elemen lain di posisi atas, tengah, dan bawah halaman. `editor-rapor.tsx` (guru pembuat dan Kepala Sekolah) dan `wizard-kenaikan.tsx` (Kepala Sekolah) disamakan ke `bottom-4` dengan alasan yang sama; tidak ada lagi `bottom-20` di `src`.
- **Fokus tidak tertutup** (`globals.css`): `html` diberi `scroll-padding-top: 5rem` kalau ada topbar dashboard (`data-topbar-dashboard`, sticky `h-16`) dan, di bawah `lg`, `scroll-padding-bottom: 6rem` kalau ada navigasi bawah wali (`data-nav-bawah-wali`, fixed). Tanpa ini Tab ke tombol "Unggah Bukti Transfer" di HP menggulir tombol tepat ke bawah navigasi bawah sehingga fokusnya tidak terlihat.
- **Fokus di `ZonaUnggah`**: input file dinonaktifkan selama kompres dan dilepas saat kuota penuh, tombol hapus hilang bersama filenya, sehingga fokus jatuh ke `body`. Setelah file masuk dan kuota penuh, fokus pindah ke tombol "Hapus <nama file>" file terakhir; setelah menghapus atau kalau kuota belum penuh, fokus kembali ke input file. Berlaku untuk semua unggahan (bukti transfer, PPDB, foto murid/guru, kegiatan, galeri, CMS).
- **Ubah murid dan kegiatan** mengikuti tipe baru dari backend: body tambah dan ubah murid dibentuk dari satu fungsi `keBody()` (`form-murid.tsx`); ubah kegiatan mengirim JSON.

## Keputusan login terpisah

`/staff/login` dan halaman akun guru di bawah ini sudah dipindah ke `/mudarris/...` (lihat "Keputusan area /mudarris").

Backend mengganti endpoint login (path lama `/auth/login` dan `/auth/login-wali` sekarang 404): `POST /auth/staff/login` (email, rate limit 3/menit per email+IP) dan `POST /auth/wali/login` (NIS anak, 5/menit per NIS+IP). Bagian A `PROMPT_FE_TK.md` disalin ulang dari `PROMPT_BE_TK.md` (hanya A7 Auth yang berubah) dan B2–B4 disesuaikan.

- **Dua halaman, tanpa pilihan role**: `/login` untuk wali murid, `/staff/login` untuk guru dan Kepala Sekolah. Halaman pilihan, `/login/wali`, `/login/guru`, `KembaliKePilihan`, dan `RUTE_LOGIN.pilihan` dihapus. Tidak ada redirect dari URL lama karena aplikasi belum di-deploy.
- **Tautan ke `/staff/login`**: tidak ada di navbar dan di `/login`; hanya teks kecil "Masuk guru" di baris hak cipta footer landing, ditambah tautan dari halaman khusus guru (daftar guru, lupa/reset password, menunggu persetujuan). Tombol "Masuk" navbar dan footer ke `/login`.
- **Tujuan setelah masuk** tetap lewat `tujuanSetelahMasuk()`: `wajib_ganti_password` → `/dashboard/ganti-password`, wali dengan profil belum lengkap → onboarding, selain itu `?next=` atau `/dashboard`. Beranda semua role di `/dashboard` (A1), isinya dipilih dari `user.role`.
- **Pesan gagal**: 401/422 → satu pesan di atas form yang tidak menyebut isian mana yang salah ("NIS anak atau password salah. ..." / "Email atau password salah. ..."), bukan pesan backend per field. `ACCOUNT_PENDING` → `/menunggu-persetujuan` (halaman A6 yang sudah ada); `ACCOUNT_REJECTED` dan `ACCOUNT_INACTIVE` → pesan backend di atas form; error lain → toast.
- **429**: `ApiError.tungguDetik` dibaca dari header `Retry-After` (detik). Tombol berisi "Coba lagi dalam N detik", nonaktif sampai hitungan habis, dengan warna `primary-soft`/`primary-strong` (5,67:1) karena tombol nonaktif bawaan memudar 50%. Kotak pesan (`role="alert"`) berisi teks tetap tanpa angka supaya pembaca layar tidak membacakannya tiap detik. Sisa detik dihitung dari jam, bukan dikurangi per tik, karena interval di tab latar belakang diperlambat. Kalau header tidak ada, pesan backend ditampilkan dan tombol tetap aktif. Logika bersama kedua form ada di `useMasuk()` (`src/components/features/auth/use-masuk.ts`).
- **Route guard**: halaman login untuk pengguna yang sudah masuk → `/dashboard` (proxy). Wali yang membuka halaman khusus guru/Kepala Sekolah dan sebaliknya diarahkan ke `/dashboard?akses=ditolak` oleh `wajibAkses()` di tiap halaman (sudah ada sejak Fase 3, tidak diduplikasi di proxy). Otorisasi tetap di backend.
- **Halaman login sesuai role** saat sesi berakhir: `sesi-habis` membaca `tk_role`, handler 401 di `Providers` membaca role dari cache `['me']`, logout memakai role dari `useSession()`. Tanpa cookie sama sekali (belum masuk atau sudah keluar), `/dashboard/*` diarahkan ke `/login`.
- **Keluar dengan muat ulang penuh** (`window.location.replace`): sebelumnya `queryClient.clear()` membuat query yang masih terpasang (notifikasi, beranda) mengambil ulang data, gagal 401, lalu handler 401 mengarahkan ke login wali karena role sudah hilang dari cache. Ditemukan saat uji: guru yang keluar mendarat di `/login?next=/dashboard`. Akibatnya toast error logout tidak lagi tampil; cookie tetap terhapus dan kegagalan backend dicatat di log server.
- **Halaman login `force-dynamic`**: setelah tidak lagi membaca `searchParams`, `/login` menjadi statis dan Firefox mengambilnya dari cache sehingga wali yang sudah masuk tetap melihat form login (ditemukan saat uji).

## Keputusan area /mudarris

Diminta pemilik repo: wali murid dan staff sekolah memakai area yang benar-benar terpisah. A1 ("satu dashboard bersama") diubah di kedua prompt (Bagian A identik), backend ikut disesuaikan (branch `be/rute-mudarris`).

- **Dua pohon route**: `src/app/dashboard/*` hanya untuk wali murid, `src/app/mudarris/*` hanya untuk guru dan Kepala Sekolah, masing-masing dengan layout sendiri yang memeriksa role dari `GET /auth/me`. Halaman yang dipakai keduanya (beranda, tagihan, pembayaran, kegiatan, rapor, pengumuman, agenda, PPDB, notifikasi, profil) dipecah per area, sehingga cabang `isWali`/staff di dalam halaman hilang. Halaman wali tidak lagi memakai `wajibAkses()` karena layout sudah menjamin role; `wajibAkses()` sekarang hanya di `/mudarris` dan mengarahkan ke `/mudarris?akses=ditolak`.
- **Halaman akun guru** pindah ke `/mudarris/login`, `/mudarris/daftar`, `/mudarris/lupa-password`, `/mudarris/reset-password`, `/mudarris/menunggu-persetujuan` (`RUTE_LOGIN.staff`, `RUTE_AKUN_STAFF`). Alamat lama 404; aplikasi belum di-deploy, jadi tidak ada redirect.
- **Tautan**: komponen khusus staff menulis `/mudarris/...`, komponen khusus wali `/dashboard/...`. Komponen tampilan yang dipakai kedua area (`KartuKegiatan`, `KegiatanRingkas`, `PengumumanRingkas`, `FeedPengumuman`) menerima prop `beranda` dari pemanggilnya; komponen kerangka (sidebar, topbar, menu akun, lonceng notifikasi) memakai `useSession().beranda`. Menu di `lib/navigation.ts` ditulis sebagai path relatif (`path`) dan `href`-nya dibentuk dari beranda role.
- **Tautan lama**: notifikasi yang tersimpan sebelum perubahan berisi `/dashboard/...`. `proxy.ts` memetakan `/dashboard/x` milik staff (cookie `tk_role`) ke `/mudarris/x`, jadi tidak perlu migrasi data di backend. Notifikasi baru dari backend sudah berisi `/mudarris/...` untuk staff (`Role::beranda()`).
- **Wali yang membuka `/mudarris/*`** diarahkan ke `/dashboard?akses=ditolak` (toast "Anda tidak punya akses ke halaman itu."), tidak dipetakan, karena halaman staff tidak punya padanan wali.
- `loading.tsx`, `error.tsx`, `[...lainnya]`, dan halaman notifikasi di `/mudarris` mengekspor ulang milik `/dashboard`; `not-found.tsx` terpisah karena tombolnya kembali ke beranda area. Profil memakai `HalamanProfil` di kedua area; tautan kembali di halaman detail memakai `TautanKembali`.

## Keputusan login Google staff

Diminta pemilik repo: guru dan Kepala Sekolah masuk dengan Google, password hanya untuk Kepala Sekolah, dan pendaftaran guru mandiri dihapus. Bagian A disalin dari `PROMPT_BE_TK.md` (identik, dicek `diff`); B2–B5 disesuaikan.

- **Satu form** (branch `fe/login-staff-satu-form`, menggantikan toggle `?cara=password`): kartu judul, kotak pesan, form email + password Kepala Sekolah (lupa password, tombol Masuk, keterangan khusus Kepala Sekolah), pemisah "atau", tombol Google, keterangan untuk guru. Semua dalam kolom `max-w-100` (400 px) yang dipusatkan, karena 400 px adalah lebar maksimal tombol Google; dengan begitu kartu, isian, tombol Masuk, dan tombol Google sama lebar. Tautan ke login wali dihapus dari halaman ini. `?cara=password` dari tautan lama tidak dibaca lagi, jadi diabaikan.
- **`MasukStaff`** memegang dua `useMasuk()` (password dan Google). Kotak pesan menampilkan pesan dari cara masuk yang terakhir dicoba. Selama password diproses, wadah tombol Google `inert` dan dipudarkan; selama Google diproses, tombol Masuk nonaktif. Hitung mundur 429 tetap per cara masuk, karena batas percobaan backend dihitung per endpoint. Petunjuk jendela Google, skrip Google gagal dimuat, dan Client ID kosong tetap tampil di tempat tombol Google karena menyangkut tombol itu sendiri.
- **Tombol resmi Google** (`renderButton`, `theme: outline`, `size: large`, `shape: rectangular`, `text: signin_with`, `locale: id`). Lebar wadah diukur dengan `ResizeObserver`, dibatasi 200–400 px, dan tombol dirender ulang (isi wadah dikosongkan dulu) setiap lebarnya berubah. Lebar 0 (wadah disembunyikan saat memuat atau memeriksa) diabaikan. `initialize` dipanggil sekali per skrip siap, terpisah dari `renderButton`. Teks tombol dibuat Google sesuai bahasa, jadi di Indonesia tampil "Login dengan Google", bukan "Masuk dengan Google"; mengganti teks atau menumpuk tombol sendiri di atasnya melanggar pedoman merek Google. Kata "Masuk" dipakai di judul, tautan, dan pesan di sekitarnya.
- **Jendela Google ditutup atau diblokir**: GIS tidak memanggil callback apa pun untuk kedua kejadian itu. `usePantauJendelaGoogle()` mulai memantau saat tombol diklik (`click_listener`): kalau `document.hasFocus()` tidak pernah bernilai false dalam 3 detik, jendela dianggap tidak terbuka (petunjuk izinkan pop-up); kalau fokus hilang lalu kembali dan 2 detik kemudian belum ada kredensial, dianggap ditutup. Keduanya petunjuk (nada kuning), bukan error, dan hilang kalau kredensial tetap datang. Kalau Google kelak memakai dialog FedCM untuk tombol, petunjuk "belum terbuka" bisa muncul saat dialog masih tampil; teksnya dibuat aman untuk kasus itu.
- **Status tombol**: selama memeriksa atau hitung mundur 429 login Google, tombol Google disembunyikan (elemen tetap terpasang) dan diganti `TombolMasuk` nonaktif ("Memeriksa..." / "Coba lagi dalam N detik"), supaya tidak bisa diklik dua kali. Callback GIS didaftarkan sekali, jadi handler terbaru dibaca lewat ref.
- **`useMasuk()`**: `pesanGagal` sekarang fungsi dari `ApiError`. Login password tetap satu pesan umum untuk 401/422; login Google memakai `errors.credential[0]` dari backend (token tidak sah, email tidak terdaftar, akun Google lain). 503 (Google belum dikonfigurasi di backend) ditampilkan di atas form. Penanganan `ACCOUNT_PENDING` dan `ACCOUNT_REJECTED` dihapus bersama kodenya.
- **Guru**: tab Aktif/Nonaktif saja; tambah guru meminta "Email Google" dan menampilkan alamat halaman masuk guru (bisa disalin), bukan password awal; tidak ada tombol hapus. Profil guru menampilkan "Cara masuk" (akun Google) sebagai ganti form ganti password. Panel Perlu Tindakan Kepala Sekolah tinggal tiga kartu.
- `ACCOUNT_INACTIVE` tetap satu-satunya kode sesi tidak berlaku selain 401 (`ambilSesi()`).
- **Reset tautan Google** (tambahan setelah review): detail guru menampilkan "Akun Google: Terhubung / Belum pernah masuk dengan Google" dari `terhubung_google`, dan tombol "Reset tautan Google" (dialog konfirmasi, `POST /guru/{id}/reset-google`) hanya untuk guru yang terhubung. Backend juga mencabut semua sesi guru itu, dan dialog menyebutkannya. Setelah reset, data guru dimuat ulang sehingga tombolnya hilang.

## Keputusan absensi

Fitur diminta pemilik repo (branch `fe/absensi`, backend `be/absensi`). Kontraknya di Bagian A (A2.12, A7 "Absensi") dan B9; yang di bawah ini diputuskan saat pengerjaan:

1. Alur absen tampil di halaman yang sama (bukan dialog): 1. Lokasi, 2. Foto wajah, lalu tombol Kirim. Lokasi langsung dicari saat alur dibuka supaya sudah terbaca ketika foto selesai diambil. Tombol Kirim aktif setelah lokasi dan foto ada, juga ketika browser menghitung posisi di luar radius atau akurasinya buruk: saat itu hanya tampil peringatan, dan penolakan sebenarnya datang dari backend dengan pesannya sendiri.
2. Keterangan kenapa tombol absen tidak muncul disusun `langkahAbsen()` (`src/lib/absensi.ts`) dari `GET /absensi/hari-ini`: `terbuka` dan `hari_kerja` dari backend, sedangkan "belum buka" atau "sudah tutup" dibedakan dengan membandingkan jam di `waktu_server` dengan jam buka. Jam perangkat tidak dipakai.
3. Lokasi dibaca sekali (`getCurrentPosition`, batas tunggu 20 detik, tanpa cache) dan bisa diulang lewat Perbarui Lokasi; tidak memakai `watchPosition`.
4. Pratinjau kamera dan foto yang dikirim sama-sama dicerminkan, seperti kamera depan HP, jadi foto hasil jepretan sama dengan yang terlihat di pratinjau. Riwayatnya: awalnya hanya pratinjau yang dicerminkan sehingga foto tampak terbalik setelah diambil; lalu pencerminan dihapus dari keduanya, dan pratinjau terasa terbalik saat membidik. Sejak branch `fe/update-kamera` keduanya dicerminkan (lihat "Pratinjau dan foto kamera absensi dicerminkan"). Tombol Ambil Foto baru aktif setelah video punya gambar (`onLoadedData`), karena aliran yang baru dibuka belum punya ukuran. Aliran kamera dihentikan saat foto diambil, alur ditutup, atau halaman ditinggalkan.
5. Foto dari kamera diambil lewat kanvas (JPEG kualitas 0,85, sisi terpanjang 1280 px). Foto dari galeri dikecilkan `browser-image-compression` ke ukuran dan format yang sama (`kompresFotoAbsensi`).
6. Lokasi dan kamera butuh secure context. Di alamat `http://` selain `localhost` (misalnya `http://tkta8-fe.test` atau membuka dari HP lewat IP laptop) keduanya tidak tersedia: lokasi menampilkan pesan untuk membuka lewat https, absen masuk dan pulang menampilkan error kamera "Browser ini tidak bisa membuka kamera", sedangkan izin dan sakit (tanpa lokasi) tetap bisa dikirim dengan foto dari galeri.
7. Foto absensi ditampilkan lewat `/api/proxy/absensi/{id}/foto` dengan komponen pratinjau yang sudah ada (`BuktiTransfer`), bukan signed URL, karena backend hanya melayani pemilik dan Kepala Sekolah. Tidak ada `Permissions-Policy` yang perlu diubah; `next.config.ts` tidak disentuh.
8. `GET /absensi` mengirim baris masuk dan pulang terpisah; `kelompokkanPerHari()` menggabungkannya per tanggal. Riwayat pribadi dan detail peserta di rekap memakai komponen yang sama (`DaftarAbsensiHarian`).
9. Rekap berupa kartu per peserta (belasan orang), bukan tabel, supaya sama di HP dan desktop. Detail per hari dibuka di halaman yang sama (`?peserta=`). Koreksi hanya untuk absen masuk; pilihan status tidak memuat status saat ini.
10. Pengaturan absensi dibuat halaman sendiri `/mudarris/pengaturan/absensi` (bukan tab di `/mudarris/pengaturan`) sesuai permintaan, dengan satu tombol simpan untuk semua kunci. Peta dimuat `next/dynamic` tanpa SSR. Penanda memakai ikon SVG sendiri (`L.divIcon`) berwarna token `--primary`, karena ikon PNG bawaan Leaflet tidak ikut ter-bundle. Sebelum titik diisi, peta menampilkan Kota Semarang.
11. Mengosongkan latitude dan longitude menyimpan `absensi.lokasi = null` (absen dimatikan). Batas angka di form sama dengan validasi backend; urutan jam diperiksa di browser dan lagi di backend.
12. Tambahan setelah review (backend menambah `absensi.tanggal_mulai`): input "Tanggal mulai absensi" di bagian Hari kerja dan libur, wajib diisi. Sebelum tanggal itu halaman Absensi menampilkan "Absensi baru berlaku mulai ..." dari `tanggal_mulai` di `GET /absensi/hari-ini`, tanpa tombol absen. Keterangan tanggal libur menyebut bahwa tanggal yang sudah lewat menghapus tanda tidak hadir otomatis pada hari itu (dikerjakan backend saat disimpan; FE tidak meminta konfirmasi).
13. Menu: "Absensi" (SA, G) di grup Utama, "Rekap Absensi" (SA) di grup Sekolah, "Pengaturan Absensi" (SA) di grup Website & Pengaturan. Riwayat dibuka dari halaman Absensi, tidak punya menu sendiri.
14. Sumber foto per jenis absen (diminta pemilik repo): absen masuk dan absen pulang hanya dari kamera di halaman. Input file cadangan `capture="user"` dihapus, karena di laptop dan di browser dalam aplikasi lain atribut `capture` diabaikan sehingga foto lama dari penyimpanan bisa dipilih. Izin, sakit, dan pulang lebih awal boleh dari kamera atau galeri (`<input type="file" accept="image/*">` tanpa `capture`) untuk foto surat dokter atau surat izin. Ini tetap pembatasan di tampilan: backend menerima file gambar apa pun dan tidak bisa membedakan asal foto, dan metadata EXIF hilang karena foto dibuat ulang jadi JPEG. Node E3 flowchart A6 (Bagian A) ikut diubah menjadi "foto dari kamera atau galeri"; Bagian A di prompt backend perlu diubah sama supaya tetap identik.
15. Tampilan error kamera (`TampilanGalatKamera`, `galat-kamera.tsx`) menggantikan alur absen masuk dan pulang di halaman yang sama, bukan alamat baru, supaya Coba Lagi bisa langsung membuka kamera tanpa memuat ulang halaman. Tampilannya `HalamanKosong` seperti halaman 404 dan error, dengan ikon `CameraOff`, judul h2 (`tagJudul`) karena halaman sudah punya h1, dan jarak `px-0 py-6` (`className`) supaya sejajar dengan kartu lain. Sebab dibedakan dari nama `DOMException`: `NotAllowedError`/`SecurityError` = izin ditolak, dengan tombol Muat Ulang karena izin yang diubah di pengaturan situs baru pasti terbaca setelah halaman dimuat ulang (Safari tidak bertanya lagi di halaman yang sama); `NotFoundError`/`OverconstrainedError` = kamera tidak ditemukan; `NotReadableError` = dipakai aplikasi lain, dengan Coba Lagi; tanpa `navigator.mediaDevices` atau bukan secure context = browser tidak bisa membuka kamera; galat lain dan aliran yang tidak menghasilkan gambar dalam 10 detik = gambar kamera tidak muncul, dengan Coba Lagi. Batas 10 detik dihitung sejak browser memberi aliran, jadi lamanya menjawab dialog izin tidak ikut dihitung. Kamera tidak ditemukan dan browser tidak mendukung hanya punya tombol Batal. Di bawah tombol, guru diarahkan menghubungi Kepala Sekolah supaya absennya dicatat (Catat Absen Masuk/Pulang), dan Kepala Sekolah mendapat tautan ke Rekap Absensi untuk mencatat absennya sendiri.
16. Logika kamera dipindah dari `KameraSwafoto` ke hook `useKamera` (`use-kamera.ts`), sejajar dengan `useLokasi`, supaya `AlurAbsen` bisa mengganti seluruh alur saat kamera gagal; `KameraSwafoto` tinggal menampilkan video, pratinjau, dan tombol galeri. Di alur yang boleh galeri, kamera yang gagal hanya memunculkan `KotakPesan` berjudul sebabnya, dan Pilih dari Galeri menjadi tombol utama. Tombol galeri memakai pola `ZonaUnggah` (label berisi input `sr-only`, cincin fokus lewat `has-focus-visible`). File bertipe selain `image/*` ditolak sebelum dikompres, dengan pesan bahwa surat PDF perlu difoto dulu; tipe kosong dibiarkan sampai kompresi, dan foto yang gagal dibaca browser (file rusak atau format yang tidak dikenali) mendapat pesan untuk memilih foto lain. Selama kompresi tombolnya bertuliskan "Memproses foto..." dan nonaktif. Pratinjau memakai `object-contain` supaya foto surat tampil utuh. Petunjuk di atas foto: Sakit menyebut surat dokter, Izin dan Pulang Lebih Awal menyebut surat izin.
14. **Revisi setelah uji di HP (branch `fe/absensi-harian`, diminta pemilik repo):** riwayat sulit ditemukan, Kepala Sekolah tidak bisa mengecek absensi semua guru di satu hari, dan guru yang lupa absen padahal masuk tidak bisa diperbaiki kalau belum ada baris absen masuk. Pemilik repo memilih perbaikan oleh Kepala Sekolah, bukan guru mengajukan absen susulan sendiri, karena lokasi hari yang sudah lewat tidak bisa dibuktikan. Backend menambah `GET /absensi/harian` dan `POST /absensi/koreksi` (Bagian A disalin ulang).
15. Halaman Absensi menampilkan kartu Riwayat Terbaru: lima hari sebelum hari ini (hari ini sudah ada di kartu status), dari `GET /absensi` bulan berjalan menurut tanggal server di `GET /absensi/hari-ini`. Kalau kurang dari lima hari, bulan lalu ikut diambil. Query key-nya sama dengan halaman riwayat, jadi ikut diperbarui setelah absen. Tombol "Riwayat Saya" diganti tautan "Lihat semua riwayat" di kartu itu.
16. Rekap Absensi dibagi dua tab (`?tab=`). Harian menjadi bawaan karena yang paling sering dicek Kepala Sekolah adalah hari ini. Tanggal dipilih lewat tombol hari sebelum/berikutnya atau input tanggal (`?tanggal=`); tanggal setelah hari ini (Asia/Jakarta) diabaikan. "Belum absen" berarti belum ada baris absen masuk, termasuk hari ini sebelum jam masuk tutup dan hari lampau yang belum ditandai scheduler.
17. Di tanggal libur, bukan hari kerja, atau sebelum tanggal mulai, ringkasan diganti keterangan dan hanya peserta yang punya baris absensi yang ditampilkan, tanpa tombol Catat Absen Masuk.
18. Catat Absen Masuk memakai dialog koreksi yang sama: pilihan status hanya hadir atau terlambat (sejak nomor 24 juga izin dan sakit), catatan wajib, jam tidak dicatat. Absen masuk berstatus hadir/terlambat tanpa `waktu` tampil "Tanpa jam" di kartu harian dan riwayat. Dialog sekarang menghitung ulang pilihan status awal setiap dibuka; sebelumnya pilihan awal diambil saat komponen pertama kali dirender, sehingga membuka dialog lagi setelah satu koreksi bisa mengirim status yang sama dan ditolak backend.
19. `KartuAbsensiHarian` dipisah dari `DaftarAbsensiHarian` supaya kartu yang sama dipakai riwayat, detail rekap bulanan, dan tab Harian.
20. Ditemukan saat uji: Kepala Sekolah yang belum absen setelah jam tutup mendapat pesan "Hubungi Kepala Sekolah kalau perlu koreksi". `langkahAbsen()` sekarang menerima peran, dan Kepala Sekolah diarahkan ke Rekap Absensi.

Pengecekan revisi ini: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser (panel browser Claude, backend lokal branch `be/absensi-harian`, masuk sebagai Kepala Sekolah, data uji absensi 5–15 Oktober tanpa foto ditambahkan langsung ke database lokal): Riwayat Terbaru menampilkan lima hari dan melewati hari tanpa absensi; tab Harian untuk hari ini, tanggal sebelumnya lewat tombol dan input tanggal, hari Minggu (keterangan bukan hari kerja tanpa daftar), dan `?tanggal=` di masa depan (kembali ke hari ini); Catat Absen Masuk dengan catatan kosong (ditolak di form) lalu tersimpan sebagai Terlambat (201, "Tanpa jam", catatan koreksi tampil, tombol berganti Koreksi Status); koreksi ke Hadir lalu dialog dibuka lagi (pilihan Terlambat dan Tidak Hadir, nomor 18); tab Bulanan dengan detail per hari; tampilan HP 375 px untuk halaman Absensi dan tab Harian. Console tanpa error dari halaman absensi. Belum diuji: Catat Absen Masuk yang ditolak backend (misalnya peserta nonaktif), dan HP sungguhan.

21. **Lupa absen pulang (branch `fe/absensi-pulang`, diminta pemilik repo):** dicatat Kepala Sekolah lewat `POST /absensi/koreksi` jenis `pulang` (tanpa status, catatan wajib), sama seperti lupa absen masuk; guru tidak absen pulang susulan sendiri. Tombol Catat Absen Pulang muncul untuk peserta dengan absen masuk hadir atau terlambat tanpa absen pulang, di tab Harian dan di detail per hari tab Bulanan, karena di tab Bulanan Kepala Sekolah melihat jumlah "Tidak absen pulang". Ringkasan tab Harian ditambah kotak "Belum absen pulang".
22. Tombol koreksi dan catat untuk satu peserta di satu hari disatukan di `AksiKoreksiHarian` (dipakai kedua tab), dan `DaftarAbsensiHarian` meneruskan satu hari utuh ke `aksi`. Dialog koreksi punya tiga mode: koreksi status, catat masuk, catat pulang; mode pulang tanpa pilihan status.
23. "Tanpa jam" sekarang ditentukan dari `dikoreksi_at` (absensi tanpa jam yang bukan tidak hadir), supaya berlaku juga untuk absen pulang yang tidak punya status. Catatan absen pulang tampil sebagai "Absen pulang dicatat oleh ...".

Pengecekan Catat Absen Pulang: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser (backend lokal branch `be/absensi-pulang`, masuk sebagai Kepala Sekolah, data uji yang sama): tab Harian 8 Oktober menampilkan "Belum absen pulang 1" dan tombol Catat Absen Pulang untuk timothy; dialog tanpa pilihan status, catatan kosong ditolak di form, lalu tersimpan (201): Pulang "Tanpa jam", catatan "Absen pulang dicatat oleh ...", ringkasan kembali 0, tombol hilang. Tab Bulanan: "Tidak absen pulang" timothy turun dari 3 ke 2, lalu ke 1 setelah Catat Absen Pulang dari detail per hari (15 Oktober). Tampilan 375 px tab Harian dengan lima kotak ringkasan tanpa elemen melebar. Uji ulang setelah merge, di `main` (backend 898 test lulus): penolakan backend tampil di dialog. Dialog Catat Absen Pulang untuk Nafi 14 Oktober dibuka di tab pertama, absen pulang yang sama dicatat dulu dari tab kedua, lalu Simpan di tab pertama membalas 422 dan dialog menampilkan "Absen pulang Nafi tanggal 14 Oktober 2026 sudah tercatat." tanpa menutup. Data di tab pertama baru diperbarui saat dibuka ulang atau pada pengambilan ulang berikutnya. Tab Bulanan ikut berubah ("Tidak absen pulang" Nafi menjadi 0), dan halaman Absensi di hari Sabtu menampilkan "bukan hari kerja". Belum diuji: HP sungguhan.

24. **Izin, sakit, pulang lebih awal, notifikasi, dan rekap 1–3 bulan (branch `fe/absensi-lanjutan`, diminta pemilik repo):** backend `be/absensi-lanjutan` menambah status `izin` dan `sakit`, kolom `keterangan` dan `pulang_awal`, `pulang.boleh_lebih_awal` di `GET /absensi/hari-ini`, dua jenis notifikasi, dan `jumlah_bulan` di riwayat, rekap, dan ekspor (Bagian A disalin ulang). Keputusan pemilik repo: izin/sakit tanpa lokasi, foto dan keterangan wajib; pulang lebih awal tanpa persetujuan dengan alasan wajib; rentang rekap 1, 2, atau 3 bulan.
25. Alur absen (`AlurAbsen`) punya empat mode: absen masuk, absen pulang, pulang lebih awal (lokasi, alasan, foto), dan izin atau sakit (pilihan Sakit/Izin dengan `KolomRadio`, keterangan, foto; lokasi tidak dicari sama sekali sehingga guru di rumah tidak dimintai izin lokasi). Tombol Izin atau Sakit hanya ada saat absen masuk terbuka; tombol Pulang Lebih Awal mengikuti `pulang.boleh_lebih_awal` dari backend. Tombol kirim baru aktif setelah alasan atau keterangan terisi.
26. `langkahAbsen()` menganggap peserta sudah masuk hanya kalau statusnya hadir atau terlambat; hari izin atau sakit menampilkan "Hari ini Anda tercatat izin, jadi tidak perlu absen pulang." dan baris pulang ditulis "Tidak perlu" (kartu status dan kartu harian).
27. Keterangan dari peserta tampil sebagai "Keterangan izin/sakit: ..." atau "Alasan pulang lebih awal: ...", terpisah dari catatan koreksi Kepala Sekolah. Absen pulang lebih awal diberi badge "Lebih awal" di kartu status dan "Pulang lebih awal" di kartu harian; di Riwayat Terbaru jam pulangnya diberi "(lebih awal)".
28. Warna status: izin `proses`, sakit `netral`. Ringkasan tab Harian sekarang tujuh kotak (Hadir, Terlambat, Izin, Sakit, Tidak hadir, Belum absen, Belum absen pulang). Ringkasan riwayat pribadi ikut menampilkan Izin dan Sakit karena memakai `OPSI_STATUS_ABSENSI`.
29. Rentang rekap dipilih lewat select di sebelah pemilih bulan (`?rentang=1|2|3`, bawaan 1) dan berarti N bulan yang berakhir di bulan terpilih. Detail per hari dan nama berkas ekspor mengikuti rentang (`rekap-absensi-YYYY-MM-sampai-YYYY-MM.xlsx` atau `.pdf` sejak revisi R4, sama dengan backend).
30. Notifikasi `absensi_tercatat` (ikon `MapPinCheck`, sukses) dan `absensi_dikoreksi` (ikon `CalendarCheck`, proses) ditambahkan ke `TAMPILAN_NOTIFIKASI`; tidak ada perubahan lain karena daftar notifikasi sudah membuka `url` dari backend.

Pengecekan nomor 24–30: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser (backend lokal branch `be/absensi-lanjutan`, migration sudah dijalankan). Karena hari uji Sabtu, `absensi.hari_kerja` sementara ditambah Sabtu dan jam masuk tutup sementara 23:00, lalu dikembalikan ke `[1,2,3,4,5]` dan 09:30/10:15/12:00 setelah uji; baris uji hari itu, fotonya, dan notifikasinya dihapus.
- Sebagai guru (Nafi): Izin atau Sakit (tanpa langkah lokasi, kamera tidak ada lalu foto lewat input file, tombol kirim nonaktif sebelum foto), tersimpan 201 sebagai Izin dengan keterangan; halaman menampilkan tidak perlu absen pulang; notifikasi "Izin tercatat" muncul di lonceng dan membuka riwayat dengan keterangan izin. Pulang Lebih Awal (absen masuk hadir disiapkan langsung di database; lokasi tiruan lewat `navigator.geolocation` karena panel browser menolak izin lokasi): tombol muncul sebelum jam pulang buka, tombol kirim nonaktif tanpa alasan, tersimpan 201, riwayat menampilkan badge dan alasan.
- Sebagai Kepala Sekolah: Koreksi Status menawarkan Hadir, Izin, Sakit, Tidak Hadir (tanpa status sekarang); koreksi Nafi 7 Oktober ke Izin tersimpan dan notifikasi `absensi_dikoreksi` terkirim ke Nafi (dicek di database). Catat Absen Masuk menawarkan Hadir, Terlambat, Izin, Sakit; Sakit untuk Syafira 9 Oktober tersimpan, pulang tertulis "Tidak perlu" tanpa tombol Catat Absen Pulang. Tab Bulanan rentang 3 bulan: kolom Izin dan Sakit, detail "Agustus 2026 – Oktober 2026", ekspor (dicek lewat fetch tanpa mengunduh) 200 dengan kolom baru dan nama berkas rentang.
- Belum diuji: Absen Masuk biasa dan Absen Pulang biasa setelah perubahan alur (alurnya tetap sama, dicek lewat typecheck), HP sungguhan.

Uji di browser (Chrome headless lewat skrip di luar repo, viewport HP 390 px, backend lokal): absen masuk sah dengan lokasi dan kamera tiruan (201, status terlambat pukul 08:39), Ambil Ulang, penolakan di luar area (peringatan di browser dan pesan backend 857 m), izin lokasi ditolak, kamera tidak tersedia lalu foto 3000×4000 lewat input file, riwayat, rekap dengan detail dan dialog koreksi (catatan wajib), pengaturan (ketuk peta, geser penanda, input manual, simpan, jam tidak urut ditolak di form), dan guru yang membuka rekap atau pengaturan diarahkan ke beranda. Uji ini menemukan tombol Ambil Foto yang aktif sebelum kamera siap (nomor 4). Yang belum diuji: HP sungguhan (GPS, kamera depan, Safari iOS, dialog izin asli), unduh CSV dari tombol di browser (endpoint-nya diuji lewat curl), dan absen pulang sampai tersimpan dari browser.

## Keputusan hak akses guru dan status murid

Kontrak lengkap ada di `docs/kontrak-api-fitur-baru.md` (salinan dari backend). Desain di A2.13, A2.14, A6, dan A7.

- **Sumber izin**: `user.izin` dari `GET /auth/me` (izin efektif per modul, `null` kalau tidak punya). `useSession()` tidak lagi punya `bisaKelolaKeuangan`; semua cek lewat `punyaIzin(sesi, modul, level)` di `src/lib/auth/role.ts`. SA selalu lolos, `kelola` mencakup `lihat`.
- **Menu**: `ItemMenu.izin` berisi `[modul, level]`. Item tampil kalau role ada di `roles`, atau user guru dengan izin itu. Menu baru: Alumni (grup Akademik) dan Hak Akses Guru (grup Sekolah, SA).
- **Penjaga halaman**: setiap halaman yang butuh izin memanggil `wajibAkses((sesi) => punyaIzin(...))` di server, jadi guru tanpa izin yang membuka alamat langsung diarahkan ke `/mudarris` dengan toast. Halaman yang bisa dibuka dengan `lihat` menyembunyikan tombol aksi atau menonaktifkan form (`<fieldset disabled>` di CMS).
- **Izin dicabut di tengah sesi**: backend langsung membalas 403 `FORBIDDEN` dengan pesan izin yang perlu diminta. `providers.tsx` meng-invalidate `['me']` pada setiap `FORBIDDEN`, sehingga menu dan tombol menyesuaikan tanpa muat ulang. `GalatMuat` menampilkan pesan backend dengan tautan ke beranda.
- **Hak Akses Guru**: satu halaman SA berisi tabel guru aktif dan dialog per guru. Dialog menampilkan setiap modul dengan pilihan Tidak ada / Lihat / Kelola dan tombol preset. Simpan mengirim seluruh isian (`PUT /guru/{id}/izin`); preset langsung diterapkan (`POST /guru/{id}/izin/preset`). Daftar modul dan preset dibaca dari `GET /izin`, tidak ditulis ulang di FE selain label.
- **Status murid**: Ubah Status memakai satu dialog untuk satu murid, murid terpilih, dan Luluskan Kelas. Isian menyesuaikan status (tahun lulus wajib untuk lulus, sekolah tujuan untuk pindah). Pesan hasil dari backend ditampilkan apa adanya.
- **Import murid**: wizard tanpa state di server. File yang sama dikirim dua kali (pratinjau lalu simpan) dan diperiksa ulang oleh backend. Laporan baris gagal dibuat di browser sebagai CSV (kolom template + `alasan`, BOM UTF-8) sehingga bisa diperbaiki lalu diunggah ulang.
- **Wali dengan anak tidak aktif**: pemilih anak dan kartu anak menampilkan badge Lulus/Pindah/Keluar dari `user.wali_murid.anak[].status`. Data anak tetap bisa dibuka untuk tagihan lama dan rapor.
- **Belum diuji di browser**: semua perubahan ini. Pemilik repo memeriksa tampilan sendiri.

## Keputusan tampilan error

Diminta pemilik repo: tampilan error yang membedakan masalah sambungan internet, server sekolah, dan halaman itu sendiri.

- **Jenis error** ditebak `HalamanGalat` (`src/components/shared/halaman-galat.tsx`) dari yang terlihat di browser, berurutan: perangkat offline (`navigator.onLine === false`) → "Masalah sambungan"; `error.name === "ChunkLoadError"` (file JavaScript halaman gagal diunduh, nama yang sama di webpack dan Turbopack) → "Masalah sambungan" dengan judul "Sebagian halaman gagal diunduh"; ada `error.digest` (error dilempar di server, termasuk data backend yang gagal diambil; di produksi pesannya disembunyikan Next.js) → "Masalah di server sekolah"; selain itu error saat halaman dijalankan di browser → "Masalah di halaman ini". Error dari backend dan dari server Next.js tidak bisa dibedakan di browser, karena keduanya hanya tiba sebagai digest.
- **Tombol**: Muat Ulang memakai `retry()` untuk error server dan halaman, dan muat ulang penuh (`location.reload()`) untuk masalah sambungan, karena file JavaScript yang gagal diunduh tidak ikut diambil ulang oleh `retry()`. Kembali ke Beranda hanya untuk error halaman di dalam layout (publik ke `/`, dashboard ke beranda sesi). Error di layout tidak memakainya karena beranda memakai layout yang sama.
- **Saat offline** isi halaman error berganti ke "Perangkat Anda tidak tersambung ke internet", dan halaman dimuat ulang sendiri begitu event `online` datang. Listener `online` dipasang di `subscribe` milik `useSyncExternalStore`, bukan di `useEffect`: render ulang dari event yang sama melepas listener efek sebelum sempat dipanggil (ditemukan saat uji).
- **Info untuk dilaporkan**: error server menampilkan kode kejadian (digest), sama dengan yang tercatat di log server Next.js. Error halaman punya `<details>` "Detail untuk dilaporkan" berisi nama dan pesan error. Masalah sambungan tanpa detail.
- **Tampilan**: `HalamanKosong` (`src/components/shared/halaman-kosong.tsx`, bisa dipakai Server dan Client Component) menjadi satu tampilan untuk error dan 404. `HalamanGalat` hanya menentukan isi dan tombolnya. Di dalam layout publik dan dashboard: perisai berputar dengan ikon masalah di tengah dan bintang berkelip, di samping pesan. Dengan prop `penuh` (error di layout `src/app/error.tsx`, `global-error.tsx`, dan 404 root `src/app/not-found.tsx`): satu layar seperti halaman masuk, yaitu panel hijau dengan pola geometri, bintang, dan `OrbitLogo` berisi ikon masalah, di kiri pada desktop dan sebagai pita bertepi gelombang di atas pada HP. Ikon: `WifiOff`, `CloudOff`, `ServerCrash`, `FileExclamationPoint` untuk error, `FileQuestionMark` untuk 404.
- **404**: keempat halaman (`src/app/not-found.tsx`, `src/app/(public)/not-found.tsx`, `src/app/dashboard/not-found.tsx`, `src/app/mudarris/not-found.tsx`) memakai `HalamanKosong` dengan label "404". Teks dan tujuan tautannya tidak berubah. Tautan beranda diberi ikon rumah, sama dengan tombol Kembali ke Beranda di halaman error dan `GalatMuat`. 404 root tampil satu layar karena alamat di luar layout publik dan dashboard tidak punya navbar atau menu; tiga lainnya tampil di dalam layoutnya.
- **`global-error.tsx`** (baru) menggantikan root layout kalau layout itu sendiri gagal, jadi menulis `<html>`, `<body>`, `<title>`, `globals.css`, dan kelas font sendiri. Definisi font dipindah dari `layout.tsx` ke `src/app/fonts.ts` (`KELAS_FONT`), sesuai anjuran "font definitions file" di dokumentasi Next.js. Tanpa variabel `--font-andika` dan `--font-baloo`, seluruh deklarasi `font-family` tidak berlaku dan teks tampil serif (ditemukan saat uji).
- **Pemberitahuan offline** (`PantauSambungan`, dipasang di `Providers`): toast peringatan selama offline (tidak hilang sendiri), lalu "Sambungan internet kembali" saat tersambung lagi. React Query menunda query dan mutation selama offline (`networkMode: "online"`), bukan menganggapnya gagal, jadi tanpa toast ini halaman hanya terlihat memuat terus.
- **`pesanError()`**: error yang bukan `ApiError` (fetch putus) menampilkan "Perangkat Anda sedang tidak tersambung ke internet. ..." kalau perangkat offline; selain itu tetap "Server sekolah sedang tidak bisa dihubungi. ...". Berlaku untuk toast dan `GalatMuat` di seluruh aplikasi. `sedangOffline()` memeriksa `navigator.onLine === false`, karena di server (Node.js) `navigator.onLine` tidak ada.
- **Batas**: pindah halaman saat offline tidak menampilkan halaman ini. Next.js 16 mengganti navigasi yang RSC-nya gagal diambil dengan navigasi browser biasa (`client/components/router-reducer/fetch-server-response.js`), jadi yang tampil halaman offline bawaan browser. Penanganan offline Next.js (`experimental.useOffline`) tidak diaktifkan karena masih eksperimental.

## Keputusan revisi sekolah R1 (menunggu review)

Revisi 3 dari sekolah: murid baru tidak tersimpan. Di lokal alur tambah murid berjalan; yang diperbaiki adalah penolakan server yang mudah terlewat di layar.

- **Fokus ke isian yang ditolak server**: `terapkanErrorValidasi()` memberi fokus ke field pertama yang ditolak (`shouldFocus` milik react-hook-form), sama dengan perilaku validasi di browser. Sebelumnya pesan hanya dipasang di bawah isiannya. Di formulir murid tombol Simpan ada di bawah, sedangkan NISN ada jauh di atas, jadi penolakan "NISN sudah digunakan." tidak terlihat dan tidak ada toast. Berlaku untuk semua form yang memakai fungsi ini. Isian tanpa elemen input (radio, zona unggah) tidak bisa diberi fokus; pesannya tetap tampil di tempatnya.
- **Pesan gagal yang menetap di formulir murid**: kegagalan selain validasi (server tidak terjangkau, 500, 413) ditampilkan `KotakPesan` di atas tombol Simpan lewat `errors.root`, bukan toast. Pesan hilang saat Simpan ditekan lagi. Form lain tetap memakai toast.
- **Pesan untuk HTTP 413**: balasan 413 yang bukan JSON (ditolak web server sebelum sampai ke backend) menampilkan "File yang dikirim terlalu besar untuk server sekolah. Pilih file yang lebih kecil, lalu coba lagi.", bukan "Server sekolah sedang tidak bisa dihubungi.".
- Tombol "Import Data Alumni" di halaman Alumni sudah ada sejak `fe/hak-akses-status-murid`; tidak ada tombol tambah baru.

## Keputusan revisi sekolah R2 (menunggu review)

Revisi 1, 4, dan 6 dari sekolah. Menggantikan keputusan F6-5 dan F6-6 (rapor untuk wali) serta langkah Dokumen di form PPDB.

- **PPDB tanpa unggahan**: form pendaftaran tinggal tiga langkah (Data anak, Orang tua, Periksa) dan dikirim sebagai JSON. `BerkasDibawa` (`src/components/features/ppdb/berkas-dibawa.tsx`) menampilkan berkas yang dibawa ke sekolah (akta kelahiran anak, Kartu Keluarga, pas foto anak) di langkah Periksa, di bukti pendaftaran publik, dan di detail pendaftaran selama statusnya `diajukan`. Rincian seperti jumlah fotokopi atau ukuran pas foto tidak ditulis di kode; sekolah mengisinya di info PPDB (`/mudarris/pengaturan?tab=ppdb`).
- **Istilah "berkas"**: status `diverifikasi` berlabel "Berkas diverifikasi", tab pendaftar "Berkas OK", tombol Kepala Sekolah "Berkas Sudah Sesuai". Artinya berkas sudah diterima dan dicek di sekolah, bukan dibaca dari unggahan.
- **Rapor tertutup untuk wali murid**: `/dashboard/rapor` dan `/dashboard/rapor/[id]` dihapus, menu Rapor hanya untuk guru dan Kepala Sekolah, kartu rapor di beranda wali dihapus. `DetailRapor` hanya dipakai staff, jadi cabang `isWali` dan kotak "Rapor ini belum bisa dibuka" dibuang. `TombolPdfRapor` tinggal pratinjau di tab baru.
- **Notifikasi rapor terbit lama**: notifikasi yang tersimpan sebelum revisi ini masih menaut ke `/dashboard/rapor/{id}`. `src/proxy.ts` mengarahkan alamat itu ke `/dashboard`. Jenis `rapor_terbit` tetap ada di `TAMPILAN_NOTIFIKASI` karena backend masih mengirim baris lamanya.
- **Contoh tagihan sekali bayar**: "uang pangkal" diganti "uang pendidikan" di teks kosong jenis tagihan.

## Keputusan revisi sekolah R3 (menunggu review)

Revisi 5 dari sekolah: pembayaran hanya tunai, boleh dicicil, wali kelas ikut mencatat. Menggantikan alur unggah bukti transfer dan verifikasi.

- **Wali murid tidak membayar lewat aplikasi**: form unggah bukti dan daftar rekening sekolah dihapus. Detail tagihan wali menampilkan sisa, keterangan bahwa pembayaran tunai di sekolah dan boleh dicicil, serta riwayat pembayaran dengan kwitansi. Kartu tagihan di beranda wali: tombol "Bayar Sekarang" menjadi "Lihat Tagihan", ditambah "Riwayat Pembayaran".
- **Catat Pembayaran**: dialog berisi jumlah (bawaan sisa tagihan, boleh dikurangi untuk cicilan) dan tanggal bayar. Batas jumlah dicek di browser dan diulang backend. Pesan suksesnya dari backend, yang menyebut sisa atau lunas.
- **Wali kelas**: sesi (`kelas_diampu`) tidak membedakan wali kelas dan guru pendamping. Untuk guru tanpa izin kelola keuangan, `DetailTagihan` membaca `GET /kelas/{id}` kelas murid itu dan membandingkan `wali_kelas.id` dengan `guru.id` di sesi; hanya wali kelas yang mendapat tombol Catat Pembayaran. Ia tidak mendapat Ubah Tagihan, Batalkan, atau menu Pembayaran. Otorisasi tetap di backend.
- **Batalkan Pembayaran**: tombol di tiap pembayaran `diterima` pada riwayat di detail tagihan, hanya untuk Kepala Sekolah, dengan alasan wajib. Pembayaran yang dibatalkan tetap tampil dengan alasan dan pembatalnya.
- **Sisa di tampilan**: tabel tagihan staff mendapat kolom Sisa; kartu tagihan wali, tagihan di detail murid, dan daftar tunggakan menampilkan sisa. Label status `belum_bayar` menjadi "Belum lunas" karena tagihan yang baru dicicil juga berstatus itu.
- **Halaman Pembayaran staff**: tinggal satu tabel semua pembayaran; tab antrean verifikasi dihapus. Saringan status: diterima, dibatalkan, ditolak (yang terakhir hanya ada di riwayat lama).
- **Batalkan Tagihan** disembunyikan kalau tagihan sudah punya pembayaran diterima, karena backend menolaknya.
- **Kwitansi untuk guru**: tombol Unduh Kwitansi tampil untuk semua yang bisa membuka detail tagihan, termasuk guru pengampu kelas, mengikuti backend.
- **Beranda**: kartu "Pembayaran menunggu verifikasi" (Kepala Sekolah) dan "Verifikasi Pembayaran" (guru berizin keuangan) dihapus.
- **Pengaturan**: tab Rekening dihapus; tab bawaan Kepala Sekolah menjadi Tagihan.
- **Riwayat transfer lama** tetap tampil apa adanya (bukti, bank, nama pengirim, alasan penolakan). `BuktiTransfer` dipertahankan, juga dipakai foto absensi. Label dan ikon untuk `menunggu_verifikasi`, `menunggu`, `ditolak`, `transfer`, `pembayaran_masuk`, dan `pembayaran_ditolak` tetap ada karena tipenya masih dikirim backend.
- Templat pengumuman tunggakan menyebut pembayaran tunai di sekolah.

## Keputusan revisi sekolah R4 (menunggu review)

Revisi 7 dan 8 dari sekolah.

- **Ekspor rekap**: tombol "Unduh CSV" diganti "Unduh Excel" dan "Unduh PDF". Nama berkas sama dengan backend (`rekap-absensi-YYYY-MM.xlsx`, `rekap-absensi-YYYY-MM-sampai-YYYY-MM.pdf`). Saat satu sedang disiapkan, keduanya nonaktif.
- **Lampiran koreksi**: dialog Koreksi Status, Catat Absen Masuk, dan Catat Absen Pulang memakai `ZonaUnggah` (satu foto atau PDF, gambar dikompres di browser). Koreksi dan pencatatan selalu dikirim multipart karena `api.json` hanya mencatat body multipart. Error backend di `lampiran` dipasang ke kolomnya. Catatan koreksi di kartu absensi diberi tautan "Buka lampiran (PDF/Gambar)" ke signed URL, buka di tab baru.
- **Beri akses susulan** ada di tab Harian, bukan Bulanan: tombol hanya tampil kalau backend menyatakan `bisa_beri_susulan` untuk tanggal itu, untuk Kepala Sekolah, dan bukan untuk dirinya sendiri. Satu tombol per jenis: masuk (belum absen masuk, atau tidak hadir otomatis: `tidak_hadir` tanpa waktu, foto, dan koreksi, sama dengan backend) dan pulang (belum absen pulang dan bukan izin/sakit), masing-masing kalau belum ada akses yang belum dipakai. Dialognya `DialogKonfirmasi` dengan alasan wajib. Akses yang sudah ada tampil di kartu peserta beserta keadaannya; yang belum dipakai bisa dicabut.
- **Absen susulan peserta**: kartu akses di `/mudarris/absensi` di bawah kartu status, dengan tombol "Absen Masuk Susulan"/"Absen Pulang Susulan". Alurnya hanya kamera depan (tanpa galeri dan tanpa lokasi), memakai `useKamera`, `KameraSwafoto`, dan `TampilanGalatKamera` yang sudah ada. Alur ditutup kalau aksesnya hilang dari status hari ini (dipakai atau kedaluwarsa).
- **Penanda "Susulan"** di kartu status hari ini dan kartu absensi harian (riwayat dan rekap).
- Notifikasi `absensi_susulan_diberikan`: ikon `CalendarPlus`, nada menunggu.

## Keputusan revisi sekolah R5 (menunggu review)

- Absensi murid ada di detail kelas `/mudarris/kelas/[id]` sebagai tab Absensi dan Rekap Absensi, tanpa menu baru. Tab hanya muncul untuk Kepala Sekolah dan untuk guru yang `guru.id`-nya sama dengan wali kelas atau guru pendamping kelas itu di tahun ajaran aktif; guru berizin data murid yang membuka kelas lain hanya melihat tab Murid. Otorisasi tetap di backend.
- Isian harian: satu baris per murid dengan empat tombol status (Hadir, Izin, Sakit, Alpa; target sentuh 44 px) dan kolom keterangan yang muncul untuk selain hadir. Murid yang belum dicatat diisi hadir. Satu tombol Simpan Absensi untuk semua murid. Tanggal yang tidak bisa dicatat menampilkan alasan dari backend dan isiannya terkunci.
- Pemilih tanggal (`PilihTanggal`, `useTanggalDipilih`) dan bulan (`PilihBulan`) dipakai ulang dari rekap absensi guru.

## Keputusan revisi sekolah R6 (menunggu review)

- Tombol "Unduh Rapor <kelas> (PDF)" di halaman rapor guru, muncul setelah ada minimal satu rapor terbit di kelas dan semester terpilih. Kepala Sekolah mendapatkannya di tab Semua Rapor saat saringan kelas dan semester dipilih (dan di Kelas Saya kalau ia mengampu kelas). File diunduh, bukan dibuka di tab baru, karena untuk dicetak.
- Template kertas rapor menunggu contoh dari sekolah; tampilan PDF ditentukan backend.

## Keputusan revisi sekolah R7 (menunggu review)

- `output: "standalone"` di `next.config.ts`; image `tkta8-fe` hanya membawa `.next/standalone`, `.next/static`, dan `public`, berjalan sebagai user `node` di `127.0.0.1:3000`.
- `BE_API_URL` dan `NEXT_PUBLIC_GOOGLE_CLIENT_ID` adalah build arg karena dibaca saat build (`next.config.ts` dan bundle browser). `BE_API_URL` juga diberikan saat berjalan. Mengubah salah satunya berarti build ulang image.
- `.env*` tidak masuk image (`.dockerignore`); nilainya datang dari `deploy/.env` backend.
- Service `fe` ada di `deploy/compose.yaml` backend dengan jaringan host, supaya `BE_API_URL` yang dibuka browser juga terjangkau dari server FE. Langkah pindah dan rollback di `docs/docker.md` backend.

## Keputusan pemilik repo atas pertanyaan R3–R6 (menunggu review)

Jawaban pemilik repo atas pertanyaan terbuka di laporan R3 sampai R6, sekarang keputusan final:

1. Guru pendamping tidak mencatat pembayaran. Tidak ada perubahan kode: tombol Catat Pembayaran tetap hanya untuk petugas keuangan dan wali kelas murid itu.
2. Wali murid mendapat notifikasi `pembayaran_dibatalkan` saat Kepala Sekolah membatalkan pembayaran. Ikon `Undo2` dengan nada bahaya (sama dengan pembayaran ditolak); tautannya ke detail tagihan.
3. Baris `keuangan.rekening` dihapus dari tabel pengaturan oleh migration backend. FE sudah tidak memakainya sejak R3.
4. Akses absen susulan hanya diberikan Kepala Sekolah, tidak ikut izin `laporan_absensi`. Tidak ada perubahan kode.
5. Angka 0 di ekspor laporan keuangan diperbaiki di backend; FE tidak berubah.
6. Absensi murid mengikuti hari sekolah dan libur tiap kelas, bukan hari kerja dan tanggal libur absensi guru. Pengaturannya ada di tab baru **Hari Sekolah** di detail kelas, di antara tab Absensi dan Rekap Absensi:
   - Hari sekolah mingguan: tombol hari seperti di Pengaturan Absensi, minimal satu hari, tombol Simpan Hari Sekolah aktif saat ada perubahan, dan peringatan sebelum meninggalkan halaman kalau belum disimpan.
   - Tanggal libur: form tanggal mulai, tanggal selesai (kosong = satu hari), dan keterangan, lalu daftar libur dengan tombol Hapus (dialog konfirmasi). Penolakan backend (di luar tahun ajaran, bertumpuk) tampil di bawah form.
   - Kepala Sekolah dan wali kelas bisa mengubah (`bisa_diatur` dari backend); guru pendamping melihat isian yang dinonaktifkan dan keterangan siapa yang bisa mengubah.
   - Setiap perubahan memuat ulang semua data absensi kelas itu (`queryKeys.absensiMurid.semua`), karena tanggal yang bisa dicatat dan isi rekap ikut berubah.
   - Halaman menjelaskan bahwa absensi pada tanggal yang kemudian dijadikan libur atau bukan hari sekolah tetap tersimpan, tetapi tidak dihitung di rekap.
   - Deretan empat tab dibungkus `overflow-x-auto` (pola yang sama dengan halaman Pengaturan) supaya tidak melebar di layar HP.

## Keputusan jam absensi per hari (menunggu review)

Backend `be/jam-absensi` menambah kunci `absensi.jam_khusus` (jam masuk dan jam pulang untuk hari kerja tertentu, berlaku tetap setiap minggu) dan absensi harian di ekspor rekap. Bagian A disalin ulang; B4 dan B9 diperbarui.

1. Pengaturan Absensi: bagian "Jam absen" dipindah ke `BagianJamAbsen` (`bagian-jam-absen.tsx`) supaya form utama tidak melewati 250 baris. Di bawah jam bawaan ada "Jam per hari": satu kartu per hari kerja (urut Senin–Minggu, mengikuti pilihan hari kerja di bawahnya secara langsung) dengan pilihan Pakai jam bawaan atau Jam khusus (`KolomRadio`). Pakai jam bawaan menampilkan jam bawaan sebagai teks; Jam khusus menampilkan isian jam masuk dan pulang hari itu, diisi awal dari jam bawaan.
2. Form menyimpan jam khusus di `jam_khusus` (`useFieldArray`), selalu urut nomor hari: pilihan Jam khusus disisipkan di posisinya, bukan ditambahkan di akhir. Backend memeriksa urutan jam setelah daftar diurutkan per hari, jadi dengan urutan yang sama nomor di kunci error `absensi.jam_khusus.<n>.jam_masuk` atau `.jam_pulang` menunjuk baris form yang benar (`fieldUntukGalat()`); error `.hari` dipasang di Hari kerja.
3. Urutan jam (buka, batas terlambat, tutup; pulang tutup setelah buka) diperiksa di browser dengan `denganUrutanJam()` yang sama untuk jam bawaan dan setiap jam khusus, dan diperiksa lagi di backend.
4. Melepas hari dari Hari kerja ikut melepas jam khusus hari itu (`setValue` di tombol hari), karena backend menolak jam khusus untuk hari yang bukan hari kerja.
5. Halaman Absensi tidak diubah: kartu status sudah menampilkan `masuk.buka`–`masuk.tutup`, batas terlambat, dan jam pulang dari `GET /absensi/hari-ini`, yang sekarang berisi jam hari itu. `langkahAbsen()` juga sudah membandingkan jam server dengan jam dari respons itu.
6. Rekap Absensi tab Bulanan tidak diubah: detail per hari (Lihat per Hari) sudah menampilkan jam masuk dan jam pulang tiap hari, termasuk "Tanpa jam". Unduh Excel dan Unduh PDF tetap memanggil endpoint yang sama; isinya (sheet Harian, bagian harian per peserta) dibuat backend. Setelah review, backend menulis juga hari kerja yang belum datang (berisi "-") dan tanggal lain yang punya absensi (keterangannya menyebut sebabnya), dan tanggal di Excel menjadi sel tanggal `DD/MM/YYYY`; Bagian A disalin ulang, kode FE tidak berubah.
## Audit AI-slop (menunggu review)

Acuan: Bagian C, B8, dan sebagai rujukan tambahan `antislop.md` dan `GUIDE.md` dari repo miqdadbadjuber/anti-slop (dibaca sebagai data di folder sementara, tidak dipasang dan tidak disalin). Aturan rujukan yang bertentangan dengan B8/B1 tidak dipakai: ikon lucide (B1), tanpa mode gelap (B8), ornamen bintang dan gerak (B8). Urutan dari yang paling terlihat pengguna.

Diperbaiki:

1. `beranda-kepala-sekolah.tsx` (`KeuanganBulanIni`): bulan tanpa tagihan yang jatuh tempo menampilkan Rp 0, batang kosong, "0% lunas", dan Terbayar/Belum terbayar Rp 0, yaitu angka tanpa makna. Sekarang `EmptyState` ringkas "Belum ada tagihan yang jatuh tempo bulan ini.", sama dengan beranda guru.
2. Label tombol generik: "Simpan" keterangan foto (`kelola-foto.tsx`) menjadi "Simpan Keterangan", "Tambah" tanggal libur (`daftar-tanggal-libur.tsx`) menjadi "Tambah Tanggal", aksi dialog kenaikan kelas (`wizard-kenaikan.tsx`) menjadi "Simpan Kenaikan Kelas".
3. Komentar yang tidak sesuai kode: `dialog-konfirmasi.tsx` menyebut "tolak pendaftaran guru" (fitur sudah dihapus), `form-info-wali.tsx` menyebut kunci error "items.beranda.info_wali.<field>" padahal backend tidak memakai awalan `items.`.
4. Kode mati: tipe `AnakWali` dan `LaporanTunggakan` (`types/domain.ts`), `DashboardWali` (`lib/api/dashboard.ts`), dan `formatTanggalPendek` (`lib/format.ts`) tidak dipakai di mana pun.
5. `check:slop` mendapat tiga pola: pesan error generik ("terjadi kesalahan", "something went wrong", "oops"), label tombol generik ("Submit", "Get Started", "Learn More", "Click here", "Klik di sini"), dan komentar banner (`// ====`, `/* ----`). Ketiganya nol temuan di kode sekarang dan diuji dengan file sementara.

Diusulkan, tidak dikerjakan:

6. Bug: `pesanErrorPengaturan()` (`lib/api/pengaturan-dashboard.ts`) mencari kunci error berawalan `items.`, padahal backend mengirim `keuangan.tanggal_jatuh_tempo`, `landing.program.0.judul`, dan seterusnya. Akibatnya pesan per kolom di tab Tagihan, PPDB, Hero, Fasilitas, Program, dan Keunggulan tidak pernah terpasang dan hanya muncul sebagai toast. Perbaikannya satu baris (awalan tanpa `items.`), tetapi mengubah perilaku, jadi sebaiknya PR sendiri.
7. Beranda Kepala Sekolah: empat kartu statistik berukuran sama dengan ikon di lingkaran (pola kartu KPI umum). Usulan: angka murid dan guru digabung ke kalimat sapaan atau ke panel Perlu Tindakan, atau kartu dibedakan menurut kepentingannya.
8. Landing: pil "TK Muslimat NU Kota Semarang" di atas judul hero dan label Visi/Misi huruf kapital berjarak lebar adalah pola template. Usulan: nama yayasan dipindah ke subjudul, label Visi/Misi memakai huruf biasa.
9. Rekap Absensi tab Bulanan di HP: detail per hari muncul di bawah semua kartu peserta, jadi Kepala Sekolah harus menggulir jauh. Usulan: detail dibuka di bawah kartu peserta yang dipilih atau di sheet.

## Keputusan perbaikan uji browser (menunggu review)

Sumber: uji browser menyeluruh 14 November 2026 di `main`. Hanya empat temuan utama yang dikerjakan; temuan kecil lain belum.

1. **Select dengan opsi yang dimuat belakangan** (`KolomPilih`): select uncontrolled yang di-`register` react-hook-form diisi nilai awal saat dipasang. Kalau opsinya (daftar tahun ajaran, daftar guru) belum ada, browser memilih opsi pertama dan select tampil kosong, walau nilai di form tetap benar. Terlihat di tab PPDB Pengaturan (tahun ajaran tujuan) dan berlaku juga untuk dialog Ubah Kelas (wali kelas dan pendamping dimuat saat dialog dibuka). Diperbaiki sekali di `KolomPilih`: `key` dari jumlah opsi memasang ulang select saat opsi bertambah, lalu react-hook-form mengisi ulang nilainya. Pilihan yang sudah diubah pengguna ikut terbawa karena diambil dari nilai form.
2. **Teks tagihan wali kelas**: beranda guru ("Hanya untuk dilihat. Pembayaran diurus petugas keuangan.") dan daftar tagihan ("Hanya bisa dilihat.") tidak sesuai A2.5, karena wali kelas mencatat pembayaran tunai murid kelasnya. Teks diganti tanpa membedakan wali kelas dan pendamping, karena sesi dan beranda tidak membawa peran itu. Ikut diperbaiki: guru dengan izin lihat keuangan yang juga wali kelas tidak mendapat Catat Pembayaran di detail tagihan karena pengecekan wali kelas hanya untuk peran `guru`; backend (`TagihanPolicy::bayar`) mengizinkannya.
3. **404 saat memuat data** (`GalatMuat`): data yang tidak ada atau bukan milik akun (misalnya kelas lain untuk wali kelas, kegiatan kelas lain untuk wali murid) tampil "Data belum bisa dimuat" dengan tombol Muat Ulang. Sekarang 404 diperlakukan seperti 403: judul "Data tidak ditemukan", tanpa coba lagi, dengan tautan ke beranda. Status HTTP halaman tetap 200 karena data dimuat di browser.
4. Teks keterangan izin Keuangan yang masih menyebut verifikasi pembayaran ada di backend (`ModulIzin`), diperbaiki di `be/perbaikan-uji-browser`.

## Keputusan formulir data murid (menunggu review)

1. Nilai pilihan dropdown dari `src/types/enum-api.ts`, dibuat `npm run gen:api` dari enum di `components.schemas` api.json. Opsi `enumValues` openapi-typescript tidak dipakai: membuat 788 konstanta (termasuk kode error per endpoint) dan `api.d.ts` tidak boleh berisi nilai runtime. Label Indonesia tetap di `lib/constants/formulir.ts` (`Record<Enum, string>`, jadi enum baru dari backend membuat typecheck gagal sampai labelnya ditambah).
2. Satu set komponen di `components/features/formulir-murid/` dipakai PPDB, tambah/ubah murid, dan Lengkapi Data wali lewat `FormProvider`; tiap pemakai punya skema sendiri. PPDB: `periksaWajib()` (sama dengan `KelengkapanFormulir` backend) supaya tiap langkah bisa diperiksa sebelum lanjut. Staf: hanya format, 8 field wajib lama, dan kontak utama; isian kosong ditampilkan dari `data_kurang` backend, tidak dihitung ulang di FE.
3. Tambah murid yang masih belum lengkap setelah disimpan langsung dibuka di halaman ubah langkah Konfirmasi (`?langkah=konfirmasi`), yang menampilkan `data_kurang` dengan tombol ke langkahnya. Ubah murid tetap di Konfirmasi kalau masih kurang, dengan tombol "Selesai, Lengkapi Nanti".
4. Ubah murid mengirim multipart dengan `keFormData(body, { kirimKosong: true })`: null dan array kosong dikirim sebagai string kosong supaya isian yang dikosongkan ikut terhapus; objek `ayah`/`ibu`/`wali` dikirim sebagai `ayah[nama]`. Wali yang ditutup dikirim dengan nama dan nomor HP kosong sehingga backend menghapusnya. Ayah atau ibu yang sudah meninggal hanya mengirim nama. NIK hanya dikirim kalau backend mengirimkannya ke pengguna itu.
5. Lengkapi Data wali menampilkan hanya isian yang kosong di data tersimpan (`TampilkanIsian`), lalu mengirim seluruh isian: isian terisi bernilai sama sehingga diabaikan backend. Bagian yang semua isiannya terisi diganti teks "Semua isian di bagian ini sudah terisi."
6. Label status pendaftaran `diverifikasi` menjadi "Data diverifikasi" dan tombolnya "Data Sudah Dicek", karena verifikasi sekarang berarti data formulir dicek; berkas dicentang terpisah.
7. Daftar pendaftar tidak lagi menampilkan nama orang tua dan nomor HP (tidak ada di bentuk daftar backend); kolomnya diganti tanggal lahir dan jalur pendaftar (akun wali atau tanpa akun).

## Keputusan revisi formulir pendaftaran (menunggu review)

Revisi dari pemilik repo setelah melihat formulir PPDB (17 November).

1. **Nama panggilan** satu kata: spasi dibuang saat diketik atau ditempel (`IsianTeks` punya prop `bersihkan`), dan skema menolak spasi dengan pesan "Nama panggilan satu kata, tanpa spasi.". Murid lama yang nama panggilannya berspasi harus diperbaiki saat diubah.
2. **NIK** tetap string 16 angka (bukan number, supaya angka nol di depan tidak hilang), tetapi huruf dan simbol tidak bisa masuk karena dibuang lewat `bersihkan`.
3. **Status yatim/piatu tidak ditanyakan** di langkah Data Anak dan tidak tampil di ringkasan. Backend masih meminta `status_yatim_piatu` (wajib di PPDB), jadi nilainya dihitung `statusDariKeadaan()` dari pilihan "Masih hidup" atau "Sudah meninggal" untuk ayah dan ibu di langkah Orang Tua. Form baru dimulai dengan `tidak`; kalau salah satu dipilih meninggal, bagian itu hanya meminta nama. Pesan "menurut status yatim/piatu" dihapus. Data lama yang statusnya kosong memunculkan pilihan itu di halaman Lengkapi Data wali, berlabel "Keadaan ayah dan ibu".
4. **Latar halaman daftar**: blok formulir memakai latar `primary-soft` (hijau muda) dengan tepi bergelombang `JudulHalaman` disamakan lewat prop `warnaTepi`, dan formulir ada di kartu putih dengan garis atas hijau. Sebelumnya formulir langsung di atas krem `--background`. Halaman lain tidak berubah. Perubahan ini belum dilihat di browser.
5. **Hapus Data Wali** dipindah ke atas bagian Wali (sebelumnya di bawah formulir yang panjang, jadi tidak terlihat) dengan gaya outline, dan sekarang juga mengosongkan isian wali, menghapus error wali, serta mengosongkan kontak utama kalau menunjuk wali.
6. **Kontak utama kosong**: kotak pesan panjang diganti satu baris teks "Pilihan muncul setelah ada nomor HP yang diisi."; kontak utama tetap wajib.
7. **Draf isian PPDB tersimpan di browser** (`ppdb/draf-pendaftaran.ts`, dipakai `FormPendaftaran`): kalau halaman dimuat ulang saat jaringan putus atau tab tertutup, isian dan langkah terakhir dipulihkan. Disimpan di `localStorage` perangkat pengisi, tidak dikirim ke server. NIK dan centang pernyataan sengaja tidak ikut disimpan (perangkat bisa dipakai bersama; pernyataan harus dicentang sadar). Dibuang saat pendaftaran terkirim atau "Mulai dari awal", dan kedaluwarsa 7 hari setelah isian terakhir diubah. Kunci per formulir dan per akun (`publik`, `wali-<id akun>`). Tanpa akses `localStorage` (mode privat) formulir tetap jalan tanpa draf. Belum diuji di browser.
8. **Belum dikerjakan: kewarganegaraan sebagai teks bebas.** Pemilik repo memilih kolom teks biasa (ketik "Indonesia" atau nama negara) tanpa dropdown. Backend sekarang hanya menerima enum `wni`/`wna` (kolom `string(3)`, validasi `Rule::enum`, kolom import Excel), jadi FE tidak bisa mengirim teks bebas tanpa perubahan backend. Dropdown WNI/WNA tetap dipakai sampai kontraknya berubah.

## Keputusan revisi menjelang uji coba di sekolah (menunggu review)

Revisi dari pemilik repo (29 November), sebelum uji coba dengan data asli di sekolah.

1. **Gerak kartu.** Garis bawah `kartu-tautan` yang tumbuh dinilai tidak terasa. Acuan: kebanyakan umpan balik UI di bawah 300 ms dan ease-out (Emil Kowalski, "Great animations"), umpan balik sederhana sekitar 100 ms dan animasi 100-500 ms (NN/g, "Animation duration"), gerak hover hanya untuk perangkat ber-`hover` dan `pointer: fine`, dan gerak yang dilihat puluhan kali sehari dibuat paling ringan. Sekarang `kartu-tautan` tetap di tempat (pemilik repo sebelumnya menolak kartu naik dan miring): latar diwarnai 5% `--warna-sorot`, bayangan naik dari `shadow-sm` ke `shadow-md`, panah `.panah-kartu` bergeser 3 px, semuanya 180 ms ease-out; tekan mengecil 0,98 dalam 120 ms. Aturan hover ditulis di luar `@layer` karena utilitas `bg-card`/`shadow-sm` di kartu menimpa layer components (efek hover `kartu-foto` sebelumnya juga tidak pernah tampil karena ini). `gerak-masuk` diganti dari pop berpantul (skala 0,82, 560 ms) menjadi muncul dari 8 px di bawah (320 ms, jeda antar-elemen 50 ms), karena beranda dibuka berkali-kali sehari. Putaran ikon saat hover di dashboard dihapus (ikon Perlu Tindakan, ikon menu sidebar, pin pengumuman di beranda, bingkai foto anak di beranda dan halaman anak wali). Ornamen landing tidak diubah.
2. **Data belum lengkap** (`DataKurang`, dipakai detail murid, langkah Konfirmasi ubah murid, dan halaman anak wali): dinding pil label diganti kartu putih berkepala ikon nada menunggu, jumlah isian kosong, dan tombol Lengkapi Data (detail murid), lalu isian dikelompokkan per bagian (Data anak, Ayah, Ibu, Wali) dengan jumlah per bagian. `fieldKurang()` kini mengembalikan `bagian`, jadi label orang tua tidak lagi diulang ("Status ayah" menjadi "Status" di bagian Ayah). Di langkah Konfirmasi tiap isian tetap tombol ke langkahnya.
4. **Gerak landing dan dashboard wali** (lanjutan poin 1, karena pemilik repo menilai gerak di landing dan wali belum berubah). Landing: efek muncul dibuat lebih tenang dan seragam waktunya (650-750 ms, ease-out kuat `cubic-bezier(0.16, 1, 0.3, 1)`, bergiliran 90 ms, pantulan kecil hanya untuk `pop`, `jatuh`, `balik`), jaraknya diperpendek (pop dari 92% dan 12 px, bukan 82% dengan pantulan besar; jatuh 20 px dan -5 derajat, bukan -8; balik dari -70 derajat, bukan -95; geser 20 px). Efek baru `naik` (24 px) dipakai `JudulBagian`, jadi judul dan deskripsi tiap section ikut muncul dan sulurnya tergambar bersamaan; sebelumnya judul section diam. Foto atau logo hero memakai `gerak-tampil` (membesar dari 92%, 900 ms). Semua efek muncul memakai `fill-mode: backwards`, jadi setelah selesai elemen kembali ke gayanya sendiri; sebelumnya `jatuh` menahan `rotate: 0` sehingga kartu foto fasilitas kehilangan miringnya. Wali (kebanyakan dari HP, jadi hover tidak berguna): isi halaman muncul halus tiap pindah menu (`(halaman)/template.tsx` + `gerak-halaman`; template di `dashboard/` tidak cukup karena semua halaman ada di route group `(halaman)` sehingga key-nya sama), blok beranda yang menggantikan skeleton muncul bergiliran 70 ms (`masuk-bergiliran`), penanda menu bawah melebar dari tengah saat dipilih (`gerak-pil`), baris tagihan dan pengumuman berubah warna saat disentuh (`active:`), dan ikon peringatan tagihan terlambat hanya berayun 3 kali (`gerak-ayun-sebentar`), tidak terus-menerus.
5. **Informasi dobel dalam satu halaman.** Teks tiap halaman publik, wali, dan Kepala Sekolah dicek baris yang berulang. Yang dihapus atau diubah: alamat di hero (alamat tetap di bagian Kontak, dan alamat di footer disembunyikan di halaman yang punya `#kontak` lewat `[body:has(#kontak)_&]:hidden`); tombol pita PPDB kini "Isi Formulir Pendaftaran" ke `/ppdb/daftar` karena sebelumnya sama dengan tombol hero; deskripsi Profil Sekolah yang mengulang naungan; judul album di galeri landing hanya di foto pertama tiap album (foto berikutnya tanpa tulisan); Nominal dan Potongan di detail tagihan hanya kalau ada potongan; baris "Kontak utama" di bawah judul "Kontak utama" menjadi "Yang dihubungi sekolah"; badge "Data belum lengkap" di kepala detail murid dan detail anak wali (kartunya ada tepat di bawah); keterangan halaman Kegiatan Kelas wali (feed sudah menyebut kelas dan anak). Yang sengaja dibiarkan: nama sekolah di navbar, hero, dan footer; naungan di hero dan footer; menu yang sama dengan judul section; kalender dan daftar agenda staf (B4); grafik dan tabel laporan keuangan.
3. **Kuning untuk hal baru.** Kuning sudah berarti menu terpilih, tombol utama, dan aksen logo, jadi tidak dipakai lagi sebagai tanda "perlu dilihat". Kuning terang di atas hijau juga sulit dibedakan pengguna buta warna merah-hijau. Perlu Tindakan: kartu yang menunggu tindakan putih (paling kontras di atas hijau) dengan ikon bernada menunggu (`status-menunggu`), kartu yang kosong hijau tua transparan (`primary-deep/45`, teks putih sekitar 6:1); keadaan semua beres memakai ikon centang bernada sukses. Notifikasi belum dibaca: latar `primary-soft` dan titik hijau (sebelumnya kuning muda dan titik merah). Detail murid: nama kelas memakai badge netral, "Belum ada kelas" badge menunggu (sebelumnya keduanya kuning terang).

## Keputusan revisi review landing dan PPDB

Revisi dari pemilik repo setelah mencoba landing dan formulir PPDB (24 November).

1. **Hover kartu tidak lagi naik atau bergeser.** `.angkat` (naik 4 px dan miring) diganti dua efek sesuai jenis kartu di `globals.css`: `kartu-tautan` (kartu tautan di dashboard: garis 4 px warna `--warna-sorot`, bawaan `primary`, tumbuh dari kiri di tepi bawah; tagihan terlambat memakai `destructive`) dan `kartu-foto` (foto cetak: kartu miring menjadi lurus dan foto di dalam bingkai mendekat 1,07x dalam 600 ms). Kartu yang berupa tautan mengecil 0,98 saat ditekan, satu-satunya umpan balik di HP. Efek hover hanya untuk perangkat ber-`hover` supaya tidak "lengket" setelah disentuh di HP; zoom foto dan panah hanya jalan dengan `prefers-reduced-motion: no-preference`. Kartu Program di landing sempat diberi efek ayun, tetapi pemilik repo menilainya aneh; karena kartunya bukan tautan, kartu Program sekarang diam tanpa efek hover sama sekali (perisai ikon juga tidak berputar lagi), tetap miring seperti kertas tempel. Kartu kelas di `/mudarris/kelas` tidak lagi punya efek hover karena kartunya sendiri bukan tautan (yang bisa diklik hanya nama kelas dan tombolnya).
2. **Panah "lihat semua"** tidak lagi bergeser 4 px; `panah-melesat` membuat panah keluar ke kanan lalu masuk dari kiri sekali tiap disentuh atau difokus.
3. **Galeri landing berjalan terus.** Isinya foto (bukan hanya sampul) dari 6 album publik terbaru, maksimal 16 foto (`ambilFotoGaleriTerbaru()` memanggil detail tiap album, ikut cache tag galeri), karena data demo baru punya 2 album sehingga sampul saja hanya 2 kartu. Jalur berisi dua salinan dan bergeser `-50%` (5 detik per foto), foto diulang sampai minimal 8 per putaran supaya jalur tidak bolong di layar lebar. Salinan kedua `aria-hidden` dan `inert`. Berhenti saat disentuh kursor atau difokus; foto yang disentuh maju ke depan foto sebelahnya (`z-index`), lurus, dan membesar 1,15x dengan pantulan kecil (380 ms), dengan ruang atas-bawah jalur dilebarkan supaya kartu yang membesar tidak terpotong. Tombol Jeda Galeri sempat ada lalu dihapus atas permintaan pemilik repo; konsekuensinya, pengunjung yang tidak memakai kursor atau Tab (HP) tidak bisa menghentikan jalur (WCAG 2.2.2 meminta mekanisme jeda), kecuali lewat pengaturan gerak dikurangi. Dengan gerak dikurangi, jalur diam, salinan disembunyikan, dan bisa digeser manual. Tiap foto membuka albumnya. Komponennya kembali menjadi server component karena tidak ada state lagi.
4. **Tautan Semua pengumuman** di landing pindah dari kanan atas ke bawah daftar, tetap tampil walau belum ada pengumuman. Tautan galeri tetap di atas.
5. **Isian angka**: tinggi dan berat badan hanya menerima angka bulat (huruf, koma, dan titik dibuang saat diketik). Skema dan backend tetap menerima satu desimal supaya data lama seperti 17,5 kg tidak menghalangi staf menyimpan ubahan murid lain. Anak ke-, jumlah saudara, dan nomor HP juga membuang huruf; jarak rumah hanya menerima angka, koma, dan titik.
6. **Contoh isian (placeholder)** di semua isian teks formulir data murid (PPDB, tambah/ubah murid staf, Lengkapi Data wali). Contoh alamat memakai alamat Semarang; nama memakai "Sesuai akta kelahiran" / "Sesuai Kartu Keluarga", bukan nama karangan. Isian tanggal dan pilihan tidak diberi placeholder (tanggal memakai pemilih bawaan, pilihan sudah punya "Pilih ..."). Form staf lain (NISN, ubah status) belum diberi contoh.
7. **Kontak utama belum bisa dipilih**: teks satu baris ditebalkan, berbunyi "Isi dulu nomor HP ayah, ibu, atau wali di atas. Pilihan kontak utama muncul setelah itu." Kotak kuning bergaris kiri sempat dipakai lalu dihapus karena menurut pemilik repo jelek.
8. **Berkas yang dibawa** (`BerkasDibawa`, dipakai di halaman sukses PPDB, langkah Periksa, dan detail pendaftaran wali): kotak hijau muda (`primary-soft`) berbingkai hijau, judul tebal hijau dengan ikon, tiap berkas bernomor (lingkaran hijau) dan tebal di baris putih. Kuning sempat dipakai lalu diganti hijau atas permintaan pemilik repo. Pengiriman kode pendaftaran otomatis ke WhatsApp belum dikerjakan (rencana bot pemilik repo).
9. **Pesan "Isian sebelumnya dipulihkan"** di atas formulir PPDB hilang begitu pengguna pindah langkah (Lanjut, Kembali, atau loncat dari Periksa), tidak menempel terus sampai formulir terkirim.

## Keputusan NIS murid diisi Kepala Sekolah (menunggu review)

Keputusan pemilik repo (analisis 16 November): NIS diisi Kepala Sekolah dengan format bebas, akun wali dibuat saat NIS diisi, username ikut berubah saat NIS diubah. Kontrak di `docs/kontrak-api-fitur-baru.md` bagian 5. Yang diputuskan saat pengerjaan FE:

1. NIS kosong ditampilkan `"-"` lewat satu helper `formatNis()` di `src/lib/format.ts`, mengikuti pola `?? "-"` yang sudah ada. Pengecualian: kartu anak di dashboard wali menulis "NIS belum diisi sekolah", detail murid memberi badge "Menunggu NIS", dan teks PPDB yang menyebut NIS memakai kalimat sendiri.
2. Halaman `/mudarris/murid/menunggu-nis` khusus Kepala Sekolah, dibuka dari tombol "Murid Menunggu NIS" di halaman Murid dan kartu "Murid menunggu NIS" di panel Perlu Tindakan. Tidak ada menu sidebar baru.
3. Tabel memuat sampai 100 murid per halaman (batas backend per permintaan). NIS yang diketik disimpan per murid, jadi tetap ada saat pindah halaman tabel. Simpan Semua: pratinjau tabel, tandai baris bermasalah, dialog konfirmasi "Simpan N NIS? X akun wali akan dibuat", lalu simpan; baris yang tersimpan hilang dari tabel, baris gagal tetap berisi NIS yang diketik beserta alasannya. Kalau tidak ada baris valid, dialog tidak dibuka dan pesannya tampil di atas tabel.
4. Import NIS memakai alur tiga langkah seperti Import Murid (`PenandaLangkah`, `KotakPesan`, `simpanBlob`), hanya menerima .xlsx. Baris gagal ditampilkan di tabel, tanpa unduhan CSV, karena file yang sama cukup diperbaiki lalu diunggah ulang.
5. Detail murid: tombol "Isi NIS" atau "Ubah NIS" hanya untuk Kepala Sekolah. Dialog memperingatkan kalau ada akun wali yang username-nya NIS sekarang (username ikut berubah, password tidak, wali mendapat notifikasi), dan memberi tahu kalau akun wali akan dibuat. Kartu akun disembunyikan selama NIS kosong; nama file unduhannya mengganti karakter seperti garis miring dengan `-`, sama dengan backend.
6. Tautan "Semua tagihan" di detail murid mencari NIS, atau nama lengkap untuk murid yang menunggu NIS (pencarian tagihan backend mencakup nama dan NIS).
7. Notifikasi `username_diubah` memakai ikon `UserPen` dengan nada menunggu.

## Keputusan import Excel rekapan guru (menunggu review)

Guru memasukkan murid lama dari rekapan Excel mereka (12 kolom), bukan template. Backend menerima file itu langsung (`be/import-excel-guru`, aturan di `docs/kontrak-api-fitur-baru.md` bagian 4); FE hanya menambah dua isian dan merapikan teks halaman `/mudarris/murid/import`.

1. Langkah Unggah File: "Agama bawaan" (pilihan dari `OPSI_AGAMA`, bawaan kosong) dan "Tanggal masuk bawaan" (input tanggal, tidak boleh setelah hari ini). Keduanya dikirim sebagai field `agama` dan `tanggal_masuk` di pratinjau dan simpan, hanya kalau diisi (`keFormData` melewati `undefined`). Nilai tetap di state wizard saat Ganti File, supaya tidak diketik ulang.
2. Hook `usePratinjauImportMurid` dan `useSimpanImportMurid` menerima `{ file, bawaan }` (`BerkasImportMurid`) sebagai ganti `File`.
3. Langkah Unduh Template: ada keterangan bahwa Excel rekapan sekolah bisa langsung diunggah kalau kolomnya memuat nama lengkap, L/P, tempat dan tanggal lahir, nama ayah dan ibu beserta pekerjaan, dan alamat. Butir kolom wajib diperbarui: yang harus ada dan terisi lima kolom (nama lengkap, jenis kelamin, tempat lahir, tanggal lahir, alamat); nama panggilan, agama, dan tanggal masuk punya bawaan; pekerjaan boleh teks bebas dan yang di luar daftar menjadi Lainnya.
4. Pesan baris invalid dari backend, termasuk "Agama kosong. Isi kolom agama atau pilih agama bawaan saat mengunggah.", tampil apa adanya di `tabel-pratinjau.tsx`. Unduhan CSV baris gagal tetap memakai kolom template.
5. `npm run gen:api` dijalankan terhadap `api.json` backend terbaru. Hasilnya juga membawa perubahan backend dari audit keamanan yang belum pernah di-generate di FE (endpoint `POST /murid/{id}/wali` dan deskripsi lain); tidak ada kode FE yang bergantung padanya di fase ini.
6. Bagian A `PROMPT_FE_TK.md` disamakan dengan versi backend; sebelumnya tertinggal dari perubahan audit keamanan.

## Keputusan perbaikan redirect setelah login (menunggu review)

Audit keamanan 29–30 November: `amankanTujuan()` hanya menolak awalan `//` dan `/\`, padahal parser URL membuang tab dan baris baru, sehingga `?next=/%09/situs-lain` menjadi `//situs-lain` dan `router.replace` setelah login membuka situs luar (bisa dipakai untuk halaman login palsu). Sekarang nilai dengan backslash atau karakter kontrol ditolak, dan hasil `new URL(next, origin uji)` harus tetap di origin yang sama. Diuji dengan harness Node untuk path biasa, `//`, `/\`, tab, LF, CR, dan URL absolut.

## Keputusan temuan kecil uji browser (menunggu review)

1. **Onboarding wali** (keputusan pemilik repo): nama, nomor HP, alamat, dan pekerjaan wajib; NIK opsional. Ini yang sudah dijalankan kode, karena backend baru menandai `profil_lengkap` setelah nomor HP, alamat, dan pekerjaan terisi (A7), dan wali dengan profil belum lengkap selalu diarahkan ke onboarding (B3). Yang salah hanya teks flowchart A6 ("alamat, pekerjaan opsional"), dibetulkan di PROMPT FE dan BE; baris `/dashboard/onboarding` di B4 ikut diperjelas. Kode tidak berubah.
2. **Label kolom Data log aktivitas**: subjek tanpa halaman detail tampil dengan nama tipe mentah dari backend ("user", "absensi", "akses absen susulan"). Sekarang punya label (Akun, Absensi, Akses absen susulan, Pembayaran, Keringanan, Jenis tagihan); tipe yang belum dikenal tetap ditulis apa adanya. Nama peserta di keterangan log absensi ditambahkan di backend.
3. **Toast "Anda tidak punya akses ke halaman itu." dobel**: efek `PesanAksesDitolak` berjalan dua kali di Strict Mode dev. Toast diberi `id` tetap, jadi tampil sekali di dev maupun produksi.
4. Tidak dikerjakan: pesan error tanggal libur di tab Hari Sekolah yang tetap tampil setelah libur lain dihapus ternyata benar, karena tanggal yang salah masih ada di kolom form; pesan hilang saat tanggalnya diubah. Teks pengumuman demo "mengunggah bukti transfer" sudah dibetulkan di seeder sejak R3; hanya baris lama di database dev yang diperbarui.

## Keputusan lampiran pengumuman

Disetujui pemilik repo: satu file PDF atau gambar, maksimal 5 MB, dan lampiran pengumuman publik bisa diunduh pengunjung website. Kontrak di `docs/kontrak-api-lampiran-pengumuman.md`, ringkasannya di A2.9, A3, A4, A7, dan baris pengumuman B4. Backend di-merge lewat PR #17. Yang diputuskan saat pengerjaan FE:

1. `useSimpanPengumuman` selalu mengirim `multipart/form-data` lewat `keFormData`, juga untuk pengumuman tanpa lampiran, karena `api.json` hanya mencatat body multipart untuk `POST /pengumuman` dan `PUT /pengumuman/{id}` (backend tetap menerima JSON). Array terkirim sebagai `kelas_ids[]` dan `murid_ids[]`, boolean sebagai `1`/`0`.
2. Kolom "Lampiran (opsional)" (`KolomLampiran`, `kolom-lampiran.tsx`) memakai `ZonaUnggah` dengan `terimaPdf` dan satu file. Gambar dikecilkan di browser seperti unggahan lain (maksimal 1 MB, sisi 1600 px); PDF di atas 5 MB dan jenis lain ditolak sebelum diunggah. Pesan penolakan jenis file di `ZonaUnggah` sekarang menyebut nama filenya ("Daftar.docx tidak bisa diunggah. Pilih foto (JPG, PNG, WebP) atau PDF."), berlaku untuk semua unggahan.
3. Saat mengubah, lampiran yang tersimpan tampil di bawah label lewat prop baru `tersimpan` di `ZonaUnggah`: nama (tautan ke file), jenis, ukuran, dan tombol Hapus Lampiran. Penghapusan baru berlaku saat pengumuman disimpan. Tombolnya berganti menjadi Batal Hapus di elemen yang sama, supaya fokus keyboard tidak hilang. File baru menggantikan lampiran lama (barisnya dicoret dengan keterangan "Diganti file baru saat pengumuman disimpan."), dan saat itu `hapus_lampiran` tidak ikut dikirim karena backend menolak keduanya sekaligus.
4. Pesan validasi backend untuk `lampiran` (misalnya "Ukuran lampiran maksimal 5 MB." atau "Maaf, lampiran gagal diunggah karena ukurannya lebih dari 2 MB. Pilih file yang lebih kecil." dari backend PR #19) dipasang ke kolom itu apa adanya lewat `terapkanErrorValidasi`.
5. `KartuLampiran` (`kartu-lampiran.tsx`) dipakai detail pengumuman di `/dashboard`, `/mudarris`, dan `/pengumuman/[slug]`: judul "Lampiran", ikon atau pratinjau, nama, jenis ("PDF" atau "Gambar"; backend selalu menyimpan gambar sebagai JPEG), ukuran (`formatUkuranFile`, dipindah dari `ZonaUnggah` ke `src/lib/format.ts`), dan tombol Buka Lampiran ke tab baru. Pratinjau hanya untuk jenis gambar (kotak 4:3, `object-contain`, lebar maksimal 448 px), lewat `next/image` dengan `unoptimized` seperti foto kegiatan: signed URL kedaluwarsa dalam 30 menit, dan alamat unduhan publik tetap sama walau lampirannya diganti, sehingga hasil optimasi yang di-cache bisa menampilkan gambar lama.
6. Di halaman publik, `lampiran.url` dari backend sudah berupa alamat tetap `GET /public/pengumuman/{slug}/lampiran`, jadi tombol Buka Lampiran langsung ke backend tanpa `/api/proxy`. Halaman publik tetap ISR 5 menit; simpan pengumuman oleh Kepala Sekolah atau pemegang izin kelola pengumuman me-revalidate tag `publik-pengumuman` seperti sebelumnya.
7. Penanda lampiran (`PenandaLampiran`: ikon klip dan kata "Lampiran") tampil di feed pengumuman `/dashboard` dan `/mudarris`, daftar publik, landing, dan juga daftar Pengumuman Terbaru di beranda ketiga peran. Beranda tidak disebut di langkah 7 kontrak, tetapi B4 meminta penanda di daftar pengumuman, dan `pengumuman_terbaru` di `GET /dashboard` sudah membawa `lampiran`.
8. Dialog hapus pengumuman menambahkan "File lampirannya ikut dihapus." kalau pengumuman punya lampiran, karena backend langsung menghapus filenya.

Temuan saat uji yang belum diperbaiki karena di luar fitur ini:

- `browser-image-compression` dengan `useWebWorker: true` (`kompresGambar` dan `kompresFotoAbsensi` di `src/lib/gambar.ts`) memuat skripnya ke web worker dari `cdn.jsdelivr.net` (opsi `libURL` bawaan). Di container uji CDN itu diblokir, jadi kompresi jatuh ke main thread dan tetap berhasil. Di produksi berarti setiap unggahan gambar memanggil CDN pihak ketiga. Usulan: `libURL` ke salinan yang disajikan sendiri, atau `useWebWorker: false`.
- Setelah pengumuman dihapus dari halaman detail, query detail ikut diambil ulang oleh invalidasi `pengumuman.semua` dan dibalas 404, sehingga "Data tidak ditemukan." tampil sekitar 0,1 detik sebelum pindah ke daftar. Hapus data lain yang meng-invalidate query detail yang sedang terbuka (misalnya kegiatan) kemungkinan sama.
- Wali yang membuka alamat pengumuman yang bukan untuknya (404 dari backend) melihat `GalatMuat` "Data belum bisa dimuat" dengan "Data tidak ditemukan." dan tombol Muat Ulang, bukan halaman tidak ditemukan (B6). Perilaku ini sudah ada sebelum lampiran.

## Temuan kontrak Fase 6

- Sudah diperbaiki backend (dipakai di Fase 8): `PUT /kegiatan/{id}` sekarang `PerbaruiKegiatanRequest` (JSON, tanpa `kelas_id` dan `foto`), dan `PUT /murid/{id}` memakai `PerbaruiMuridRequest` dengan `status` wajib. Pembuangan `kelas_id` lewat `bodySerializer` sudah dihapus.
- `filter[semester]` dan `semester` di `POST /rapor` bertipe string `"1" | "2"` di `api.json`; FE memetakan angka 1/2 lewat `SEMESTER_API`.

## Audit data dashboard wali (revisi poin 4)

Setiap data yang tampil ke wali dan halaman Kepala Sekolah yang mengelolanya:

| Data yang dilihat wali | Sumber | Halaman kelola Kepala Sekolah | Fase | Status |
|---|---|---|---|---|
| Nama dan logo sekolah (topbar, sidebar, onboarding) | `profil.nama_sekolah`, `profil.logo` | `/dashboard/website` tab Profil Sekolah | 7 | Endpoint ada |
| Kartu anak: nama lengkap, panggilan, foto, NIS, tanggal lahir, jenis kelamin | `murid` | `/dashboard/murid/[id]` (edit + foto) | 4 | Endpoint ada |
| Kelas anak | `kelas`, `kelas_murid` | `/dashboard/kelas/[id]` (penempatan), `/dashboard/tahun-ajaran` (kenaikan) | 4 | Endpoint ada |
| Hubungan wali dengan anak, kontak utama | `murid_wali` | `/dashboard/murid/[id]` bagian wali | 4 | Endpoint ada (`PATCH /murid/{id}/wali/{wali_murid_id}`) |
| Tagihan aktif, total belum dibayar, status, jatuh tempo | `tagihan` | `/dashboard/tagihan` (tagihan sekali, generate, batalkan), `/dashboard/keuangan/jenis-tagihan`, `/dashboard/keuangan/keringanan` | 5 | Endpoint ada (`PUT /tagihan/{id}`, `POST /tagihan/{id}/aktifkan`) |
| Rekening sekolah di detail tagihan | `keuangan.rekening` | `/dashboard/pengaturan` tab Rekening | 7 | Endpoint ada |
| Riwayat pembayaran, kwitansi | `pembayaran` | `/dashboard/pembayaran` (verifikasi, catat tunai) | 5 | Endpoint ada |
| Kegiatan kelas: judul, tema, deskripsi, tanggal, foto | `kegiatan_kelas`, `kegiatan_foto` | `/dashboard/kegiatan/[id]` (SA boleh mengubah semua) | 6 | Endpoint ada (`PUT /kegiatan-foto/{id}`) |
| Pengumuman | `pengumuman` | `/dashboard/pengumuman` (SA semua target, pin, draft, lampiran) | 6 | Endpoint ada; lampiran PDF atau gambar tampil sebagai kartu di detail |
| Agenda sekolah | `agenda` | `/dashboard/agenda` | 6 | Endpoint ada |
| Rapor terbaru dan PDF | `rapor`, `rapor_detail`, `elemen_penilaian` | `/dashboard/rapor` (review, terbitkan, minta revisi), `/dashboard/pengaturan` tab Elemen Penilaian | 6, 7 | Endpoint ada (`PUT /rapor/{id}` untuk SA saat diajukan, `POST /rapor/{id}/tarik`) |
| Info dan status PPDB | `ppdb.*`, `pendaftaran` | `/dashboard/pengaturan` tab PPDB, `/dashboard/ppdb` | 7 | Endpoint ada |
| Notifikasi | dibuat sistem dari aksi di atas | tidak dikelola langsung | | Sesuai desain |
| Banner / teks info khusus di beranda wali | `beranda.info_wali` → `info_sekolah` | `/dashboard/pengaturan` tab Beranda Wali | 4–5 | Endpoint ada; banner tampil di beranda wali |
| Data wali (alamat, pekerjaan, NIK) | `wali_murid` | `/dashboard/wali-murid/[id]` (ubah data, status, reset password); wali sendiri di `/dashboard/profil` | 4 | Endpoint ada; form wali di profil sudah dibuat |

Usulan endpoint yang dikirim ke backend setelah Fase 3 (semua sudah dikerjakan backend dengan penyesuaian, lihat Bagian A):

1. **Info beranda wali**: kunci pengaturan baru `beranda.info_wali` = `{ aktif: bool, judul: string, isi: string (maks ±500 karakter), nada: "info" | "penting", berlaku_sampai: date | null }`, disimpan lewat `PUT /pengaturan` (grup baru `beranda`), dan ikut di respons `GET /dashboard` wali sebagai `info_sekolah: { judul, isi, nada } | null` (null kalau tidak aktif atau lewat `berlaku_sampai`). Wali tidak perlu akses ke `/pengaturan`.
2. **Ubah tagihan**: `PUT /tagihan/{id}` (K atau SA) `{ jatuh_tempo?, potongan?, catatan? }` untuk status `belum_bayar`/`terlambat`, menghitung ulang `total` dan status terlambat. Atau: `generate` dan `POST /tagihan` membuat ulang tagihan yang sebelumnya `dibatalkan` untuk periode yang sama (unique index `murid_id, jenis_tagihan_id, periode` perlu disesuaikan).
3. **Caption dan urutan foto kegiatan**: `PUT /kegiatan-foto/{id}` `{ caption?, urutan? }` (pembuat, SA), seperti `PUT /galeri-foto/{id}`.
4. **Rapor**: `PUT /rapor/{id}` juga untuk SA saat status `diajukan`, dan `POST /rapor/{id}/tarik` (SA) `{ catatan }` untuk mengembalikan rapor `terbit` ke `revisi` (wali tidak lagi melihatnya sampai terbit ulang).
5. **Tautan wali**: `PATCH /murid/{id}/wali/{wali_murid_id}` (SA) `{ hubungan?, is_kontak_utama? }`.
6. **Data wali**: `GET /auth/me` untuk wali menyertakan `wali_murid.alamat`, `pekerjaan`, `nik`; `PUT /wali/profil` menerima perubahan sebagian; `PUT /wali-murid/{id}` (SA) untuk koreksi data.

## Temuan backend dari Fase 3

- Sudah diperbaiki backend (revisi audit): `filter[dibaca]` menerima `true`/`false`, dan `api.json` tidak lagi memakai `allOf`. Konversi boolean ke `1`/`0` dan pengambilan tipe dari hasil pemanggilan sudah dihapus (lihat Changelog "Sebelum Fase 4").
- Tiga wali pendaftar PPDB demo memakai email domain sungguhan (`@gmail.com`, `@gmail.co.id`, `@yahoo.co.id`) dari `UserFactory::freeEmail()`, sedangkan wali demo lain memakai `@wali.tkta8.test`. Kalau mailer diaktifkan, email bisa terkirim ke alamat nyata.
- Pesan validasi `current_password` di `PUT /auth/password` sudah "Password salah." (diperbaiki backend). Istilah "Password" masuk glosarium C4.

## Temuan kontrak dari `api.json`

Sudah diperbaiki backend (branch `be/fix-openapi`) dan dipakai lewat `npm run gen:api`: tipe `meta` paginasi, bentuk `GET /public/profil`, `kelas.id` number, `MuridResource.wali[]`, dan `rekening` di detail tagihan. `normalisasiMeta()` dan validasi zod profil publik sudah dihapus.

Yang masih berlaku:

- `data` di `GET /dashboard` berupa `anyOf` tiga bentuk tanpa penanda role; bentuknya dipilih lewat role dari sesi.
- Enum `StatusKelasMurid` (A5) tidak diekspor sebagai skema, jadi ditulis manual di `domain.ts`.

## Desain visual

Arah A "Buku Cerita", direvisi setelah review Fase 1–2: bukan minimalis lagi. Hijau logo menjadi warna dominan (navbar, hero, panel login, blok visi-misi, kontak), kuning bintang logo sebagai aksen, dan ornamen diambil dari identitas sekolah.

| Token | Nilai | Kontras | Dipakai untuk |
|---|---|---|---|
| `primary` | `#0D8905` (hijau logo) | putih di atasnya 4,57:1 | blok besar (navbar, hero, panel login, header), tombol utama, teks besar |
| `primary-strong` | `#0A6E04` | di atas `background` 6,10:1; putih 6,47:1 | hover tombol, teks/tautan hijau kecil di latar terang, fokus (`ring`) |
| `primary-deep` | `#07520A` | putih 9,46:1; `bintang` 7,98:1 | footer, blok gelap, tombol di atas kuning |
| `primary-soft` / `primary-soft-strong` | `#E6F4E1` / `#D3EBCB` | `primary-strong` di atasnya 5,67:1 | latar badge, section galeri |
| `highlight` | `#FFE600` | teks `highlight-foreground` `#3A3000` 10,34:1 | tombol CTA kuning, pita PPDB, kartu wali |
| `highlight-soft` / `highlight-strong` | `#FFF8C2` / `#F2D500` | | latar info kuning / hover |
| `bintang` | `#FFF001` (kuning logo) | di atas `primary` 3,85:1 | hanya ornamen dan ikon di atas hijau, bukan teks kecil |
| `background` | `#FBF8F1` | teks `foreground` `#1F2A24` 13,99:1 | latar halaman (krem) |
| `card` | `#FFFFFF` | | kartu |
| `muted-foreground` | `#5F6B63` | 5,25:1 di atas `background` | teks sekunder |
| `border` / `input` | `#E4DFD3` / `#D6D0C2` | | garis |
| `destructive` | `#B42318` | putih 6,57:1 | aksi hapus, status terlambat |

`#0D8905` di atas krem hanya 4,31:1, jadi teks hijau berukuran kecil di latar terang selalu memakai `primary-strong`. `primary` tetap boleh untuk teks besar (judul, angka besar) dan ornamen.

Warna status (`src/lib/constants/status.ts`, token `status-*`): sukses `#0A6E04`/`#E6F4E1`, menunggu `#8A5A00`/`#FDF1D3`, bahaya `#B42318`/`#FDE8E6`, proses `#3E5C76`/`#E6EDF3`, netral `#5F6B63`/`#EEEDE8`. Semua di atas 4,5:1.

### Font

Judul dan tombol **Baloo 2** (500–800), teks **Andika** (400, 700), keduanya lewat `next/font/google` dan didefinisikan sekali di `src/app/fonts.ts` (dipakai root layout dan `global-error.tsx`). Pratinjau tiga kandidat ada di `docs/review/font/` (`index.html` dan screenshot `pasangan-*.png`):

| Pasangan | Catatan |
|---|---|
| A. Baloo 2 + Andika (dipakai) | Baloo 2 bulat dan tebal, terasa ramah anak tanpa jadi kartun. Andika dirancang SIL untuk pembaca pemula: bentuk a dan g seperti tulisan tangan di sekolah, l/I/1 dan 0/O mudah dibedakan, tetap jelas di HP. Angka rupiah rata dan tidak bergaya aneh. |
| B. Grandstander + Atkinson Hyperlegible Next | Judul lebih jenaka, tetapi Atkinson memakai angka nol bergaris miring yang terasa teknis untuk nominal rupiah. |
| C. Sour Gummy + Lexend | Paling "permen"; angka Sour Gummy (7, 2) kurang tegas untuk nominal uang di kartu tagihan. |

Andika hanya punya bobot 400 dan 700, jadi `font-semibold` tampil sebagai 700.

### Ornamen dan gerak

- Ornamen (`src/components/shared/ornamen/`): `Bintang` dan `TaburanBintang` (bintang lima sudut dari logo, berkelip atau melayang), `BentukPerisai` (tepi bergelombang delapan lekuk seperti bingkai logo; juga dipakai sebagai mask foto lewat `GAYA_MASKER_PERISAI`), `OrbitLogo` (logo/foto dikelilingi sembilan bintang seperti susunan di logo), `PolaGeometri` (pola bintang delapan khas geometri Islami, tipis di atas hijau), `Sulur` (garis bawah judul yang digambar lalu daunnya tumbuh), `TepiBergelombang` (peralihan antar blok warna).
- Efek muncul lewat `<Muncul efek>` (`src/components/shared/muncul.tsx`, IntersectionObserver lewat callback ref). Efek berbeda per jenis konten: `naik` (judul section), `pop` (kartu program, kontak), `jatuh` (fasilitas seperti foto cetak; galeri landing berjalan, tanpa efek muncul), `balik` (kalender agenda), `geser` (misi, pengumuman, keunggulan), `gambar` (sulur). Anak elemen muncul bergiliran 90 ms (waktu dan jarak: lihat "Keputusan revisi menjelang uji coba di sekolah" poin 4). Elemen yang sudah terlihat saat dimuat tidak dianimasikan (tanpa kedipan), dan tanpa JavaScript konten tetap tampil.
- `AngkaNaik` menghitung bilangan bulat dari 0 memakai CSS `@property --angka` (tanpa JavaScript); pembaca layar membaca angka aslinya. Tidak dipakai untuk nominal uang.
- Hover/tekan: kartu tidak naik atau bergeser; `kartu-tautan` (latar diwarnai tipis, bayangan naik satu tingkat, panah bergeser 3 px; lihat "Keputusan revisi menjelang uji coba di sekolah"), `kartu-foto` (lurus dan foto mendekat; di galeri landing seluruh kartu maju dan membesar), kartu Program tanpa efek hover, kartu tautan mengecil 0,98 saat ditekan, panah `panah-melesat`, bintang berputar (lihat "Keputusan revisi review landing dan PPDB"). Kelas gerak dekoratif (`gerak-*`, efek muncul, hitung) hanya aktif di `@media (prefers-reduced-motion: no-preference)`; dengan `reduce`, semua transisi dipendekkan ke 0,01 ms.
- Tidak ada paket animasi tambahan.

### Lainnya

- Skala tipografi 6 ukuran (Tailwind `--text-*` direset): `xs` 12, `sm` 14, `base` 16, `lg` 20, `xl` 28, `2xl` 44 px (sebelumnya 40; Baloo 2 tampak lebih kecil dari Fraunces pada ukuran yang sama).
- Judul kolom tabel (`TableHead`): Baloo 2 800, `foreground`, huruf besar tanpa jarak tambahan, `xs` di bawah 1280 px dan `sm` mulai 1280 px. Ukurannya tidak naik di tablet karena tabel di sana sudah selebar bingkainya. Kolom utama tiap tabel (nama murid, guru, wali, tagihan) tebal.
- Radius: `--radius` 12 px (kartu); `rounded-md` 10 px (tombol, input); `rounded-sm` 6 px.
- Bayangan dua tingkat (`--shadow-*` direset): `shadow-sm`, `shadow-md`.
- Spasi memakai skala bawaan Tailwind (kelipatan 4 px).
- Fokus: outline 2 px warna `ring`.
- Scrollbar menu sidebar (desktop) hanya terlihat selama menu digulir: `.scrollbar-saat-gulir` di `globals.css` membuat warnanya transparan, dan `Sidebar` memasang `data-menggulir` saat event scroll lalu melepasnya 800 ms setelah berhenti. Lebar scrollbar tetap disediakan supaya menu tidak bergeser. Atribut dipasang langsung di elemen supaya menggulir tidak merender ulang menu.
- Tabel `sr-only` (misalnya tabel data grafik untuk pembaca layar) diberi `sr-only` di pembungkus `<div>`, bukan di `<table>`: tabel selalu setinggi isinya sehingga tidak terpotong, dan barisnya memanjangkan halaman melewati pembungkus sidebar.
- Light mode saja; blok `.dark` bawaan shadcn dihapus.
- Logo: `public/logo-tk.png` (512 px, latar transparan, dipotong mengikuti lingkaran) untuk cadangan kalau `profil.logo` di CMS belum diisi. Favicon dari logo yang sama: `src/app/favicon.ico` (16/32/48), `src/app/icon.png` (192), `src/app/apple-icon.png` (180, latar putih).
- Nama sekolah selalu dari `profil.nama_sekolah`. Nilai tetap hanya ada di metadata default `src/app/layout.tsx` sebagai cadangan.

## Peta route

| Route | Akses | Isi |
|---|---|---|
| `/` | publik | Landing: hero, pita PPDB (jika dibuka), profil (sambutan, visi-misi, sejarah), program, keunggulan, fasilitas, guru, galeri terbaru, pengumuman + agenda, kontak + peta. Section yang datanya kosong di CMS tidak ditampilkan. ISR 5 menit. |
| `/pengumuman`, `/pengumuman/[slug]` | publik | Daftar berpaginasi (`?page=`) dengan penanda lampiran, dan detail pengumuman publik dengan kartu lampiran (unduhan lewat alamat tetap backend) |
| `/galeri`, `/galeri/[slug]` | publik | Daftar album berpaginasi dan detail album dengan lightbox (panah kiri/kanan, Esc) |
| `/ppdb` | publik | Status buka/tutup, jadwal, kuota, sisa kuota, info HTML; tombol ke `/ppdb/daftar` dan tautan cek status |
| `/ppdb/daftar` | publik | Form pendaftaran 3 langkah tanpa login, tanpa unggahan (`POST /public/pendaftaran`); setelah terkirim tampil kode pendaftaran + salin. PPDB tutup/kuota penuh → pesan tanpa form |
| `/ppdb/status?kode=` | publik | Cek status dengan kode + tanggal lahir anak (`GET /public/pendaftaran/status`) |
| `/aplikasi/tk-ta8.apk`, `/aplikasi/versi.json` | publik | Dialihkan (307) ke rilis terbaru di GitHub `TK_TA8_Mobile`. `versi.json` dibaca app yang sudah terpasang, jadi kedua alamat ini tidak boleh berubah |
| `/login` | publik (sudah masuk → beranda role) | Login wali murid: NIS anak + password, tanpa pilihan role. Tujuan setelah masuk: ganti password awal, onboarding, lalu `?next=` atau beranda |
| `/mudarris/login` | publik (sudah masuk → beranda role) | Guru dan Kepala Sekolah: satu form, email + password Kepala Sekolah dan tautan lupa password, pemisah "atau", tombol Google selebar form. Hanya ditautkan kecil dari footer landing ("Masuk guru") dan dari halaman lupa/reset password |
| `/mudarris/lupa-password`, `/mudarris/reset-password?token=&email=` | publik | Reset password Kepala Sekolah; setelah berhasil ke `/mudarris/login` |
| `/dashboard` (W); `/mudarris` (SA, G) | SA, G, W | Beranda per role (B5): SA panel Perlu Tindakan, statistik, keuangan bulan ini, grafik pemasukan; G kelas diampu, progres rapor, tagihan kelas; W kartu anak, kartu tagihan, rapor terbaru, kegiatan, pengumuman, agenda |
| `/dashboard/ganti-password` | pengguna dengan `wajib_ganti_password` | Ganti password awal (kode di kartu akun). Tanpa menu, dengan tombol Keluar; yang tidak wajib diarahkan ke beranda |
| `/dashboard/onboarding` | W (profil belum lengkap) | Lengkapi nama, nomor HP, alamat, pekerjaan, NIK opsional. Tanpa menu; wali yang sudah lengkap diarahkan ke beranda |
| `/dashboard/anak` | W | Kartu anak tertaut (badge Data belum lengkap, Lihat/Lengkapi Data) + form Tambah Anak (NIS, tanggal lahir, hubungan) |
| `/dashboard/anak/[id]` | W | Formulir data anak dan Lengkapi Data untuk isian yang masih kosong |
| `/dashboard/ppdb` (W); `/mudarris/ppdb` (SA, G) | SA, W | SA: ringkasan status PPDB + tabel pendaftar per status. W: pendaftaran miliknya + tombol daftar |
| `/dashboard/ppdb/daftar` | W | Form yang sama dengan form publik (`POST /pendaftaran`), nomor HP dan alamat terisi dari profil |
| `/dashboard/ppdb/[id]` (W); `/mudarris/ppdb/[id]` (SA, G) | SA, W (miliknya) | Detail; SA: verifikasi berkas yang dibawa ke sekolah, terima (pilih kelas), tolak |
| `/mudarris/website` | SA, G (`konten_website`; `lihat` = form nonaktif) | CMS lima tab (`?tab=`), Lihat Pratinjau, penjaga perubahan belum disimpan |
| `/mudarris/website/galeri`, `/[id]` | SA, G (`konten_website`; kelola album dan foto untuk `kelola`) | Album galeri; detail album dengan kelola foto |
| `/mudarris/log-aktivitas` | SA | Tabel log + saringan jenis dan tanggal |
| `/dashboard/notifikasi` (W); `/mudarris/notifikasi` (SA, G) | SA, G, W | Semua notifikasi berpaginasi (`?page=`), saring belum dibaca (`?belum=true`), tandai semua dibaca |
| `/dashboard/profil` (W); `/mudarris/profil` (SA, G) | SA, G, W | Nama, nomor HP, foto profil, ganti password (SA, W; guru melihat keterangan akun Google); wali juga alamat, pekerjaan, NIK (username NIS ditampilkan, tidak bisa diubah) |
| `/mudarris/guru`, `/mudarris/guru/baru`, `/mudarris/guru/[id]` | SA | Daftar Aktif/Nonaktif dengan badge izin; tambah guru dengan email Google (tanpa password); ubah data, foto, tampil di landing, aktif/nonaktif (tanpa hapus); ringkasan hak akses + tautan ke Hak Akses Guru; status akun Google dan Reset tautan Google |
| `/mudarris/hak-akses` | SA | Hak Akses Guru: tabel guru aktif dan izinnya per modul, dialog atur izin per modul (tidak ada / lihat / kelola) dan terapkan preset |
| `/mudarris/tahun-ajaran`, `/mudarris/tahun-ajaran/kenaikan` | SA | Tambah/ubah/aktifkan/hapus; wizard kenaikan kelas |
| `/mudarris/kelas`, `/mudarris/kelas/[id]` | SA, G (kelas diampu, tanpa aksi) | Kartu kelas per tahun ajaran; detail + murid; SA tambah/ubah/hapus kelas, tempatkan dan keluarkan murid |
| `/mudarris/murid`, `/mudarris/murid/baru`, `/mudarris/murid/[id]`, `/mudarris/murid/[id]/ubah` | SA, G (murid kelasnya, lihat saja; semua murid dengan izin `data_murid`) | Tabel + saringan status; detail, riwayat status, kartu akun (hanya kalau NIS sudah diisi), wali tertaut (ubah hubungan, kontak utama, lepas: SA). Izin `data_murid` `kelola`: tambah/ubah/hapus, Ubah Status satu murid, pilih beberapa murid lalu ubah status, Luluskan Kelas, Import Murid. SA: Isi NIS / Ubah NIS di detail, tombol Murid Menunggu NIS |
| `/mudarris/murid/import` | SA, G (`data_murid` `kelola`) | Wizard: unduh template atau pakai Excel rekapan sekolah, unggah .xlsx/.csv dengan agama dan tanggal masuk bawaan opsional, pratinjau per baris, impor baris valid, unduh CSV baris gagal |
| `/mudarris/murid/menunggu-nis` | SA | Murid aktif tanpa NIS: isian NIS per baris + Simpan Semua (pratinjau, konfirmasi jumlah akun wali, simpan), lalu isi lewat Excel (unduh daftar, unggah .xlsx, pratinjau, simpan, ringkasan) |
| `/mudarris/alumni` | SA, G (`data_murid` `lihat`) | Murid lulus, saringan tahun lulus + cari; tombol Import Data Alumni untuk izin `kelola` |
| `/mudarris/wali-murid`, `/mudarris/wali-murid/[id]` | SA | Daftar wali; ubah data, aktif/nonaktif, reset password, anak tertaut |
| `/mudarris/pengaturan` | SA, G (`konten_website`, hanya tab Beranda Wali) | Tab Rekening, Tagihan, PPDB, Beranda Wali, Elemen Penilaian (`?tab=`) |
| `/dashboard/tagihan` (W); `/mudarris/tagihan` (SA, G) | SA, G (kelasnya, lihat saja), W | W: kartu tagihan anak aktif. K: tabel + saringan, tagihan sekali bayar; SA juga generate bulanan |
| `/dashboard/tagihan/[id]` (W); `/mudarris/tagihan/[id]` (SA, G) | SA, G, W | Detail, riwayat pembayaran, kwitansi. W: rekening sekolah + unggah bukti. K: catat pembayaran, ubah, terima/tolak. SA: batalkan, aktifkan kembali |
| `/dashboard/pembayaran` (W); `/mudarris/pembayaran` (SA, G) | SA, G (`keuangan` `lihat`, tanpa aksi), W | K: antrean verifikasi + semua pembayaran dengan saringan. W: riwayat + kwitansi |
| `/mudarris/keuangan/jenis-tagihan` | SA | Jenis tagihan per tahun ajaran |
| `/mudarris/keuangan/keringanan` | SA, G (`keuangan` `lihat`; ubah untuk K) | Keringanan persen/rupiah per murid dan jenis tagihan |
| `/mudarris/keuangan/laporan` | SA, G (`keuangan` `lihat`) | Ringkasan, grafik per bulan, tabel per bulan dan per jenis, unduh Excel |
| `/mudarris/keuangan/tunggakan` | SA, G (`keuangan` `lihat`) | Murid dengan tagihan terlambat dan kontak walinya; tombol Kirim Pengumuman |
| `/dashboard/kegiatan` (W); `/mudarris/kegiatan` (SA, G) | SA, G, W (lihat) | SA/G: feed + saringan kelas + cari, tombol Catat Kegiatan. W: feed kelas anak aktif |
| `/mudarris/kegiatan/baru` | SA, G | Form kegiatan + unggah foto (maks 10); `?kelas=` memilih kelas awal |
| `/dashboard/kegiatan/[id]` (W); `/mudarris/kegiatan/[id]` (SA, G) | SA, G, W | Detail + galeri + lightbox; pembuat/SA: ubah, hapus, kelola foto (keterangan, urutan, hapus, tambah) |
| `/mudarris/rapor` | SA, G | G: kelas + semester → murid + status → buat/isi. SA: Menunggu Review, Semua Rapor, Kelas Saya |
| `/mudarris/rapor/[id]` | SA, G | Editor (pembuat saat draft/revisi, SA saat diajukan) atau tampilan; ajukan, terbitkan, minta revisi, tarik; pratinjau PDF |
| `/dashboard/pengumuman` (W); `/mudarris/pengumuman` (SA, G) | SA, G, W (lihat) | Feed (disematkan di atas, penanda lampiran); SA/G: tab Semua/Terbit/Draft, cari, Tulis Pengumuman |
| `/mudarris/pengumuman/baru` | SA, G | Form Tiptap + sasaran + lampiran opsional (satu PDF atau gambar, maksimal 5 MB); `?dari=tunggakan&kelas=` terisi murid penunggak (K) |
| `/dashboard/pengumuman/[id]` (W); `/mudarris/pengumuman/[id]`, `/[id]/ubah` (SA, G) | SA, G, W / penulis, SA | Detail dengan kartu lampiran; ubah (termasuk ganti atau hapus lampiran) dan hapus untuk penulis dan SA |
| `/dashboard/agenda` (W); `/mudarris/agenda` (SA, G) | SA (kelola), G, W | Kalender bulanan + daftar (`?bulan=`, `?hari=`); SA tambah/ubah/hapus |
| `/mudarris/absensi` | SA, G | Status hari ini, tombol Absen Masuk / Absen Pulang, Izin atau Sakit, Pulang Lebih Awal, kartu akses absen susulan (swafoto tanpa lokasi), alur lokasi + foto (kamera; galeri untuk izin, sakit, pulang lebih awal), tampilan error kamera, lima hari terakhir |
| `/mudarris/absensi/riwayat` | SA, G | Riwayat pribadi per bulan (`?bulan=`) dengan foto |
| `/mudarris/absensi/rekap` | SA, G (`laporan_absensi` `lihat`; koreksi untuk `kelola`, kecuali absensi sendiri) | Tab Harian (bawaan, `?tanggal=`): semua peserta di satu tanggal, koreksi status, Catat Absen Masuk, Catat Absen Pulang. Tab Harian juga memuat akses absen susulan (beri dan cabut untuk Kepala Sekolah). Tab Bulanan (`?tab=bulanan`): rekap per peserta untuk 1–3 bulan (`?bulan=`, `?rentang=`), detail per hari (`?peserta=`), koreksi status, Catat Absen Pulang, Unduh Excel dan Unduh PDF. Koreksi dan pencatatan boleh membawa lampiran foto atau PDF |
| `/mudarris/pengaturan/absensi` | SA | Peta lokasi sekolah, radius, batas akurasi, jam, tanggal mulai, hari kerja, tanggal libur, masa simpan foto |
| `/dashboard/*`, `/mudarris/*` lain | | 404 di dalam kerangka area masing-masing (`[...lainnya]`), status HTTP 404 |
| `/api/auth/staff/google`, `/api/auth/staff/login`, `/api/auth/wali/login`, `/api/auth/logout`, `/api/auth/sesi-habis` | route handler | BFF sesi |
| `/api/proxy/[...path]` | route handler | Proxy ke backend |
| `/api/revalidate` | route handler (SA, G dengan `konten_website` atau `pengumuman` `kelola`) | Buang cache data publik per tag setelah konten website disimpan |

Route lain mengikuti B4 dan ditambahkan per fase. `/api/auth/me` tidak dibuat (disetujui di Fase 0): sesi dibaca lewat `/api/proxy/auth/me`. `/api/revalidate` (disetujui di Fase 0) dibuat di Fase 7 bersama penyimpanan CMS, memakai tag di `TAG_PUBLIK` (`src/lib/constants/sekolah.ts`).

Menu sidebar dibangun dari satu konfigurasi (`src/lib/navigation.ts`) berisi role dan izin modul tiap menu. Semua route B4 di atas sudah punya halaman.

## Rencana perbaikan berikutnya

- **File gambar pengaturan yang tidak jadi disimpan (F7-3)**: dikerjakan di backend (branch `be/bersihkan-gambar`). `POST /pengaturan/upload` langsung menyimpan file ke folder `pengaturan/`, sedangkan path-nya baru tercatat saat tab CMS disimpan, jadi gambar yang batal disimpan tertinggal. Perintah `pengaturan:bersihkan-gambar` berjalan harian pukul 02:00 WIB dan menghapus file di folder itu yang tidak dipakai pengaturan mana pun dan terakhir diubah lebih dari sehari lalu; batas sehari menjaga gambar yang masih menunggu disimpan di form yang terbuka. FE tidak berubah.
- **Lampiran di Pengumuman**: selesai. Disetujui pemilik repo: satu file PDF atau gambar, maksimal 5 MB, dan lampiran pengumuman publik bisa diunduh pengunjung website. Kontraknya di `docs/kontrak-api-lampiran-pengumuman.md` dan ringkasannya di A2.9, A3, A4, A7, dan B4 `PROMPT_FE_TK.md`. Backend selesai lewat PR #17 (`be/lampiran-pengumuman`, test SQLite dan MariaDB, `api.json` sudah memuat lampiran). FE selesai lewat PR #21 (`fe/lampiran-pengumuman`) dan diuji bersama backend asli (lihat "Keputusan lampiran pengumuman" dan Changelog).

## Saran dari Claude

Usulan di luar desain saat ini, belum dibuat karena ditunda pemilik repo:

- **Payment gateway**: pembayaran tagihan langsung dari aplikasi (misalnya Midtrans atau Xendit) supaya wali tidak perlu mengunggah bukti transfer dan Kepala Sekolah tidak perlu memverifikasi manual. Belum dibuat karena desain memakai transfer manual dan butuh akun serta biaya dari penyedia. Pemilik repo menaruhnya di urutan belakang.
- **Push notification (FCM)**: notifikasi langsung ke HP untuk aplikasi Flutter nanti. Belum dibuat karena aplikasi HP belum ada; notifikasi sekarang hanya di dalam web. Ditunda sampai aplikasi Flutter dibuat.

## Deploy

Production berjalan dengan Docker sejak 2026-12-05 di VPS, di belakang Nginx dengan TLS dari certbot. Image dibangun dari `Dockerfile` repo ini dan dijalankan sebagai service `fe` di `deploy/compose.yaml` repo backend (jaringan host, hanya mendengar `127.0.0.1:3000`). `BE_API_URL` dan `NEXT_PUBLIC_GOOGLE_CLIENT_ID` dibaca saat build.

Memperbarui FE di server:

```bash
git -C <folder FE> pull
cd <folder deploy di repo BE>
docker compose up -d --build fe
```

Syarat yang harus tetap dipenuhi:

1. **Reverse proxy di depan Next.js wajib**, dan harus mengisi `X-Forwarded-For` dengan IP klien (vhost production: `proxy_set_header X-Forwarded-For $remote_addr;`) serta meneruskan `Host` asli, karena cek asal request memakai `Host`. Next.js hanya mengisi header ini dari IP socket kalau request belum membawanya. Tanpa reverse proxy, pengunjung bisa mengirim `X-Forwarded-For` palsu yang lalu diteruskan ke backend, dan rate limit per IP bisa diakali. Laravel memakai IP paling kanan yang bukan proxy tepercaya, yaitu IP yang ditambahkan reverse proxy.
2. **`TRUSTED_PROXIES` di backend** wajib berisi IP server FE (Next.js), ditambah reverse proxy di depan backend kalau ada. Tanpa itu semua pengunjung dihitung sebagai satu IP (IP server FE).
3. **`BE_API_URL`** harus alamat backend yang bisa dibuka browser (bukan hostname jaringan internal), karena host signed URL file private diambil dari request yang diterima backend.
4. HTTPS di produksi: cookie sesi memakai flag `Secure` saat `NODE_ENV=production`, dan HSTS dipasang di reverse proxy. Absensi juga butuh HTTPS, karena browser hanya membuka kamera dan lokasi di secure context (https atau `localhost`).
5. Batas body di reverse proxy minimal 55 MB (unggahan kegiatan 10 foto × 5 MB). PHP backend: `post_max_size` minimal `55M`, dan `upload_max_filesize` disamakan dengan `post_max_size` (misalnya `55M`). Batas 5 MB per file dijaga validasi backend. Kalau `upload_max_filesize` lebih kecil (misalnya tepat `5M`, atau `2M` bawaan), file di atasnya ditolak PHP lebih dulu dengan pesan dari batas `php.ini`, misalnya "Maaf, lampiran gagal diunggah karena ukurannya lebih dari 5 MB. Pilih file yang lebih kecil.", bukan "Ukuran lampiran maksimal 5 MB." dari aplikasi (temuan sesi backend `be/lampiran-pengumuman`; pesannya diperjelas di backend PR #19).
6. **Masuk dengan Google**: `NEXT_PUBLIC_GOOGLE_CLIENT_ID` diisi sebelum `npm run build`, dan origin FE produksi (misalnya `https://tkta8.sch.id`) didaftarkan di Authorized JavaScript origins Client ID itu di Google Cloud Console. Backend memakai Client ID yang sama di `GOOGLE_CLIENT_ID`.

## Changelog

### Judul kolom tabel dan bahasa formal (branch `fe/bahasa-formal`)

Masukan Key sesudah mencoba web: tabelnya cukup diperjelas judul kolomnya, dan bahasanya dibuat lebih formal.

- `TableHead`: judul kolom dari abu-abu bobot 700 menjadi `foreground` bobot 800, dan 14 px mulai layar 1280 px. Di bawah itu tetap 12 px: ukuran 13 px pun sudah memotong judul Pengumuman di Hak Akses Guru dan tombol Unduh Kwitansi di 768 px. Garis, bingkai, latar, dan jarak tidak berubah. Diukur di 15 halaman bertabel: tidak ada yang meluber di 1280 px, dan di 768 serta 1024 px tabelnya sama atau sedikit lebih sempit daripada sebelumnya.
- Riwayat Pembayaran: nama murid ditebalkan, sama dengan tabel Tagihan.
- Sekitar 210 kalimat di halaman publik, PPDB, login, dashboard semua role, dialog, validasi, toast, dan `src/lib` ditulis ulang dengan padanan di Bagian C3 `PROMPT_FE_TK.md`. Aplikasi Android memakai padanan yang sama.
- Pita unduh: "Gunakan Aplikasi" dan "Tersedia notifikasi", tetap satu baris di 320 px.
- `check:slop` menjalankan `scripts/cek-bahasa.mjs`, yang membaca teks UI lewat pohon sintaks TypeScript, jadi komentar tidak ikut tertangkap dan kalimat JSX yang berganti baris tetap terbaca.
- Pesan dari backend belum diubah dan masih memakai "bisa", "sudah punya", "jadi", dan "kalau", jadi satu halaman bisa menampilkan dua gaya sampai backend menyusul.

### Tampilan semua role (branch `fe/unduh-semua-role`)

Semua halaman dibuka sebagai pengunjung, wali, guru, Bendahara, Admin Website, dan Kepala Sekolah di 360 dan 1280 px.

- Ajakan memasang app untuk semua role, hanya di Android: pita "Pakai aplikasinya" di beranda, antara topbar dan salam. Sesudah "Unduh" atau "Tutup" ditekan, pita hilang dan ikon unduh tampil di kiri lonceng di semua halaman. Tombol di blok salam dan prop `aksi` di `SapaanBeranda` dihapus. Jangan di-deploy sebelum app 1.1.0 terbit, karena versi sebelumnya belum menerima akun guru.
- Pilihannya di cookie `tk_unduh` (365 hari), milik HP dan bukan akun, jadi `hapusCookieSesi()` tidak menghapusnya. Kedua layout dashboard membacanya bersama `User-Agent` lewat `tampilanUnduh()` (`src/lib/unduh-aplikasi.ts`), sehingga HTML pertama sudah benar.
- Topbar HP: logo, menu, lonceng, dan akun tidak lagi menyusut di bawah 44 px. Kalau ikon unduh tampil, foto anak di pemilih anak disembunyikan di bawah 412 px supaya namanya terbaca. Nama sekolah boleh dua baris. Cincin fokusnya putih karena yang hijau tidak terlihat di atas hijau.
- HP: ringkasan PPDB, Jenis Tagihan (jadi kartu), keterangan foto, misi, tanggal libur, kepala data anak dan detail wali, serta nama sekolah di navbar tidak lagi terjepit atau terpotong.
- Teks per role: badge "Tampil di website" hanya untuk penulis, dan keadaan kosong Notifikasi berbeda untuk wali dan staf.
- Murid: guru tanpa izin `data_murid` tidak melihat saringan kelompok dan status, dan saringan kelas hanya tampil kalau kelasnya lebih dari satu.
- Rapor: "Isi Rapor" hanya untuk guru pembuatnya (`pembuatBisaIsi` di `src/lib/rapor.ts`); guru lain mendapat "Buka".
- Ubah Pengumuman: kelas penerima yang sudah tersimpan selalu terlihat walau tidak diampu pengguna.
- `DeretTab` dan `DaftarMenu` menggulir tab dan menu yang sedang dibuka sampai terlihat. Tab tunggal di Pengaturan Admin Website dihapus.
- Tautan kembali ditambahkan di sebelas halaman detail dan formulir yang belum punya.
- `formatRupiah` memakai spasi tidak terputus, dan jam pengaturan ditulis dengan titik (`formatJamPengaturan`) seperti jam absensi.
- Backend, belum diubah: `GET /kelas` hanya berisi kelas yang diampu untuk semua guru, jadi Bendahara tidak bisa menyaring kelas lain dan Admin Website tidak bisa memilih kelas lain sebagai penerima pengumuman.
- Kartu "Absensi hari ini" paling atas di beranda guru dan Kepala Sekolah (`KartuAbsensiHariIni`). Isinya dari `ringkasanAbsenHariIni()` di `src/lib/absensi.ts`, yang memakai aturan `langkahAbsen()`. Satu tombol, hanya kalau backend menyatakan jamnya terbuka atau ada akses susulan.
- Absensi di beranda dimuat bersama halaman (`ambilAbsensiHariIni` dan `HydrationBoundary`), jadi tinggi kartu langsung pasti. Kalau gagal, kartunya mengambil sendiri di browser; memuat dan galatnya hanya di kartu itu.
- Detail murid: Wali murid beserta nomornya di bawah identitas, sebelum formulir. Hak aksesnya tidak berubah.
- `DaftarMenu`: efeknya sempat mengembalikan hasil `scrollIntoView()`. Di Chrome baru hasilnya Promise, sehingga setiap pindah menu berakhir di halaman galat. Dibetulkan, dan pola itu sekarang ditolak ESLint (`no-restricted-syntax`).
- `npm test` memuat `scripts/muat-modul-test.mjs` supaya test bisa memakai alias `@/` dan file `.tsx`.
- Test baru: 17 keadaan kartu absensi, pita dan ikon unduh tiap role, siapa yang bisa mengisi rapor, serta format rupiah dan jam. Belum diuji: HP sungguhan, Safari, Firefox, TalkBack, dan isi dialog; keyboard hanya diuji sampai tombol kartu absensi.

### Tombol unduh aplikasi Android (branch `fe/unduh-aplikasi`)

- Beranda wali, guru, dan Kepala Sekolah menampilkan tombol unduh di kanan tanggal, di blok hijau paling atas. Sejak branch `fe/unduh-semua-role` tombol ini diganti pita dan ikon.
- Hanya tampil kalau peramban menyebut Android. Dibaca di server dari header `User-Agent`, jadi tidak ada elemen yang muncul belakangan. APK tidak bisa dipasang di iPhone.
- Untuk guru dan Kepala Sekolah labelnya "Unduh Aplikasi Wali", karena aplikasinya baru menerima akun wali murid. Sejak branch `fe/unduh-semua-role` tulisannya sama untuk semua role.
- `src/app/aplikasi/[berkas]/route.ts` mengalihkan ke GitHub Releases, hanya untuk dua nama file. Pengalihan ini tidak ditaruh di `next.config.ts` karena file itu bertanda `skip-worktree` di laptop pemilik repo, jadi perubahannya tidak ikut commit.
- Rilis di GitHub harus terbit sebelum branch ini di-deploy. Tanpa rilis, tombolnya membuka halaman 404 GitHub.

### Sisa temuan audit Desember (branch `fe/temuan-sisa-desember`; backend `be/temuan-sisa-desember`)

Dirilis bersama backend, karena password awal wali berubah dari tanggal lahir anak menjadi kode di kartu akun.

- Semua teks yang menyebut tanggal lahir sebagai password awal diganti: `/login`, ganti password awal, tambah murid, Murid Menunggu NIS (tabel, Excel, dan dialog), kartu akun, dan wali tertaut. Keterangan "tanggal lahir berubah, password ikut berubah" di ubah murid dihapus karena sudah tidak berlaku.
- Detail wali: setelah Reset Password, password awalnya (`password_awal`) tampil dengan tombol salin sampai halaman ditinggalkan. Dialognya menyebut anak yang sama dengan backend (NIS yang menjadi username didahulukan).
- Hasil import murid: laporan baris gagal diunduh sebagai .xlsx dari `laporan_gagal`, bukan CSV buatan browser.
- `KolomPassword`: tanpa huruf besar otomatis, koreksi otomatis, dan pemeriksa ejaan saat password ditampilkan.
- Formulir guru meminta alamat Gmail, karena login Google pertama hanya diterima untuk Gmail dan Google Workspace.
- `api.d.ts`, Bagian A `PROMPT_FE_TK.md`, dan `docs/kontrak-api-fitur-baru.md` disamakan dengan backend.
- Detail murid tidak lagi lebih lebar dari layar HP: nama tagihan boleh turun baris, dan statusnya di bawah nominal di layar kecil. Detail wali juga pas di 320 px.
- Pengecekan: lint, typecheck, 9 test, build, `check:slop`; browser lokal di 375, 768, dan 1322 px dengan backend uji (SQLite sementara, DemoSeeder): login wali, ganti password awal, reset password, dan import dengan baris gagal. Belum diuji sebagai guru, di HP sungguhan, Safari, dan Firefox.

### Tabel import di HP dan tombol di layar sentuh (branch `fe/peringatan-isian`)

- Di bawah 768 px, pratinjau import murid dan isi NIS menampilkan hasil pemeriksaan di bawah nama, jadi alasan baris ditolak terbaca tanpa menggeser tabel.
- Tombol, `select` di kepala halaman, tombol unggah gambar, saringan segmen, dan item menu kini minimal 44 px di perangkat sentuh (`pointer-coarse:`) selebar apa pun, termasuk tablet. Dengan mouse ukurannya tidak berubah (keputusan S10).
- Masih di bawah 44 px di layar sentuh: toolbar editor teks, pemilih ikon, tombol hapus tanggal libur, dan tautan di kartu data kurang.
- Test: lint, typecheck, 9 tes, `check:slop`, build; browser lokal (BE `91aecce`, SQLite sementara) di 375, 768, dan 1322 px. Aturan sentuh diuji dengan memaksa media query, belum di tablet sungguhan.

### Temuan rendah: profil guru Kepala Sekolah, ganti email, peta, dan notifikasi (branch `fe/peringatan-isian`)

- Halaman Profil Saya milik Kepala Sekolah punya tautan "Profil guru saya" (daftar guru tidak memuat akunnya), dan keterangan emailnya menunjuk ke sana.
- Sesudah Kepala Sekolah mengganti email sendiri, `useUbahGuru` membuang cookie lewat `/api/auth/logout` lalu memuat penuh `/mudarris/login?email=diganti`, yang menampilkan pesan konfirmasi. Navigasi lunak tidak cukup: penangan 401 di Providers menimpanya.
- Aturan alamat peta di form CMS dan di landing memakai satu pola yang sama dengan BE (`POLA_SEMATAN_PETA`, ada testnya).
- Klik notifikasi bertanya dulu kalau ada isian belum disimpan, dan tujuannya disaring `amankanTujuan`.
- Jangkar di halaman yang sama (misalnya "Lewati ke konten") tidak lagi memunculkan peringatan isian belum disimpan.

### Peringatan isian belum disimpan: tombol Kembali, pindah tab, dan ganti tanggal (branch `fe/peringatan-isian`)

- Isian absensi murid tidak lagi hilang diam-diam saat pindah tab, ganti tanggal, atau menekan Kembali/Maju. Tab dan tanggal memakai `bolehTinggalkanIsian()`; tab detail kelas jadi `activationMode="manual"` (panah hanya memindah fokus, Enter/Spasi membuka). Tab Hari Sekolah ikut terjaga.
- Kembali/Maju ditangani di `usePeringatanBelumDisimpan`, jadi berlaku juga untuk form lain yang memakainya. Listener `popstate` dipasang di `src/instrumentation-client.ts`: listener dipanggil menurut urutan pemasangan (capture tidak mendahului), dan router Next yang jalan lebih dulu langsung melepas form sebelum sempat bertanya. Navigation API tidak dipakai untuk membatalkan karena tekanan Kembali kedua tanpa interaksi tidak bisa dibatalkan.
- Keterangan absensi dibandingkan sesudah `trim`, karena BE memangkasnya saat menyimpan.
- Belum ditangkap: pindah halaman lewat kode, yaitu klik notifikasi (`router.push` di `item-notifikasi.tsx`).
- Test: lint, typecheck, 8 tes, `check:slop`, build; `next start` + BE `91aecce` (SQLite sementara + `DemoSeeder`), login Kepala Sekolah, di lebar 1189 dan 375 px: tab, tanggal, Kembali (berulang dan loncat dua entri), Maju, tautan menu, sesudah disimpan, keyboard, dan tab Pengaturan. Panel uji menjawab dialog asli dengan Batal tanpa menampilkannya, jadi tampilan dialog belum dilihat.

### Menyamakan kontrak BE sesudah audit 2026-12-24 (branch `fe/kontrak-be-desember`)

- Form ubah guru: isian "Password Anda" muncul saat Kepala Sekolah mengubah email akunnya sendiri, karena BE sekarang mewajibkan `current_password`. Sesudah disimpan BE mencabut semua sesi, jadi keterangannya menyebut harus masuk lagi.
- `src/types/api.d.ts` dibuat ulang dan Bagian A `PROMPT_FE_TK.md` disamakan dengan `PROMPT_BE_TK.md` (BE PR #42).
- Tambah anak: anak yang tautannya diatur sekolah sekarang dibalas di isian `nis`, dan form sudah menampilkannya tanpa perubahan.
- Sesudah diuji di browser (2026-12-25): `current_password` hanya dikirim kalau email sendiri memang berubah, profil Kepala Sekolah punya keterangan email sendiri, dan tombol tampilkan password 44 px di semua lebar.
- Pengecekan: lint, typecheck, 8 tes, build, `check:slop`, dan uji browser dengan BE lokal (SQLite + DemoSeeder).

### Deploy audit 2026-12-24 (Keyanffz/TK_TA8_FE#55)

- Merge `66bed16` di-deploy ke VPS dengan `git pull`, `docker compose build fe`, lalu `docker compose up -d --no-deps fe`. Hanya container `fe` yang dibuat ulang.
- Rollback: `docker tag tkta8-fe:sebelum-audit tkta8-fe:latest`, lalu `docker compose up -d --no-deps fe`.
- Cek production: header keamanan terpasang dan `X-Powered-By` hilang; halaman publik dan login 200; optimizer menolak file lokal selain logo; POST dari origin asing 403; peta, galeri, dan 9 foto album tampil; log container tanpa error.
- CI pertama gagal di typecheck karena `BE_API_URL` hanya dipasang di langkah build; variabelnya dipindah ke level job.
- Belum: HSTS di Nginx, dan uji fitur yang butuh login di production.

### Audit 2026-12-24 Fase 6: tes, CI, dan kerapian (branch `fe/audit-001`)

- S7: `npm test` menjalankan `node --test` bawaan Node 24 untuk `auth/redirect`, `tanggal`, dan `api/multipart` (8 tes). Impor berakhiran `.ts` butuh `allowImportingTsExtensions` di `tsconfig.json`. Workflow `.github/workflows/ci.yml` menjalankan lint, typecheck, test, `check:slop`, dan build.
- R3: `penanda-langkah.tsx` pindah ke `components/shared/`, supaya `formulir-murid` dan `ppdb` tidak saling impor.
- R4: key `["dashboard"]` yang ditulis manual di 12 tempat diganti `queryKeys.dashboardSemua`.
- R6: bagian Deploy di `README.md` dan `dokumentasi.md` menulis production yang berjalan di Docker.

### Audit 2026-12-24 Fase 5: tampilan dan aksesibilitas (branch `fe/audit-001`)

- S9, kontras: teks di atas hijau tidak lagi memakai warna transparan (`/85`, `/90`, `/95`). Label hubungan di kartu anak dan pemilih anak memakai `bg-primary-strong`, hover di atas hijau jadi `bg-primary-strong`.
- S10, target sentuh: semua kontrol minimal 44 px di layar di bawah 768 px (tombol, tab, menu, radio, switch, pilihan tanggal, chip, tautan nama, zoom peta). Di desktop ukurannya tidak berubah. Aturan zoom Leaflet ada di luar `@layer` karena CSS bawaan Leaflet tidak berlapis.
- R1: pilihan status absensi murid dan pemilih ikon website memakai `RadioGroup`, jadi Tab pindah antar murid dan panah mengganti status, dengan cincin fokus.
- R8: pesan yang menggantikan seluruh halaman (galat muat, data tidak ditemukan) memakai `h1` (`KotakPesan` prop `judulUtama`); tingkat judul yang terlompat diberi `h2`, sebagian `sr-only`.
- R9: semua persen memakai koma (`angkaRingkas`). R10: kolom Data di log aktivitas menulis "-" kalau isinya sama dengan kolom Jenis. R11: `select` memakai kursor pointer.
- A7: daftar murid tanpa hasil punya tombol "Hapus Saringan". A8: beranda wali tidak mengulang jumlah kalau hanya ada satu tagihan.
- Test: build + `next start` terhadap backend lokal. Skrip ukur di 375 x 812 (kontras teks, tingkat judul, target di bawah 44 px, luapan) pada halaman publik, login dan lupa password, portal wali, dan area staf (Kepala Sekolah dan guru): kontras lolos, satu `h1` per halaman tanpa lompatan, tanpa luapan, tidak ada target di bawah 44 px pada halaman yang diukur. Di 1280 px tombol tetap 40 px dan centang 20 px. Keyboard di absensi (Tab, panah) dan pemilih ikon diuji, absensi tersimpan; "Hapus Saringan" mengosongkan pencarian dan saringan; laporan menulis "82,7% lunas".

### Audit 2026-12-24 Fase 4: sesi habis staf dan tombol Tautkan Wali (branch `fe/audit-001`)

- T7: staf yang sesinya habis saat halaman terbuka diarahkan ke `/mudarris/login?next=...`, bukan ke login wali. Area staf dikenali dari path, karena cookie `tk_role` sudah dihapus proxy dan cache user bisa kosong. Query yang ditolak sesudah pindah ke halaman login tidak mengalihkan lagi, supaya `?next=` pertama tidak tertimpa.
- T6: Kepala Sekolah bisa menautkan akun wali yang sudah ada dari detail murid (`POST /murid/{id}/wali`), misalnya ayah setelah ibu. Dialog berisi pencarian nama, NIS, atau nomor HP (20 hasil pertama), akun yang sudah tertaut tidak bisa dipilih, dan hubungan wajib dipilih. Tombolnya juga tampil saat belum ada wali; wali pertama otomatis kontak utama. Guru tidak melihat tombol ini. Komponen baru `murid/dialog-tautkan-wali.tsx`, hook `useTautkanWali`.
- Test: build + `next start` terhadap backend lokal. Token dicabut saat halaman terbuka: staf di `/mudarris/tagihan` dan wali di `/dashboard/tagihan` ke login masing-masing dengan `?next=`, lalu kembali ke halaman itu sesudah masuk. Tautkan wali kedua dan wali pertama (notifikasi muncul, fokus kembali ke tombol); akun yang sudah tertaut tampil nonaktif dan API menjawab 422 "... sudah tertaut ke ..."; guru tidak melihat tombol; 375 px tanpa meluber, `Escape` menutup dialog.

### Audit 2026-12-24 Fase 3: pengerasan keamanan (branch `fe/audit-001`)

- T4: kompres gambar berjalan tanpa web worker (`useWebWorker: false`). Worker milik `browser-image-compression` memuat skripnya dari `cdn.jsdelivr.net`, jadi skrip pihak ketiga jalan di browser guru dan wali. Foto JPEG 12 MP (9,7 MB) jadi 1008 KB dalam kurang dari 1 detik di laptop; di HP lama UI bisa terasa berhenti sebentar.
- T5: `poweredByHeader: false` dan empat header untuk semua path: `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy` (kamera dan lokasi hanya untuk situs ini, mikrofon mati). CSP tidak dipasang. HSTS tugas Nginx.
- R2: optimizer gambar hanya menerima `/logo-tk.png` dari path lokal (`images.localPatterns`); path lokal lain dijawab 400. Gambar `/storage` backend tidak berubah.
- S5: `/api/auth/sesi-habis` memeriksa token ke backend dulu. Sesi yang masih berlaku, atau yang tidak bisa diperiksa karena backend mati, tidak dikeluarkan lewat tautan dari situs lain.
- R7: `amankanTujuan` menolak `?next=` yang path-nya menjadi `//...` sesudah titik dinormalkan (misalnya `/.//situs`).
- S3: tidak ada perubahan kode. Vhost FE di VPS menimpa `X-Forwarded-For` dengan `$remote_addr`, jadi nilai kiriman klien tidak sampai ke backend.
- S4: cek asal request hanya memakai `Host`. Reverse proxy wajib meneruskan `Host` asli (vhost VPS dan `tkta8-fe.test` sudah `Host $host`).
- Test: build + `next start` terhadap backend lokal. `curl` untuk header, optimizer (200 untuk logo dan `/storage`, 400 untuk path lokal lain), sesi habis (token berlaku, token ditolak, backend mati, `next` jahat), dan cek origin (403 untuk origin asing, juga dengan `X-Forwarded-Host` palsu); 13 kasus `?next=`; unggah foto di Catat Kegiatan tanpa `Worker` dan tanpa request ke host luar. Peta hanya bisa dicek di production (data uji tanpa peta).

### Audit 2026-12-24 Fase 2: isian yang belum disimpan tidak lagi hilang (branch `fe/audit-001`)

- T1, absensi murid: isian dibuat ulang hanya kalau catatan dari server berubah (`key` dibentuk dari isi data, bukan `dataUpdatedAt`). Sebelumnya tanda Sakit atau Izin yang belum disimpan kembali ke Hadir saat guru balik ke tab sesudah lebih dari 60 detik.
- T3, muat ulang gagal: semua cek `isError` milik query diganti `isLoadingError` (54 file) dan `TabelData` memakai `!data`, jadi galat hanya menggantikan halaman kalau datanya belum pernah termuat. Riwayat absen terbaru tetap mengambil bulan lalu sesudah muat ulang gagal, `retry: false` di `useDetailRapor` dibuang, dan `isError` milik mutation tidak diubah. Akibat yang disengaja: kalau muat ulang di latar gagal, data lama tetap tampil tanpa pemberitahuan.
- S6, peringatan keluar: `usePeringatanBelumDisimpan` dipasang di editor rapor, form pengumuman, form data murid, isian NIS massal, dan absensi murid. Belum ditangkap: tombol Kembali browser, pindah tab di dalam halaman (misalnya Absensi ke Murid), dan ganti tanggal absensi.
- S8, unggah: file yang ditolak (format, PDF lebih dari 5 MB, gagal diproses, lewat batas) tidak lagi membatalkan file lain, dan namanya disebut di pesan. Daftar file disalin sebelum `await`, karena mengosongkan input juga mengosongkan `FileList` yang sama.
- Test: `next build` + `next start`, backend `a2b873a` (SQLite sementara + `DemoSeeder`), akun uji lewat token. Sakit bertahan sesudah muat ulang (`Date.now` dimajukan 61 detik), simpan dan ganti tanggal jalan; editor rapor mempertahankan teks saat backend dimatikan, tab yang dibuka saat backend mati menampilkan `GalatMuat`; konfirmasi muncul di absensi, rapor, dan data murid yang diubah, tidak muncul sesudah disimpan atau pada form yang tidak disentuh; 2 foto + 1 `.txt` di Catat Kegiatan memasukkan 2 foto, batas 10 foto memberi pesan, tanpa meluber di 375 px.

### Dependensi: Next 16.5.3 dan sharp 0.35.6 (branch `fe/audit-001`)

- `package.json`: `next` dan `eslint-config-next` 16.3.6 ke 16.5.3 (celah critical Image Optimization di Next 16.3.6 dan sharp 0.35.4). `sharp` ikut naik ke 0.35.6 lewat `next`.
- `package.json`: `shadcn` 4.21.0 di `dependencies` menjadi 4.24.1 di `devDependencies`, karena hanya `shadcn/tailwind.css` yang dipakai saat build. Perubahan CSS di versi ini hanya utility `shimmer`, yang tidak dipakai.
- `package-lock.json`: `npm audit fix` tanpa `--force`. Sisa satu temuan dibereskan dengan `zod` 4.6.5 ke 4.6.7 (dependensi langsung yang versinya dipaku, jadi tidak ikut `npm audit fix`). `npm audit` dari 27 temuan (2 critical, 9 high) menjadi 0.
- `next.config.ts` tidak berubah; `dangerouslyAllowLocalIP` dan `remotePatterns` masih berlaku di 16.5.3.
- Test: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run check:slop`, `npm run build`, `docker build`. Container hasil build dengan backend `a2b873a` (SQLite sementara + `DemoSeeder`, host `be.localhost` diarahkan ke `127.0.0.1` seperti VPS): 120 URL `/_next/image` foto galeri dan 6 lainnya 200, URL di luar pola 400; login Kepala Sekolah, penjaga route, proxy, logout; beranda, pengaturan absensi (peta), dan album galeri di browser tanpa error console. Sesudah `zod` naik, `npm ci`, lint, typecheck, `check:slop`, build, dan `docker build` diulang; di container, validasi form kosong (login wali, ganti password, PPDB langkah 1) menampilkan pesannya dan login wali dengan akun demo sampai ke Ganti Password. Belum: deploy ke VPS.

### Galeri berjalan di landing: semua foto membesar, jeda hanya di atas foto (branch `fe/galeri-berjalan-hover`)

- `src/components/features/landing/galeri-terbaru.tsx`: foto ulangan tidak lagi `inert`. `inert` mematikan hover dan klik, jadi hanya foto salinan pertama (7 dari 28 di production) yang membesar dan bisa dibuka. Ulangan tetap `aria-hidden`, tautannya `tabIndex={-1}` supaya tetap dilewati Tab dan pembaca layar.
- `src/app/globals.css`: jalur berhenti hanya saat kursor di atas foto, foto ditekan, atau ada fokus di dalamnya (`:has(.kartu-foto:is(:hover, :active))`, `:focus-within`). Sebelumnya `:hover` di seluruh jalur, sehingga ruang 40 px di atas/bawah foto dan celah antarfoto ikut menghentikannya.
- Test: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop`. Browser bawaan ke `next dev` + backend lokal (1024 px): kursor di foto ulangan (indeks 9) membesar 1,15x dan jalur berhenti; kursor di ruang atas dan bawah jalur tanpa foto, jalur tetap berjalan. Belum: HP sungguhan (tekan foto), deploy.

### Foto galeri tidak tampil di production (branch `fe/gambar-galeri-vps`)

- `next.config.ts`: `images.dangerouslyAllowLocalIP` selalu `true`. Sejak pindah ke VPS Hostinger, `/etc/hosts` VPS mengarahkan `api.tarbiyathulathfal8.cloud` ke `127.0.0.1`, sehingga optimizer gambar Next menolak semua foto `/storage` (log `fe`: "hostname resolved to private IP", browser menerima 400 `"url" parameter is not allowed`). Syarat lama hanya melihat hostname `BE_API_URL`, jadi hanya berlaku di laptop. Yang boleh diambil optimizer tetap hanya `/storage/**` backend sendiri lewat `remotePatterns`.
- Test: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop`. Uji `next start` dengan `BE_API_URL=http://be.localhost:8765/api/v1` (resolve ke `::1`, meniru VPS) dan server file sementara: `/_next/image` untuk `/storage/galeri/x.png` 200 `image/png`, URL di luar pola tetap 400. Belum: build ulang container `fe` di VPS dan cek galeri production di browser.

### Import murid menerima Excel rekapan guru (branch `fe/import-excel-guru`, belum commit)

- `src/lib/api/murid.ts`: tipe `BawaanImportMurid` dan `BerkasImportMurid`; pratinjau dan simpan import mengirim `agama` dan `tanggal_masuk` kalau diisi.
- `src/components/features/murid/import/wizard-import.tsx`: isian "Agama bawaan" dan "Tanggal masuk bawaan" di langkah Unggah File; teks langkah Unduh Template diperbarui.
- `src/types/api.d.ts`: hasil `npm run gen:api`.
- `PROMPT_FE_TK.md` (Bagian A disamakan dengan backend, baris route import), `docs/kontrak-api-fitur-baru.md` (salinan identik dengan backend), `dokumentasi.md`.
- Test: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop`. Uji browser halaman `/mudarris/murid/import` (`next start` terhadap backend lokal (`php -S`) dengan database SQLite sementara dan token uji, dicabut setelahnya): file Excel gaya guru buatan sendiri (9 baris data, blok ganda, judul dua baris) diperiksa tanpa nilai bawaan (9 baris ditolak dengan pesan agama dan tanggal masuk, terbaca di tabel pratinjau), lalu dengan Islam dan 13 Juli 2026 (7 valid; baris 8 tanpa alamat dan baris 14 kembar dengan baris 4 ditolak, nomor baris sesuai Excel), diimpor, dan 7 murid tampil di daftar murid dengan badge "Data belum lengkap". Tidak diuji: HP, tampilan lebar layar desktop, impor template lama lewat UI.

### Tombol Detail Kelas di daftar kelas (`main`, belum commit)

- `src/components/features/kelas/daftar-kelas.tsx`: kartu kelas punya tombol hijau "Detail" kecil di sebelah kanan bar kuota murid yang menuju `/mudarris/kelas/[id]` (versi pertama berupa tombol outline selebar kartu, dinilai jelek). Sebelumnya hanya nama kelas yang bisa diklik, sehingga jalan ke daftar murid tidak kelihatan. Berlaku untuk Kepala Sekolah dan guru (komponen daftar dipakai keduanya); tautan di nama kelas tetap ada. Lint, typecheck, build, dan `check:slop` lolos; belum dicek di browser.

### Perbaikan redirect setelah login (branch `fe/redirect-aman`, belum commit)

- `src/lib/auth/redirect.ts`: `amankanTujuan()` menolak backslash dan karakter kontrol, lalu memeriksa origin hasil parse URL. Lint, typecheck, dan `check:slop` lolos.
- Backend menambah `POST /murid/{id}/wali` (Kepala Sekolah menautkan wali kedua); tipe dan tombol di FE belum dibuat.

### Sesi berakhir setelah 1 hari tidak dipakai (`main`, belum commit)

- Perubahan di backend (`sanctum.batas_tidak_dipakai`). FE tidak berubah: token yang ditolak memberi 401, lalu alur yang sudah ada (`/api/auth/sesi-habis` untuk render server, proxy untuk browser) menghapus cookie dan membuka halaman login. Dicek dengan curl ke `next start` port 3000: `/mudarris` dengan token basi 307 ke `sesi-habis`, lalu 307 ke `/mudarris/login?next=%2Fmudarris` dengan `tk_token`, `tk_role`, dan `tk_anak` dihapus. Cookie tetap 30 hari karena backend yang memutuskan.
- `PROMPT_FE_TK.md` B3: aturan 1 hari tidak dipakai.

### Revisi menjelang uji coba di sekolah (`main`, belum commit)

- `app/globals.css`: `kartu-tautan` tanpa garis bawah (latar, bayangan, `.panah-kartu`; aturan hover di luar `@layer`), `gerak-masuk` memakai keyframe baru `masuk-halus`.
- `components/features/beranda/kepala-sekolah/perlu-tindakan.tsx`: kartu putih atau hijau tua, tanpa kuning dan tanpa putaran ikon.
- `components/features/formulir-murid/{data-kurang.tsx,label-field.ts}`: kartu Data belum lengkap per bagian, `fieldKurang()` mengembalikan `bagian`, `BAGIAN_FORMULIR`, `JUDUL_BAGIAN_FORMULIR`.
- `components/features/murid/detail-murid.tsx`: Lengkapi Data di kepala kartu Data belum lengkap, badge kelas netral/menunggu.
- `components/features/notifikasi/item-notifikasi.tsx`: belum dibaca hijau muda dengan titik hijau.
- `components/layout/dashboard/daftar-menu.tsx`, `components/features/beranda/daftar-ringkas.tsx`, `components/features/beranda/wali/kartu-anak.tsx`, `components/features/wali/daftar-anak.tsx`: putaran saat hover dihapus.

### Informasi dobel dalam satu halaman (`main`, belum commit)

- `components/features/landing/{hero.tsx,pita-ppdb.tsx,profil-sekolah.tsx,galeri-terbaru.tsx}`, `components/layout/publik/footer-publik.tsx`: alamat, tombol PPDB, naungan, dan judul album tidak berulang.
- `components/features/tagihan/detail-tagihan.tsx`, `components/features/formulir-murid/ringkasan-formulir.tsx`, `components/features/murid/detail-murid.tsx`, `components/features/wali/data-anak.tsx`, `app/dashboard/(halaman)/kegiatan/page.tsx`: baris dan badge yang sama dengan isi di dekatnya dihapus.
- Test: lint, typecheck, build, check:slop; teks halaman diambil lewat iframe di browser bawaan (`next dev`, token uji wali dan Kepala Sekolah dicabut), lalu halaman yang diubah dicek ulang dan di-screenshot (hero, Kontak dan footer, galeri).

### Gerak landing dan dashboard wali (`main`, belum commit)

- `app/globals.css`: keyframe muncul diperhalus dan tanpa keadaan akhir (`backwards`), efek `naik`, `gerak-tampil`, `gerak-halaman`, `masuk-bergiliran`, `gerak-pil`, `gerak-ayun-sebentar`; urutan `--i` juga untuk `.masuk-bergiliran`.
- `components/shared/{muncul.tsx,judul-bagian.tsx}`: efek `naik`, judul section memakai `<Muncul efek="naik">`.
- `components/features/landing/hero.tsx`: foto/logo hero `gerak-tampil`.
- `app/dashboard/(halaman)/template.tsx` (baru): pembungkus `gerak-halaman`.
- `components/layout/dashboard/bottom-nav-wali.tsx`: penanda terpilih `gerak-pil`, ikon tidak lagi pop.
- `components/features/beranda/wali/{beranda-wali.tsx,kartu-tagihan.tsx}`, `components/features/beranda/daftar-ringkas.tsx`: blok beranda bergiliran, ikon terlambat berayun sebentar, umpan balik sentuh baris.
- Test: lint, typecheck, build, check:slop. Browser bawaan ke `next dev` port 3000: landing 1280 px (efek muncul jalan saat digulir, miring kartu program tetap -1,2 derajat setelah animasi); dashboard wali 375 px dengan token uji wali (dicabut): beranda bergiliran 0-280 ms, pindah Tagihan/Kegiatan/Beranda memasang ulang template dan menjalankan `masuk-halus`, penanda menu bawah menjalankan `pil`, sesudahnya `translate: none`.

### Revisi review landing dan PPDB (branch `fe/revisi-review-landing-ppdb`, dari `main`)

- `app/globals.css`: `.angkat` dihapus; `kartu-tautan`, `kartu-foto`, `panah-melesat`, `jalur-galeri` (foto yang disentuh maju dan membesar), keyframe `melesat`, `jalan-galeri`. `kartu-ayun` dan tombol jeda galeri sempat dibuat lalu dihapus setelah dicek pemilik repo.
- Kartu tautan (`kartu-tautan`): `perlu-tindakan.tsx`, `beranda-guru.tsx`, `tagihan-wali.tsx`, `feed-pengumuman.tsx`, `detail-wali-murid.tsx`. Kartu foto (`kartu-foto`): `kartu-kegiatan.tsx`, `kegiatan-ringkas.tsx`, `daftar-album.tsx`, `fasilitas.tsx`. `program.tsx`: efek hover kartu dan putaran perisai dihapus. `daftar-kelas.tsx`: efek hover dihapus. Panah `panah-melesat` di `panel-beranda.tsx`, `kartu-tagihan.tsx`, `pita-ppdb.tsx`, `perlu-tindakan.tsx`, landing.
- `lib/api/publik.ts`: `ambilFotoGaleriTerbaru()` dan tipe `FotoGaleriTerbaru`. `app/(public)/page.tsx`: 6 album, maksimal 16 foto. `landing/galeri-terbaru.tsx`: galeri berjalan (server component).
- `landing/pengumuman-agenda.tsx`: tautan Semua pengumuman di bawah daftar.
- `formulir-murid/kolom-formulir.tsx`: `angkaDesimal`. `langkah-data-anak.tsx`, `langkah-kesehatan.tsx`, `form-orang-tua.tsx`: placeholder, `bersihkan` untuk isian angka, tinggi dan berat `inputMode="numeric"`. `skema.ts`: contoh pesan berat badan 17.
- `formulir-murid/langkah-orang-tua.tsx`: teks kontak utama kosong ditegaskan. `ppdb/berkas-dibawa.tsx`: tampilan kotak hijau bernomor. `ppdb/form-pendaftaran.tsx`: pesan draf dipulihkan hilang saat pindah langkah.

### Revisi formulir pendaftaran murid baru (branch `fe/revisi-formulir-ppdb`, dari `main`)

- `formulir-murid/kolom-formulir.tsx`: `IsianTeks` menerima `bersihkan`; `hanyaAngka` dan `tanpaSpasi` diekspor.
- `formulir-murid/langkah-data-anak.tsx`: nama panggilan `tanpaSpasi`, NIK `hanyaAngka`, pertanyaan status yatim/piatu dihapus, "Anak ke-" satu baris dengan jumlah saudara.
- `formulir-murid/form-orang-tua.tsx`: pilihan "Masih hidup" / "Sudah meninggal" untuk ayah dan ibu; pesan yatim/piatu dihapus.
- `ppdb/draf-pendaftaran.ts` (baru): hook draf isian PPDB. `ppdb/form-pendaftaran.tsx`: prop `kunciDraf`, banner "Isian sebelumnya dipulihkan" dengan tombol Mulai dari awal. `daftar-ppdb-publik.tsx`, `daftar-ppdb-wali.tsx` (prop `idAkun`), `dashboard/(halaman)/ppdb/daftar/page.tsx`: meneruskan kunci.
- `formulir-murid/langkah-orang-tua.tsx`: tombol Hapus Data Wali di atas bagian Wali dan mengosongkan isian wali, teks kontak utama kosong diringkas.
- `formulir-murid/skema.ts`: regex nama panggilan, `statusDariKeadaan()`. `isian.ts`: status awal `tidak`. `label-field.ts`: field `status_yatim_piatu` pindah ke langkah Orang Tua dengan label "Keadaan ayah dan ibu". `ringkasan-formulir.tsx`: baris status yatim/piatu dihapus.
- `lib/constants/formulir.ts`: `LABEL_STATUS_YATIM_PIATU` dan `OPSI_STATUS_YATIM_PIATU` dihapus (tidak terpakai lagi).
- `shared/judul-halaman.tsx`: prop `warnaTepi`. `app/(public)/ppdb/daftar/page.tsx` dan `ppdb/daftar-ppdb-publik.tsx`: latar hijau muda dan kartu formulir.

### Formulir data murid sesuai formulir resmi sekolah (branch `fe/formulir-murid`, dari `main`)

Kontrak backend: `docs/kontrak-api-fitur-baru.md` bagian 8 (PR backend `be/formulir-murid`).

- `scripts/gen-api.mjs`: juga menulis `src/types/enum-api.ts` (`NILAI_ENUM`). `src/types/domain.ts`: tipe enum formulir, `OrangTua`, `BerkasFisik`.
- `lib/constants/formulir.ts` (baru): label dan opsi enum formulir. `label.ts`: `LABEL_PERAN_ORANG_TUA`, label `mengundurkan_diri`, `AGAMA` dihapus (diganti `OPSI_AGAMA`). `status.ts`: nada `mengundurkan_diri`.
- `components/features/formulir-murid/` (baru): `skema.ts`, `isian.ts`, `label-field.ts`, `kolom-formulir.tsx`, `langkah-data-anak.tsx`, `langkah-kesehatan.tsx`, `langkah-orang-tua.tsx`, `form-orang-tua.tsx`, `ringkasan-formulir.tsx`, `wizard-formulir.tsx`, `data-kurang.tsx`, `berkas-fisik.tsx`.
- PPDB: `form-pendaftaran.tsx` dan `skema-pendaftaran.ts` ditulis ulang (4 langkah, pernyataan, "Anda sebagai" untuk wali login); `langkah-data-anak.tsx`, `langkah-orang-tua.tsx`, `ringkasan-pendaftaran.tsx` lama dihapus; `penanda-langkah.tsx` bisa diklik; teks status di `hasil-status-ppdb.tsx`, `pendaftaran-saya.tsx`, `daftar-ppdb-publik.tsx`.
- PPDB Kepala Sekolah: `detail-pendaftaran.tsx` (ringkasan formulir, berkas, alasan mundur), `aksi-pendaftaran.tsx` (baru; verifikasi, terima, tolak, mengundurkan diri, batalkan mundur), `dialog-terima.tsx` (peringatan berkas), `daftar-pendaftar.tsx` (tab Mengundurkan diri, kolom baru). `dialog-konfirmasi.tsx`: `alasanOpsional`.
- Murid: `form-murid.tsx` (wizard staf), `tambah-murid.tsx`, `ubah-murid.tsx` + `ubah/page.tsx` (`?langkah=konfirmasi`), `detail-murid.tsx` (badge, data kurang, formulir, berkas), `daftar-murid.tsx` (badge dan saringan kelengkapan), import: teks petunjuk dan kolom Kontak utama di pratinjau.
- Beranda: kartu "Data murid belum lengkap" di Perlu Tindakan (grid 2/4 kolom); pengingat di beranda wali.
- Wali: `daftar-anak.tsx` (badge, Lihat/Lengkapi Data), `data-anak.tsx` dan `lengkapi-data-anak.tsx` (baru), route `/dashboard/anak/[id]`.
- API: `multipart.ts` (objek bertingkat, `kirimKosong`), `murid.ts` (filter `data_lengkap`, `useBerkasMurid`, ubah murid mengisi cache detail), `ppdb.ts` (`useBerkasPendaftaran`, `useMundurPendaftaran`, `useBatalkanMundur`), `wali.ts` (`useLengkapiDataAnak`).

Pengecekan: `npm run gen:api`, lint, typecheck, build (68 halaman), `check:slop` bersih. FE tidak punya test otomatis. Tidak dicek di browser dan tanpa screenshot sesuai permintaan pemilik repo; Delivery Gate anti-slop dicek dari kode.

### NIS murid diisi Kepala Sekolah (branch `fe/nis-manual`, dari `main`)

Pasangan backend `be/nis-manual`. Bagian A disalin dari PROMPT BE (commit pertama branch ini); B4 diperbarui untuk halaman baru. Alasan di "Keputusan NIS murid diisi Kepala Sekolah".

File baru:
- `src/app/mudarris/(halaman)/murid/menunggu-nis/page.tsx`: halaman Murid Menunggu NIS (khusus Kepala Sekolah).
- `src/components/features/murid/nis/tabel-isi-nis.tsx`: tabel murid menunggu NIS dengan isian per baris, Simpan Semua, dan dialog konfirmasi.
- `src/components/features/murid/nis/import-nis.tsx` dan `tabel-pratinjau-nis.tsx`: isi NIS lewat Excel dan tabel hasil pemeriksaannya.
- `src/components/features/murid/dialog-nis-murid.tsx`: isi atau ubah NIS di detail murid.

File yang diubah:
- `src/types/api.d.ts` (hasil `gen:api`), `src/types/domain.ts` (`PratinjauNis`, `BarisNis`, `HasilSimpanNis`), `src/lib/api/murid.ts` (saringan `menungguNis`, hook isi NIS, tabel, dan import NIS), `src/lib/format.ts` (`formatNis`).
- Tampilan NIS lewat `formatNis` di daftar murid, alumni, detail kelas, absensi murid, rapor (kelas, review, detail), keringanan, tunggakan, kenaikan kelas, detail wali murid, dan pemilih murid.
- `detail-murid.tsx` dan halaman detail: tombol Isi/Ubah NIS untuk Kepala Sekolah, badge Menunggu NIS, kartu akun hanya kalau NIS ada. `kartu-akun-murid.tsx`: nama file aman untuk garis miring. `wali-tertaut.tsx`: keterangan kosong untuk murid tanpa NIS.
- Halaman Murid: tombol Murid Menunggu NIS (SA) dan deskripsi baru. `perlu-tindakan.tsx`: kartu Murid menunggu NIS. `lib/constants/notifikasi.ts`: `username_diubah`.
- Teks yang menyebut NIS atau akun wali otomatis: Tambah Murid (deskripsi, toast), Import Murid (deskripsi, `hasil-import.tsx` tanpa `akun_wali_dibuat`), dialog Terima PPDB, detail pendaftaran, PPDB wali (`pendaftaran-saya.tsx`), kartu anak wali (`daftar-anak.tsx`).
- `tagihan-murid.tsx`: tautan Semua tagihan untuk murid tanpa NIS mencari nama lengkap.

Uji browser (diminta pemilik repo, backend `TK_TA8_uji`, token uji sudah dicabut): beranda Kepala Sekolah, tabel isi NIS (dobel ditandai, konfirmasi, simpan, baris gagal tetap terisi), pratinjau Excel, Isi/Ubah NIS di detail murid (pesan NIS terpakai, peringatan username), daftar murid, dialog Terima PPDB dan detail pendaftaran, kartu anak wali. Temuan yang diperbaiki: isian tabel di-mount ulang setiap huruf (kolom dipindah ke level modul, nilai lewat context), tabel bergeser saat NIS pertama diketik (teks petunjuk tetap, jumlah di tombol), kartu ketiga Perlu Tindakan sendirian (3 kolom di layar lebar), dan "Nama · -" di detail murid tanpa NIS. Belum dicek: tampilan notifikasi `username_diubah` di sisi wali.

Pengecekan: `npm run gen:api`, `npm run lint`, `npm run typecheck`, `npm run build` (halaman `/mudarris/murid/menunggu-nis` ikut terbangun), `npm run check:slop` bersih. FE tidak punya test otomatis. Tampilan tidak dicek di browser (diminta pemilik repo, dicek sendiri); Delivery Gate anti-slop diperiksa dari kode: tombol punya aksi nyata, tabel punya state memuat/kosong/galat, isian punya label (`aria-label` di tabel, label di dialog), dialog bisa ditutup Escape, tanpa em dash di teks baru.

### Temuan kecil uji browser (branch `fe/temuan-kecil-uji`, dari `main`)

Pasangan backend `be/temuan-kecil-uji` (nama peserta di log absensi). Bagian A diperbarui (A6, teks onboarding) dan tetap identik dengan PROMPT BE; B4 baris onboarding diperjelas. Alasan di "Keputusan temuan kecil uji browser".

- `PROMPT_FE_TK.md`: A6 "nama, no HP, alamat, pekerjaan wajib; NIK opsional"; B4 `/dashboard/onboarding` sama.
- `tabel-log-aktivitas.tsx`: `LABEL_SUBJEK` untuk subjek tanpa halaman detail.
- `pesan-akses-ditolak.tsx`: toast dengan `id: "akses-ditolak"`.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Browser bawaan app dengan backend `be/temuan-kecil-uji`: beri lalu cabut akses susulan Linda, log aktivitas menampilkan "Memberi/Mencabut akses absen masuk susulan Linda 2026-11-14" dengan kolom Data "Akses absen susulan", entri akun dan pembayaran berlabel "Akun" dan "Pembayaran"; guru membuka `/mudarris/hak-akses` dan diarahkan ke beranda dengan satu toast.

### Perbaikan dari uji browser (branch `fe/perbaikan-uji-browser`, dari `main`)

Pasangan backend `be/perbaikan-uji-browser` (teks izin Keuangan). Alasan tiap perubahan di "Keputusan perbaikan uji browser".

- `kolom-teks.tsx` (`KolomPilih`): `key={Children.count(children)}` pada `<select>`.
- `beranda-guru.tsx` dan `mudarris/(halaman)/tagihan/page.tsx`: teks tagihan menyebut wali kelas mencatat pembayaran tunai.
- `detail-tagihan.tsx`: pengecekan wali kelas juga untuk peran `keuangan-lihat`.
- `galat-muat.tsx`: 404 tampil "Data tidak ditemukan" dengan tautan ke beranda, tanpa Muat Ulang.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Browser bawaan app dengan backend asli (`localhost:3000`, database dev):
- Kepala Sekolah: tab PPDB menampilkan 2027/2028 dan form tidak dianggap berubah; dialog Ubah Kelas TK A1 menampilkan tahun ajaran, wali kelas Nafi, dan pendamping Rina; keterangan izin Keuangan di dialog Atur Izin sudah tanpa verifikasi.
- Wali kelas Nafi: teks baru di beranda dan daftar tagihan; `/mudarris/kelas/2` tampil "Data tidak ditemukan" dengan tombol Kembali ke Beranda.
- Wali TA20250022: `/dashboard/kegiatan/1` tampil "Data tidak ditemukan" dengan tautan ke `/dashboard`; tidak ada error di console.
- Belum diuji di browser: Catat Pembayaran untuk wali kelas yang juga punya izin lihat keuangan (tidak ada guru seperti itu di data demo).

### Jam absensi per rentang tanggal (branch `fe/jam-tanggal`, di atas `fe/jam-absensi`)

Pasangan backend `be/jam-tanggal` (kunci `absensi.jam_tanggal`, misalnya Ramadan; didahulukan dari jam khusus per hari dan jam bawaan). Bagian A disalin ulang; B4 dan B9 diperbarui.

- Pengaturan Absensi, bagian Jam absen: daftar Jam per tanggal (`jam-per-tanggal.tsx`) di bawah Jam per hari. Tiap rentang berisi keterangan, tanggal mulai, tanggal selesai, jam masuk, dan jam pulang; rentang baru diisi dari jam bawaan.
- Isian jam masuk dan pulang sekarang dipakai di tiga tempat (jam bawaan, jam khusus, jam per tanggal), jadi dipisah ke `IsianJam` (`isian-jam.tsx`).
- Skema form: `jam_tanggal` dengan urutan jam yang sama (`denganUrutanJam()`), selesai tidak sebelum mulai, dan rentang yang bertumpuk ditandai di rentang yang mulai belakangan, sama dengan backend.
- Saat disimpan, `jam_tanggal` di form diurutkan per tanggal mulai (`urutkanJamTanggal()`), karena backend memeriksa rentang bertumpuk setelah mengurutkan dan nomor di kunci error mengikuti urutan itu. `fieldUntukGalat()` memetakan `absensi.jam_tanggal.<n>.<bagian>` ke kolomnya.
- Halaman Absensi tidak berubah; jam hari ini dari `GET /absensi/hari-ini` sudah memakai jam per tanggal.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Chromium 390 px dengan backend `be/jam-tanggal`, sebagai Kepala Sekolah:
- dua rentang yang bertumpuk dan keterangan kosong ditolak di form;
- setelah diperbaiki, tersimpan, dan setelah dimuat ulang tampil urut tanggal mulai;
- halaman Absensi Jumat 13 November menampilkan jam rentang itu ("07:30–09:30, terlambat setelah 08:00").

Belum diuji: HP sungguhan, pesan error backend `absensi.jam_tanggal.<n>` di form (pemeriksaan browser menangkapnya lebih dulu).

### Jam absensi per hari (branch `fe/jam-absensi`)

Pasangan backend `be/jam-absensi`. Keputusan di "Keputusan jam absensi per hari".

Baru: `src/components/features/pengaturan/absensi/bagian-jam-absen.tsx`.

Diubah: `form-pengaturan-absensi.tsx` (memakai `BagianJamAbsen`, melepas jam khusus saat hari kerja dilepas, `fieldUntukGalat()`), `skema-pengaturan-absensi.ts` (`jam_khusus`, `denganUrutanJam()`, `fieldUntukGalat()`; `FIELD_PER_KUNCI` tidak diekspor lagi), `src/lib/api/pengaturan-dashboard.ts` (`absensi.jam_khusus` di `skemaAbsensi`), `src/types/api.d.ts` (generate ulang; hanya deskripsi), `PROMPT_FE_TK.md` (Bagian A, B4, B9).

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih (Node 24.22.3). Uji di Chromium (Playwright, 390 × 844) dengan backend `be/jam-absensi` di MariaDB berisi data demo, masuk sebagai Kepala Sekolah: Jumat diberi Jam khusus, batas terlambat 09:30 setelah jam tutup ditolak di form ("Jam tutup harus setelah jam buka dan tidak sebelum batas terlambat."), jam 06:30/07:00/08:00 dan pulang 10:00/11:30 tersimpan dan terbaca lagi setelah muat ulang; halaman Absensi hari Jumat 13 November menampilkan "06:30–08:00, terlambat setelah 07:00" dan "10:00–11:30"; tab Bulanan Agustus–Oktober: Unduh Excel (`rekap-absensi-2026-08-sampai-2026-10.xlsx`, sheet Rekap Absensi dan Harian, 632 baris harian) dan Unduh PDF (25 halaman); Lihat per Hari menampilkan jam masuk dan pulang. Console browser hanya berisi kegagalan memuat sumber luar yang diblokir jaringan container (tile peta). Belum diuji: HP sungguhan, pesan error backend `absensi.jam_khusus.<n>` di form (pemeriksaan browser selalu menangkapnya lebih dulu).
### Audit dan perbaikan AI-slop (branch `fe/anti-slop`)

Pasangan backend `be/anti-slop`. Temuan dan usulan di "Audit AI-slop".

Diubah: `beranda-kepala-sekolah.tsx`, `kelola-foto.tsx`, `daftar-tanggal-libur.tsx`, `wizard-kenaikan.tsx`, `dialog-konfirmasi.tsx`, `form-info-wali.tsx`, `src/types/domain.ts`, `src/lib/api/dashboard.ts`, `src/lib/format.ts`, `scripts/check-slop.sh`.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Chromium 390 px dengan backend lokal: beranda Kepala Sekolah bulan November (tanpa tagihan jatuh tempo) menampilkan keadaan kosong, tombol Tambah Tanggal di Pengaturan Absensi, tanpa error di console. Label lain dicek lewat kode.
### Pesan error per kolom di tab pengaturan (branch `fe/pesan-error-pengaturan`)

Disetujui pemilik repo dari usulan audit AI-slop. `pesanErrorPengaturan()` (`src/lib/api/pengaturan-dashboard.ts`) mencari kunci error berawalan `items.`, padahal backend mengirim kunci pengaturan tanpa awalan (`keuangan.hari_pengingat`, `landing.program.0.judul`). Akibatnya pesan VALIDATION_ERROR di tab Tagihan, PPDB, Hero, Program, Keunggulan, dan Fasilitas tidak pernah terpasang di kolomnya dan hanya muncul sebagai toast umum. Sekarang awalannya kunci itu sendiri.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Chromium 390 px, masuk sebagai Kepala Sekolah, balasan `PUT /pengaturan` dicegat Playwright dan diganti 422 dengan kunci error berbentuk sama dengan backend (`keuangan.hari_pengingat`): pesan tampil di bawah kolom Hari pengingat, tidak sebagai toast. Bentuk kunci error backend dijaga test `PengaturanTest` di backend.
### Usulan tampilan dari audit AI-slop (branch `fe/usulan-tampilan`)

Disetujui pemilik repo dari usulan audit (`fe/anti-slop`, nomor 7–9). Backend tidak berubah.

- Beranda Kepala Sekolah: empat kartu angka berikon yang sama (`kartu-angka.tsx`, dihapus) diganti `RingkasanSekolah` (`beranda/kepala-sekolah/ringkasan-sekolah.tsx`): satu kartu berisi murid aktif, guru aktif, kelas, dan wali murid, tanpa ikon, kotak 2 × 2 di HP dan satu baris di layar lebar. Tiap angka menaut ke daftarnya (Murid, Guru, Kelas, Wali Murid). Panel Perlu Tindakan di atasnya tetap yang paling menonjol.
- Landing: pil kuning nama yayasan di atas judul hero menjadi baris teks di bawah judul; label Visi dan Misi tidak lagi huruf kapital berjarak lebar.
- Rekap Absensi tab Bulanan: di layar di bawah breakpoint `lg` (64rem), detail per hari dibuka di dalam kartu peserta yang dipilih, bukan di bawah semua kartu. Di layar lebar tetap di kolom kanan. Lebar layar dibaca lewat `matchMedia` (`useDuaKolom`, `useSyncExternalStore`), supaya detail hanya dirender sekali dan tidak ada judul ganda.

Pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:slop` bersih. Chromium 390 px dan 1280 px dengan backend lokal: hero dan Visi/Misi di HP, ringkasan sekolah di HP dan desktop, Lihat per Hari di HP (detail di dalam kartu) dan desktop (kolom kanan, satu judul detail), tanpa error di console.

### Keputusan pemilik repo atas pertanyaan R3–R6 (branch `fe/keputusan-revisi`)

Pasangan backend `be/keputusan-revisi`. `api.d.ts` di-generate ulang. Keputusan di "Keputusan pemilik repo atas pertanyaan R3–R6".

Baru: `src/components/features/kelas/hari-sekolah-kelas.tsx` (`HariSekolahKelas`), `libur-kelas.tsx` (`LiburKelasBagian`).

Diubah: `detail-kelas.tsx` (tab Hari Sekolah, tab bisa digulir), `src/lib/api/absensi-murid.ts` (`useHariSekolahKelas`, `useUbahHariSekolah`, `useTambahLiburKelas`, `useHapusLiburKelas`), `query-keys.ts` (`absensiMurid.hariSekolah`), `src/lib/constants/notifikasi.ts` (`pembayaran_dibatalkan`), `PROMPT_FE_TK.md` (Bagian A identik dengan backend, B4).

Pengecekan: lint, typecheck, build, `check:slop` bersih. Tab Hari Sekolah dan ikon notifikasi belum dilihat di browser maupun HP, dan tidak diuji lewat proxy `next start`; endpoint backend-nya diuji di repo backend ke database uji.

### Revisi sekolah R7: image Docker (branch `fe/docker`)

Pasangan backend `be/docker` (compose, contoh env, `docs/docker.md`).

Baru: `Dockerfile`, `.dockerignore`. Diubah: `next.config.ts` (`output: "standalone"`). `allowedDevOrigins` untuk trycloudflare tetap perubahan lokal.

Pengecekan: lint, typecheck, build, `check:slop`. Build image lewat `docker compose build` dan `docker compose up` di laptop: `/`, `/login`, `/mudarris/login`, `/ppdb`, `/ppdb/status`, `/pengumuman` 200; login Kepala Sekolah lewat BFF lalu `/mudarris` 200; unggah gambar lewat `/api/proxy`; `/_next/image` untuk gambar dari `/storage` backend 200. Tampilan belum dilihat di browser.

### Revisi sekolah R6: unduh rapor satu kelas (branch `fe/ekspor-rapor-kelas`)

Pasangan backend `be/ekspor-rapor-kelas`. `api.d.ts` di-generate ulang.

Diubah: `tombol-pdf-rapor.tsx` (`TombolPdfRaporKelas`), `rapor-kelas.tsx`, `review-rapor.tsx`, `src/lib/api/rapor.ts` (`ambilPdfRaporKelas`), `src/lib/api/unduh.ts` (`slugNamaBerkas`, dipakai juga `rekap-absensi-murid.tsx`), `PROMPT_FE_TK.md` (Bagian A identik dengan backend, B4).

Pengecekan: lint, typecheck, build, `check:slop` bersih. Uji curl ke `next start` dengan backend berdatabase uji: `/mudarris/rapor?kelas=&semester=1` (wali kelas) dan `/mudarris/rapor?tab=semua&kelas=&semester=1` (Kepala Sekolah) membalas 200; PDF satu kelas lewat `/api/proxy` (4 halaman). Tampilan belum diuji di browser.

### Revisi sekolah R5: absensi murid di detail kelas (branch `fe/absensi-murid`)

Pasangan backend `be/absensi-murid`. `api.d.ts` di-generate ulang. Keputusan di "Keputusan revisi sekolah R5".

Baru: `src/lib/api/absensi-murid.ts`, `src/components/features/kelas/isian-absensi-murid.tsx`, `rekap-absensi-murid.tsx`.

Diubah: `detail-kelas.tsx` (tab), halaman `/mudarris/kelas/[id]` (`guruId`), `rekap-harian.tsx` (ekspor `PilihTanggal` dan `useTanggalDipilih`), `query-keys.ts`, `label.ts` (`LABEL_STATUS_ABSENSI_MURID`), `domain.ts`, `PROMPT_FE_TK.md` (Bagian A identik dengan backend, B4).

Pengecekan: lint, typecheck, build, `check:slop` bersih. Uji curl ke `next start` yang diarahkan ke backend berdatabase uji: `/mudarris/kelas/[id]` dengan `?tab=absensi` dan `?tab=rekap-absensi` membalas 200 untuk Kepala Sekolah dan wali kelas; lewat `/api/proxy`: simpan absensi satu kelas sebagai wali kelas, ekspor .xlsx dan PDF. Tampilan belum diuji di browser.

### Revisi sekolah R4: ekspor rekap absensi, lampiran koreksi, akses absen susulan (branch `fe/absensi-ekspor-susulan`)

Pasangan backend `be/absensi-ekspor-susulan`. `api.d.ts` di-generate ulang dari `api.json` backend. Keputusan di "Keputusan revisi sekolah R4".

Baru:

- `src/components/features/absensi/absen-susulan.tsx` (`DaftarAksesSusulan`, `AlurAbsenSusulan`), `akses-susulan-harian.tsx` (`AksesSusulanHarian`).

Diubah:

- `src/lib/api/absensi.ts`: ekspor dengan `format`, koreksi dan pencatatan multipart dengan `lampiran`, `useBeriAksesSusulan`, `useCabutAksesSusulan`, `useAbsenSusulan`.
- `rekap-absensi.tsx` (Unduh Excel dan Unduh PDF, `pemberiSusulanId`), `rekap-harian.tsx` (akses susulan per peserta), `dialog-koreksi-absensi.tsx` (lampiran), `daftar-absensi-harian.tsx` (tautan lampiran, penanda Susulan, aksi bertumpuk), `halaman-absensi.tsx` (akses dan alur susulan, penanda Susulan), halaman `/mudarris/absensi/rekap`.
- `src/types/domain.ts` (`AksesAbsenSusulan`), `src/lib/constants/notifikasi.ts`.
- `PROMPT_FE_TK.md` Bagian A (identik dengan backend) dan Bagian B (B4, B9).

Pengecekan: lint, typecheck, build, `check:slop` bersih. Uji curl ke `next start` yang diarahkan ke backend berdatabase uji: `/mudarris/absensi/rekap` (Harian dan Bulanan), `/mudarris/absensi`, `/mudarris/absensi/riwayat` untuk Kepala Sekolah dan guru membalas 200; lewat `/api/proxy`: ekspor .xlsx dan PDF, beri akses pulang susulan (201), absen pulang susulan multipart sebagai guru (201), dan `PATCH` koreksi multipart dengan lampiran foto yang menggantikan lampiran PDF. Tampilan, dialog, dan kamera belum diuji di browser.

### Revisi sekolah R3: pembayaran tunai dengan cicilan (branch `fe/pembayaran-tunai-cicilan`)

Pasangan backend `be/pembayaran-tunai-cicilan`. `api.d.ts` di-generate ulang dari `api.json` backend. Keputusan di "Keputusan revisi sekolah R3".

Dihapus:

- `src/components/features/tagihan/form-bukti-transfer.tsx`, `rekening-sekolah.tsx`.
- `src/components/features/pembayaran/aksi-verifikasi.tsx`, `antrean-verifikasi.tsx`, `pembayaran-sekolah.tsx`.
- `src/components/features/pengaturan/form-rekening.tsx`; `useTerimaPembayaran`, `useTolakPembayaran`; kunci `keuangan.rekening` di `skemaKeuangan`.

Diubah:

- `dialog-catat-pembayaran.tsx` (jumlah dan tanggal), `aksi-tagihan.tsx` (`bisaCatat`, `bisaUbah`), `detail-tagihan.tsx` (sisa, wali kelas, keterangan untuk wali), `riwayat-pembayaran.tsx` (Batalkan Pembayaran, pembayaran dibatalkan).
- `tabel-tagihan.tsx`, `tagihan-wali.tsx`, `tagihan-murid.tsx`, `daftar-tunggakan.tsx`, `kartu-tagihan.tsx`: memakai `sisa`.
- `riwayat-pembayaran-sekolah.tsx`, `pembayaran-wali.tsx`, halaman `/mudarris/pembayaran`, `/dashboard/tagihan`, `/mudarris/pengaturan`, `halaman-pengaturan.tsx`.
- `perlu-tindakan.tsx`, `beranda-guru.tsx`: tanpa pembayaran menunggu.
- `src/lib/api/tagihan.ts` (body JSON), `pembayaran.ts` (`useBatalkanPembayaran`), `kelas.ts` (`useDetailKelas` bisa dinonaktifkan), `pengaturan-dashboard.ts`, `label.ts`, `status.ts`, `pengumuman-baru.tsx`.
- `PROMPT_FE_TK.md` Bagian A (identik dengan backend) dan Bagian B (B4, B5, B6).

Pengecekan: lint, typecheck, build, `check:slop` bersih. Uji curl ke `next start` yang diarahkan ke backend berdatabase uji: detail tagihan (ada `terbayar` dan `sisa`, tanpa `rekening`), wali kelas mencatat cicilan lewat `/api/proxy` (201), jumlah di atas sisa (422), kwitansi (PDF), Kepala Sekolah membatalkan (200), wali murid mencatat (403), dan enam halaman terkait membalas 200. Tampilan dan dialog belum diuji di browser.

### Revisi sekolah R2: PPDB tanpa unggah berkas dan rapor tertutup untuk wali murid (branch `fe/revisi-kecil`)

Pasangan backend `be/revisi-kecil`. `api.d.ts` di-generate ulang dari `api.json` backend. Keputusan di "Keputusan revisi sekolah R2".

Baru:

- `src/components/features/ppdb/berkas-dibawa.tsx`: daftar berkas yang dibawa ke sekolah.

Dihapus:

- `src/components/features/ppdb/langkah-dokumen.tsx`, `src/components/features/ppdb-sekolah/dokumen-pendaftaran.tsx`, `LABEL_JENIS_DOKUMEN`, tipe `JenisDokumen`.
- `src/app/dashboard/(halaman)/rapor/` (daftar dan detail), `src/components/features/rapor/daftar-rapor-wali.tsx`, `src/components/features/beranda/wali/kartu-rapor.tsx`, `namaFileRapor()`.

Diubah:

- `skema-pendaftaran.ts`, `form-pendaftaran.tsx`, `ringkasan-pendaftaran.tsx`, `daftar-ppdb-publik.tsx`, `daftar-ppdb-wali.tsx`: tanpa field file, body JSON.
- `hasil-status-ppdb.tsx`, `pendaftaran-saya.tsx`, `detail-pendaftaran.tsx`, `daftar-pendaftar.tsx`, `label.ts`, halaman `/ppdb/daftar` dan `/mudarris/ppdb`: teks memakai "berkas" dan menyebut berkas dibawa ke sekolah.
- `beranda-wali.tsx`, `navigation.ts`, `detail-rapor.tsx`, `aksi-rapor.tsx`, `tombol-pdf-rapor.tsx`, `src/proxy.ts`, `(auth)/layout.tsx`: rapor tidak lagi untuk wali murid.
- `daftar-jenis-tagihan.tsx`, `dialog-tagihan-sekali.tsx`: contoh "uang pendidikan".
- `PROMPT_FE_TK.md` Bagian A (identik dengan backend) dan Bagian B, `README.md`.

Pengecekan: lint, typecheck, build, `check:slop` bersih. Belum diuji di browser.

### Revisi sekolah R1: penolakan saat menyimpan murid terlihat di formulir (branch `fe/perbaikan-tambah-murid`)

Pasangan backend `be/perbaikan-tambah-murid` (NISN murid yang dihapus bisa dipakai lagi). Kontrak API tidak berubah, `api.d.ts` tidak di-generate ulang. Keputusan di "Keputusan revisi sekolah R1".

Diubah:

- `src/lib/api/errors.ts`: `terapkanErrorValidasi()` memberi fokus ke field pertama yang ditolak; pesan khusus untuk HTTP 413.
- `src/components/features/murid/form-murid.tsx`: kegagalan selain validasi tampil menetap di atas tombol Simpan.

Pengecekan: lint, typecheck, build, `check:slop` bersih. Belum diuji di browser.

### Judul tab beranda tidak dobel (branch `fe/judul-beranda`)

Judul beranda tertulis "TK Tarbiyatul Athfal 8 | TK Tarbiyatul Athfal 8". Template judul root layout (`%s | nama sekolah`) ikut membungkus `title.default` layout publik. Layout publik kini memakai `title.absolute`, jadi beranda berjudul nama sekolah saja; halaman publik lain tetap "Judul | nama sekolah".

Diubah:

- `src/app/(public)/layout.tsx`: `title.default` menjadi `title.absolute`.

### Ejaan nama sekolah "Tarbiyatul" (branch `fe/ejaan-nama-sekolah`)

Diminta pemilik repo: nama sekolah yang benar "TK Tarbiyatul Athfal 8", tanpa h setelah t. Semua teks yang tampil ke pengguna diganti. Nama repo lama (`BE_TK_Tarbiyathul_athfal_8`, `FE_TK_Tarbiyathul_athfal_8`) di PROMPT tidak diubah karena berupa pengenal. Bagian A tetap identik dengan PROMPT BE.

Diubah:

- `src/app/layout.tsx`: judul bawaan dan template judul halaman.
- `docs/review/font/index.html`: pratinjau font.
- README, PROMPT, dokumentasi.

### Pesan unggahan yang ditolak PHP dari backend (branch `ccr-321f1c6b-kacabx`, PR #22)

Backend PR #19 mengganti pesan "Lampiran gagal diunggah." untuk file yang ditolak PHP dengan pesan yang menyebut sebab dan batas server, misalnya "Maaf, lampiran gagal diunggah karena ukurannya lebih dari 2 MB. Pilih file yang lebih kecil.". Kode FE tidak berubah, karena pesan validasi backend sudah ditampilkan apa adanya di kolomnya. Yang diubah hanya kutipan pesan lama di `README.md` (Deploy) dan `dokumentasi.md` ("Keputusan lampiran pengumuman" nomor 4, Deploy nomor 5).

Uji: build produksi FE yang diarahkan ke backend dengan `upload_max_filesize=2M` menampilkan pesan baru di bawah kolom Lampiran saat PDF 3 MB dikirim (layar HP 390 px). `npm run check:slop` tanpa temuan.

### Lampiran pengumuman di FE dan uji bersama backend asli (branch `fe/lampiran-pengumuman`, PR #21)

Diminta pemilik repo: menyelesaikan langkah 7 kontrak lampiran setelah backend di-merge (PR #17, `2a62d32`), lalu menguji FE bersama backend asli, termasuk uji ulang absensi yang sebelumnya hanya memakai backend tiruan. Branch dibuat dari `claude/modest-clarke-625zwd` (dua commit kontrak); `main` FE belum bergerak sejak itu, jadi tidak perlu rebase. Keputusan ada di "Keputusan lampiran pengumuman".

File baru:
- `src/components/features/pengumuman/kolom-lampiran.tsx`: kolom Lampiran (opsional) dengan lampiran tersimpan, Hapus Lampiran, dan ganti file
- `src/components/features/pengumuman/kartu-lampiran.tsx`: kartu lampiran di detail pengumuman
- `src/components/features/pengumuman/penanda-lampiran.tsx`: ikon klip di daftar pengumuman

File yang diubah:
- `src/types/api.d.ts`: `npm run gen:api` dari `api.json` backend `main` (`lampiran` di `PengumumanResource` dan `PengumumanPublikResource`, `lampiran` dan `hapus_lampiran` di `SimpanPengumumanRequest`, body multipart, path `/public/pengumuman/{slug}/lampiran`)
- `src/types/domain.ts`: `LampiranPengumuman`, `JenisLampiran`
- `src/lib/api/pengumuman.ts`: `useSimpanPengumuman` multipart lewat `keFormData`
- `src/lib/format.ts`: `formatUkuranFile` (dipindah dari `ZonaUnggah`)
- `src/lib/constants/label.ts`: `LABEL_JENIS_LAMPIRAN`
- `src/components/shared/zona-unggah.tsx`: prop `tersimpan`, nama file di pesan penolakan, `formatUkuranFile`
- `src/components/features/pengumuman/form-pengumuman.tsx`, `pengumuman-baru.tsx`, `ubah-pengumuman.tsx`: field `lampiran` dan `hapus_lampiran`, lampiran tersimpan saat mengubah
- `src/components/features/pengumuman/detail-pengumuman.tsx`: kartu lampiran, kalimat file ikut dihapus di dialog hapus
- `src/app/(public)/pengumuman/[slug]/page.tsx`: kartu lampiran
- `src/components/features/pengumuman/feed-pengumuman.tsx`, `src/app/(public)/pengumuman/(daftar)/page.tsx`, `src/components/features/landing/pengumuman-agenda.tsx`, `src/components/features/beranda/daftar-ringkas.tsx`: penanda lampiran
- `docs/kontrak-api-lampiran-pengumuman.md`: disamakan dengan versi backend; kalimat "belum dijalankan" dihapus, rujukan tetap ke `PROMPT_FE_TK.md`
- `PROMPT_FE_TK.md` (B6: pengumuman masuk daftar unggahan multipart), `README.md` (fitur per peran, Deploy), `dokumentasi.md` (status, keputusan, peta route, rencana perbaikan, Deploy)

Hasil pengecekan FE: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan (Node 24.22.1).

Hasil pengecekan backend (`main` `2a62d32`, tanpa perubahan kode): `php artisan test --compact` 1101 test lulus (5396 assertion, SQLite), `composer check:slop` tanpa temuan, Pint dan PHPStan tanpa temuan. Bagian A `PROMPT_FE_TK.md` di branch ini identik dengan `PROMPT_BE_TK.md` di `main` backend (dibandingkan dari "# BAGIAN A" sampai sebelum "# BAGIAN B"). Uji bersama tidak menemukan bug backend, jadi tidak ada PR backend.

Lingkungan uji: container cloud Ubuntu 24.04 tanpa PHP 8.4 dan tanpa database, disiapkan seperti "Yang khusus container dan tidak berlaku di laptop" di dokumentasi backend: PHP 8.5.9 dibangun dari sumber paket Ubuntu (`upload_max_filesize` dan `post_max_size` 55M), MariaDB 10.11.14 dari apt, `phpstan/phpstan` 2.2.16 dari zip hasil clone tag karena unduhan zip GitHub diblokir proxy. Database dev diisi `migrate --seed` dan `DemoSeeder`. Backend lewat `php artisan serve`, FE lewat `npm run build && npm start`, browser Chromium (Playwright, headless) dari skrip di luar repo dengan viewport HP 390 px dan desktop 1280 px. Kepala Sekolah masuk dengan email dan password dari `.env` backend, wali murid dengan NIS dan password dari "Akun seed" backend, dan guru Nur Aini (wali kelas TK A1) lewat token `createToken('web')` dari tinker yang dipasang sebagai cookie `tk_token` (httpOnly) dan `tk_role=guru`.

Uji di browser, 63 pemeriksaan lulus (skrip sempat berhenti di jalankan pertama karena selector dan cara membaca body multipart di Playwright, bukan karena aplikasi), semua screenshot diperiksa:
- a. Kepala Sekolah membuat pengumuman publik dengan PDF: body POST multipart dengan `is_publik` 1, `is_pinned` 0, `publish` 1, dan file `lampiran`; kartu lampiran di detail (nama, "PDF · 1 KB", Buka Lampiran ke tab baru); tab baru menampilkan PDF di viewer Chromium dan isinya sama dengan file asli; penanda klip di daftar dan beranda, tanpa penanda di pengumuman tanpa lampiran; detail di HP tanpa scroll horizontal; kolom `lampiran_*` dan file di disk privat terisi.
- b. Mengubah pengumuman itu: lampiran tersimpan tampil dengan Hapus Lampiran; PNG 2400×1800 menggantikan PDF (PUT multipart tanpa `hapus_lampiran`), nama menjadi "Jadwal Lomba Mewarnai.jpg" dengan "Gambar · 58 KB", pratinjau termuat di dashboard dan halaman publik, file PDF lama terhapus; Hapus Lampiran berganti Batal Hapus dengan fokus tetap di tombol, PUT membawa `hapus_lampiran=1`, kartu dan penanda hilang, ketiga kolom kosong, file terhapus, unduhan publik 404.
- c. `.docx` ditolak dengan "Daftar Perlengkapan Lomba.docx tidak bisa diunggah. Pilih foto (JPG, PNG, WebP) atau PDF." dan PDF 6 MB dengan "Laporan Kegiatan Tahunan.pdf lebih dari 5 MB. Perkecil file PDF-nya atau kirim foto dokumen.", keduanya tanpa request ke backend.
- d. Guru TK A1: sasaran hanya Kelas tertentu dan Murid tertentu, pilihan kelas hanya TK A1, tanpa pilihan tampil di website; pengumuman kelas TK A1 dengan PDF tersimpan. Wali `TA20260011` (anak di TK A1) melihatnya dengan penanda di beranda dan feed, membuka detail, dan signed URL-nya menyajikan file yang sama, juga lewat Buka Lampiran di desktop. Wali `TA20250016` (anak di TK B2) tidak melihatnya di feed, `GET /pengumuman/{id}` dibalas 404, dan halaman detailnya tidak menampilkan isi.
- e. Tanpa login: penanda di daftar publik dan landing, kartu lampiran di `/pengumuman/[slug]` dengan tautan `GET /public/pengumuman/{slug}/lampiran` yang menyajikan PDF (`inline; filename="Surat Edaran Libur Semester.pdf"`, `Cache-Control: no-cache, private`); pengumuman kelas TK A1 membalas 404 di `/pengumuman/[slug]`, tidak ada di daftar publik, dan unduhan publiknya 404.
- f. Guru menghapus pengumuman berlampiran dari detail: dialog menyebut file ikut dihapus, file hilang dari `storage/app/private/pengumuman`, pengumuman terhapus lunak, dan signed URL lama dibalas 404.
- g. Absensi dengan backend asli. Karena uji berjalan Senin dini hari, Pengaturan Absensi diubah sementara lewat `PUT /pengaturan` (titik sekolah sama dengan lokasi tiruan, jam masuk 00:00–21:00, jam pulang 22:00–23:30, hari kerja Senin–Minggu), lalu dikembalikan dan dicek sama dengan nilai awal. Guru: Absen Masuk dengan kamera tiruan Chromium tanpa tombol galeri dan tanpa input file (201, hadir, jarak 0 m); Pulang Lebih Awal dengan foto surat dari galeri (input `accept="image/*"` tanpa `capture`; 201, `pulang_awal` true, badge "Lebih awal"). Kepala Sekolah di browser tanpa persetujuan kamera: tampilan error "Izin kamera ditolak" dengan Muat Ulang, Batal, dan tautan ke Rekap Absensi; Izin dengan foto galeri saat kamera ditolak hanya menampilkan pesan singkat (201, status izin, tanpa koordinat, "tidak perlu absen pulang").

Data uji dibersihkan: pengumuman uji dihapus lewat API (file lampirannya ikut terhapus), baris absensi uji 2 November 2026 beserta fotonya dan antrean notifikasi di tabel `jobs` dihapus, token uji dicabut.

Temuan yang belum diperbaiki (CDN `browser-image-compression`, kedipan "Data tidak ditemukan." setelah hapus, 404 pengumuman untuk wali) ada di "Keputusan lampiran pengumuman".

Belum terverifikasi: HP sungguhan (pemilih file Android dan iPhone, foto HEIC, PDF di browser HP), unggahan lewat jaringan seluler, backend di MySQL 8 produksi, dan pemegang izin kelola pengumuman yang mengganti lampiran pengumuman guru lain.

### Kontrak lampiran pengumuman (branch `claude/modest-clarke-625zwd`)

Diminta pemilik repo, dengan pilihan: satu file PDF atau gambar, maksimal 5 MB, dan lampiran pengumuman publik bisa diunduh pengunjung website. Kode FE belum berubah karena `api.json` backend belum memuatnya. Kode backend ditulis di sesi yang sama (branch `be/lampiran-pengumuman`, belum diuji), dan kontraknya disesuaikan dengan kode itu: lampiran gambar dikecilkan seperti dokumen PPDB (`simpanDokumen()`, lebar 1600 px, JPEG) dan ekstensi nama tampilannya mengikuti file tersimpan. Kontrak disusun dari kode backend yang ada: `MediaService` (disk privat, `EKSTENSI_DOKUMEN`, `UKURAN_MAKSIMAL_KB`, `urlPrivat()`, `responsPrivat()`), kolom `lampiran_path` yang sudah ada di tabel `pengumuman`, dan `PUT` multipart yang sudah dipakai `PUT /murid/{id}` dan `PUT /auth/profil`. Lampiran pengumuman publik memakai endpoint publik beralamat tetap, bukan signed URL, karena halaman publik di-cache (ISR 5 menit) sedangkan signed URL berlaku 30 menit.

File baru:
- `docs/kontrak-api-lampiran-pengumuman.md`: aturan, kolom baru (`lampiran_nama`, `lampiran_ukuran`), field `lampiran` dan `hapus_lampiran` di `POST`/`PUT /pengumuman`, `GET /public/pengumuman/{slug}/lampiran`, bentuk `lampiran` di respons, uji backend yang diharapkan, dan langkah FE setelah backend siap

File yang diubah:
- `PROMPT_FE_TK.md`: A2.9 (lampiran disimpan privat), A3, A4 (kolom lampiran), A7 (endpoint dan bentuk data), B4 (form dan kartu lampiran). Bagian A di prompt backend perlu diubah sama.
- `dokumentasi.md`

Hasil pengecekan: `npm run check:slop` tanpa temuan (hanya dokumen yang berubah).

### README, `package-lock.json`, dan perapian dokumentasi (branch `claude/modest-clarke-625zwd`)

Diminta pemilik repo.

- `README.md`: fitur per peran ditulis ulang sesuai kode (absensi, login Google untuk guru, hak akses guru, status murid, alumni, import; lupa password hanya untuk Kepala Sekolah). Tabel variabel ditambah `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, dan Deploy ditambah syarat HTTPS untuk kamera dan lokasi serta syarat Masuk dengan Google.
- `package-lock.json`: `npm ci` (npm 10 dan 11) gagal karena `@emnapi/core` dan `@emnapi/runtime` tidak tercatat. Lockfile dibuat ulang dengan `npm install --package-lock-only`; tidak ada versi paket yang berubah. Setelahnya `npm ci` berhasil, dan `npm install` tidak mengubah lockfile lagi.
- `dokumentasi.md`: status hak akses (sudah di-merge lewat PR #17), `useSession()` (`izin`, bukan `bisaKelolaKeuangan`), `wajibAkses()` dengan izin modul, kalimat menu sidebar, `tw-animate-css` di tabel stack, catatan `npm ci`, HTTPS untuk absensi di Deploy, dan keputusan pemilik repo tentang saran: payment gateway dan push notification di urutan belakang, lampiran pengumuman disetujui dan dipindah ke "Rencana perbaikan berikutnya".
- `PROMPT_FE_TK.md`: node E3 flowchart A6 menjadi "foto dari kamera atau galeri". Bagian A di prompt backend perlu diubah sama.

Hasil pengecekan: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

### Sumber foto absensi: kamera saja untuk absen masuk dan pulang, galeri untuk izin, sakit, dan pulang lebih awal (branch `claude/modest-clarke-625zwd`)

Diminta pemilik repo. Sebelumnya, kalau kamera tidak bisa dibuka, semua jenis absen jatuh ke input file `capture="user"`, yang di laptop dan browser dalam aplikasi lain membuka pemilih file biasa. Keputusan ada di "Keputusan absensi" nomor 14–16, dan B9 `PROMPT_FE_TK.md` ikut diperbarui.

- Absen masuk dan absen pulang hanya dari kamera. Kamera yang gagal mengganti alur dengan tampilan error per sebab, bergaya halaman 404.
- Izin, sakit, dan pulang lebih awal mendapat tombol Pilih dari Galeri untuk foto surat dokter atau surat izin.
- `HalamanKosong` mendapat prop `tagJudul` dan `className`; halaman 404 dan error yang sudah ada tidak berubah.

File baru:
- `src/components/features/absensi/use-kamera.ts`, `src/components/features/absensi/galat-kamera.tsx`

File yang diubah:
- `src/components/features/absensi/kamera-swafoto.tsx`: tampilan kamera, pratinjau `object-contain`, tombol galeri; input `capture` dihapus
- `src/components/features/absensi/alur-absen.tsx`: `useKamera`, tampilan error untuk absen masuk dan pulang, petunjuk foto surat
- `src/components/features/absensi/halaman-absensi.tsx`: meneruskan `kepalaSekolah` ke alur
- `src/components/shared/halaman-kosong.tsx`: `tagJudul`, `className`
- `src/lib/gambar.ts`: komentar `kompresFotoAbsensi`
- `PROMPT_FE_TK.md` (B9), `dokumentasi.md`

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

Uji di browser memakai Chromium headless lewat Playwright di luar repo, build produksi, viewport HP 390 px (satu skenario desktop 1280 px). Backend asli tidak ada di container, jadi dipakai backend tiruan di luar repo untuk `GET /auth/me`, `GET /absensi/hari-ini` (jam masuk buka, jam pulang buka, boleh pulang lebih awal), `GET /absensi`, `GET /notifikasi/belum-dibaca`, `GET /public/profil`, dan `POST /absensi`. Kamera memakai perangkat tiruan Chromium; galat kamera ditiru dengan mengganti `getUserMedia`. 49 pemeriksaan lulus:
- Absen masuk: tanpa tombol galeri dan tanpa input file; foto kamera terkirim sebagai `image/jpeg` bersama lokasi.
- Tampilan error: judul dan langkah sesuai sebab. Muat Ulang hanya untuk izin ditolak dan benar memuat ulang halaman. Coba Lagi untuk kamera dipakai aplikasi lain (panggilan kedua membuka kamera) dan gambar tidak muncul (error tampil setelah 10 detik, belum di detik 8). Kamera tidak ditemukan dan browser tidak mendukung tanpa tombol ulang. Batal kembali ke tombol absen. Judul error h2 dan h1 halaman tetap satu. Guru melihat arahan menghubungi Kepala Sekolah; Kepala Sekolah mendapat tautan `/mudarris/absensi/rekap`. Absen pulang menulis "Foto absen pulang".
- Izin atau sakit: kamera dan Pilih dari Galeri tampil, input galeri tanpa `capture`, petunjuk surat dokter (Sakit) dan surat izin (Izin). Foto surat 1200×800 dari galeri tampil utuh di pratinjau dan terkirim sebagai JPEG tanpa lokasi. Dengan izin kamera ditolak: pesan singkat tanpa tampilan error penuh, PDF dan file rusak berekstensi .jpg ditolak dengan pesan, foto galeri diterima.
- Pulang lebih awal: lokasi, alasan, kamera, dan galeri tampil; foto galeri terkirim bersama lokasi dan alasan. Dengan izin kamera ditolak: pesan singkat, langkah lokasi tetap tampil.
- Halaman 404 di `/mudarris` tetap memakai h1 dan jarak lama.

Belum diuji: HP sungguhan (kamera depan, dialog izin asli, pemilih galeri Android dan iPhone, foto HEIC) dan pengiriman ke backend asli. Video kamera tiruan tampil hitam di screenshot Chromium headless, tetapi foto yang diambil tetap terkirim.

Catatan lingkungan: `npm ci` gagal karena `package-lock.json` tidak memuat `@emnapi/runtime` dan `@emnapi/core` (npm 10 dan 11). Dependensi dipasang dengan `npm install`, lalu `package-lock.json` dikembalikan sehingga tidak ikut berubah.

### Tampilan error: sambungan, server sekolah, dan halaman (branch `ccr-b869340b-k7sh7n`)

Diminta pemilik repo. Halaman error sebelumnya hanya berisi judul, satu kalimat, dan tombol Muat Ulang di latar polos, dengan teks yang sama untuk semua penyebab. Keputusan ada di "Keputusan tampilan error".

File baru:
- `src/components/shared/halaman-galat.tsx`, `src/components/shared/pantau-sambungan.tsx`
- `src/app/global-error.tsx`, `src/app/fonts.ts`

File yang diubah:
- `src/app/error.tsx`, `src/app/(public)/error.tsx`, `src/app/dashboard/error.tsx` (dipakai juga `/mudarris`): memakai `HalamanGalat`
- `src/app/layout.tsx`: definisi font dipindah ke `src/app/fonts.ts`, konfigurasinya tidak berubah
- `src/components/providers.tsx`: memasang `PantauSambungan`
- `src/lib/api/errors.ts`: `sedangOffline()` dan pesan offline di `pesanError()`
- `dokumentasi.md`

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser memakai Chromium headless lewat Playwright di luar repo. Backend asli tidak ada di container, jadi dipakai backend tiruan di luar repo. Halaman uji yang sengaja melempar error dibuat sementara lalu dihapus.

- Dev, 1280 px dan 390 px: backend mati → error layout satu layar "Masalah di server sekolah" dengan kode kejadian. Error browser di `/mudarris`: sidebar tetap ada, "Detail untuk dilaporkan" berisi pesan `TypeError`, dan Kembali ke Beranda ke `/mudarris`. Error server di `/mudarris` tanpa tombol beranda. Error di layout publik dengan navbar dan footer tetap ada. `ChunkLoadError` tiruan → "Sebagian halaman gagal diunduh", dan Muat Ulang memuat ulang dokumen.
- Offline (`context.setOffline`): toast peringatan muncul dan masih ada setelah 5 detik, lalu diganti "Sambungan internet kembali". Halaman error berganti ke "Perangkat Anda tidak tersambung ke internet" dan dimuat ulang sendiri saat online. Uji pertama gagal, lalu diperbaiki (lihat Keputusan). Login yang permintaannya putus saat offline menampilkan toast pesan offline, bukan "Server sekolah sedang tidak bisa dihubungi".
- `global-error.tsx`, dipicu `throw` sementara di `Providers` yang sudah dikembalikan: judul tab, latar krem, serta font Baloo 2 dan Andika. Uji pertama menampilkan teks serif, lalu diperbaiki lewat `src/app/fonts.ts`.
- Build produksi (`next start`): digest tampil dan pesan asli tidak bocor. `/mudarris/notifikasi` dengan backend mati → error layout satu layar; setelah backend hidup, Muat Ulang menampilkan halaman Notifikasi. File JavaScript halaman Absensi diblokir saat pindah dari Notifikasi → `ChunkLoadError` asli → "Sebagian halaman gagal diunduh"; setelah blokir dibuka, Muat Ulang membuka Absensi. Halaman masuk tetap memakai Baloo 2 dan Andika setelah definisi font dipindah.
- Catatan: di build produksi `/login` tetap tampil walau backend mati, karena profil sekolah diambil dari cache ISR (5 menit).
- Belum diuji: HP dan browser sungguhan (Safari iOS, Firefox), backend asli, dan pembaca layar.
- Temuan di luar perubahan ini, belum diubah: `npm ci` gagal dengan npm 10 maupun 11 karena `package-lock.json` tidak memuat `@emnapi/runtime@1.11.3` dan `@emnapi/core@1.11.3`. Dependensi dipasang dengan `npm install`, lalu `package-lock.json` dikembalikan supaya tidak ikut berubah.

Tambahan atas permintaan pemilik repo: halaman 404 disamakan dengan halaman error. Tampilan dari `HalamanGalat` dipindah ke `HalamanKosong` (sekarang dengan prop `label`, `ikon`, `children`, dan `penuh`), lalu dipakai keempat halaman 404.

File yang diubah: `src/components/shared/halaman-kosong.tsx`, `src/components/shared/halaman-galat.tsx`, `src/app/not-found.tsx`, `src/app/(public)/not-found.tsx`, `src/app/dashboard/not-found.tsx`, `src/app/mudarris/not-found.tsx`, `dokumentasi.md`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser (cara yang sama, backend tiruan ditambah balasan 404 untuk pengumuman dan akun wali murid):

- 404 root `/alamat-tidak-ada`, 1280 px dan 390 px: status 404, satu layar dengan panel hijau, tautan Ke Beranda (`/`) dan Lihat Pengumuman. Di build produksi juga membalas 404 dengan isi yang sama.
- 404 publik `/pengumuman/slug-tidak-ada`, 1280 px dan 390 px: status 404, navbar dan footer tetap ada.
- 404 `/mudarris/halaman-tidak-ada` (Kepala Sekolah, 1280 px): status 404, sidebar tetap ada, Kembali ke Beranda membuka `/mudarris`. 404 `/dashboard/halaman-tidak-ada` (wali murid, 390 px): status 404, navigasi bawah tetap ada, tautan ke `/dashboard`.
- Halaman error diuji ulang karena tampilannya dipindah: error layout satu layar dengan kode kejadian, error halaman di `/mudarris` dengan detail dan tautan beranda, error unduhan dengan muat ulang penuh, serta pesan offline dan muat ulang otomatis saat online. Tampilannya sama dengan sebelum dipindah.

### Pratinjau dan foto kamera absensi dicerminkan (branch `fe/update-kamera`)

Laporan pemilik repo dari uji absensi: kamera tampak terbalik seperti cermin. Sejak perbaikan `fe/kamera-tanpa-cermin`, pratinjau kamera depan menampilkan gambar apa adanya, sehingga gerak ke kanan terlihat ke kiri, berbeda dengan kamera depan HP yang selalu bergerak seperti cermin. Pratinjau sekarang dicerminkan lagi (`-scale-x-100`), dan `tangkapBingkai()` mencerminkan kanvas sebelum menggambar bingkai video (`translate` lalu `scale(-1, 1)`), jadi foto yang dikirim tetap sama dengan yang terlihat di pratinjau dan masalah lama (foto terbalik setelah diambil) tidak muncul lagi. Foto dari galeri tidak diubah.

Akibatnya tulisan yang difoto dengan kamera depan (misalnya surat dokter di alur izin atau sakit) ikut tercermin di foto. Untuk foto surat, tombol Pilih dari Galeri tetap tersedia.

Diuji di Chrome dengan kamera tiruan (`--use-file-for-fake-video-capture`, gambar statis dengan blok merah di kiri dan teks) dan backend asli: Absen Masuk di `/mudarris/absensi` sebagai guru demo. Pratinjau dan foto yang tampil setelah Ambil Foto sama-sama tercermin (blok merah di kanan, teks terbalik), kirim 201, status jadi Hadir, dan file JPEG 720x960 yang disimpan backend juga tercermin. Ambil Ulang membuka kamera lagi. Data uji sudah dihapus. Belum diuji di HP sungguhan.

File yang diubah: `src/lib/gambar.ts`, `src/components/features/absensi/kamera-swafoto.tsx`, `dokumentasi.md` (Keputusan absensi nomor 4).

### Pratinjau kamera absensi tidak dicerminkan (branch `fe/kamera-tanpa-cermin`)

Laporan pemilik repo: foto absensi tampak terbalik (seperti cermin) setelah diambil. Penyebabnya pratinjau kamera dibalik horizontal lewat CSS (`-scale-x-100`), sedangkan `tangkapBingkai()` menyalin bingkai video apa adanya, sehingga foto yang dikirim berkebalikan dengan yang terlihat saat membidik. Kelas itu dihapus: pratinjau sekarang sama dengan foto yang dikirim. Foto yang dikirim ke backend tidak berubah (sejak awal tidak dicerminkan). Foto dari input file cadangan (`capture="user"`) tetap mengikuti pengaturan kamera bawaan HP.

File yang diubah: `src/components/features/absensi/kamera-swafoto.tsx`, `dokumentasi.md` (Keputusan absensi nomor 4).

### Hak akses guru, status murid, alumni, import murid (branch `fe/hak-akses-status-murid`)

Diminta pemilik repo bersama perubahan backend di branch `be/hak-akses-status-murid`. Keputusan di "Keputusan hak akses guru dan status murid".

File baru:
- `docs/kontrak-api-fitur-baru.md` (salinan kontrak backend)
- `src/lib/api/izin.ts`
- `src/components/features/hak-akses/{daftar-hak-akses, dialog-izin-guru}.tsx`, `src/app/mudarris/(halaman)/hak-akses/page.tsx`
- `src/components/features/murid/{dialog-ubah-status, riwayat-status, luluskan-kelas, daftar-alumni}.tsx`, `src/app/mudarris/(halaman)/alumni/page.tsx`
- `src/components/features/murid/import/{wizard-import, tabel-pratinjau, hasil-import}.tsx`, `src/app/mudarris/(halaman)/murid/import/page.tsx`

File yang diubah:
- Tipe dan sesi: `src/types/api.d.ts` (`npm run gen:api`), `src/types/domain.ts`, `src/lib/auth/role.ts`, `src/lib/navigation.ts`, `src/lib/api/query-keys.ts`, `src/lib/constants/label.ts`, `src/components/providers.tsx`, `src/components/shared/galat-muat.tsx`, `src/app/api/revalidate/route.ts`
- Guru: `src/components/features/guru/{daftar-guru, detail-guru, form-guru}.tsx`, `src/app/mudarris/(halaman)/guru/page.tsx`
- Murid: `src/lib/api/murid.ts`, `src/components/features/murid/{daftar-murid, detail-murid, form-murid}.tsx`, `src/app/mudarris/(halaman)/murid/{page, baru/page, [id]/page, [id]/ubah/page}.tsx`, `src/components/features/ppdb/penanda-langkah.tsx` (prop `label`)
- Keuangan: `src/app/mudarris/(halaman)/{tagihan/page, tagihan/[id]/page, pembayaran/page, keuangan/keringanan/page, keuangan/laporan/page, keuangan/tunggakan/page}.tsx`, `src/components/features/tagihan/detail-tagihan.tsx`, `src/components/features/pembayaran/{pembayaran-sekolah, antrean-verifikasi}.tsx`, `src/components/features/keuangan/daftar-keringanan.tsx`
- Pengumuman: `src/lib/api/pengumuman.ts`, `src/components/features/pengumuman/{form-pengumuman, detail-pengumuman, pengumuman-baru}.tsx`, `src/app/mudarris/(halaman)/pengumuman/{page, baru/page}.tsx`
- Website dan pengaturan: `src/app/mudarris/(halaman)/{website/page, website/galeri/page, website/galeri/[id]/page, pengaturan/page}.tsx`, `src/components/features/website/halaman-website.tsx`, `src/components/features/galeri-sekolah/detail-album.tsx`, `src/components/features/pengaturan/halaman-pengaturan.tsx`, `src/lib/api/pengaturan-dashboard.ts`
- Absensi: `src/app/mudarris/(halaman)/absensi/{page, rekap/page}.tsx`, `src/components/features/absensi/{halaman-absensi, rekap-absensi, rekap-harian, dialog-koreksi-absensi}.tsx`
- Wali: `src/components/layout/dashboard/anak-switcher.tsx`, `src/components/features/wali/daftar-anak.tsx`
- Log aktivitas: `src/components/features/log-aktivitas/tabel-log-aktivitas.tsx` (jenis `izin`, `murid`, `jenis_tagihan`, `keringanan`, `absensi`)
- `PROMPT_FE_TK.md`: Bagian A disalin dari backend (A2.13, A2.14, A6, A7 baru), Bagian B3, B4, B5, B6, B7, B9 menyesuaikan izin
- `dokumentasi.md`

`next.config.ts` (izin origin `*.trycloudflare.com`) sudah berubah sebelum pekerjaan ini dan tidak disentuh.

Hasil pengecekan: `npm run typecheck`, `npm run lint`, `npm run build`, dan `npm run check:slop` tanpa temuan. Belum diuji di browser.

Pemeriksaan ulang 19 Oktober terhadap perintah awal: dialog Ubah Status memuat daftar kelas hanya saat dialog Luluskan Kelas dibuka (sebelumnya setiap dialog Ubah Status, termasuk di detail murid, ikut memuat daftar kelas), dengan keterangan saat memuat dan pesan kalau gagal; `BodyUbahStatusMassal` tidak lagi diekspor karena hanya dipakai di `src/lib/api/murid.ts`. Setelahnya `npm run typecheck`, `npm run lint`, `npm run build`, dan `npm run check:slop` tanpa temuan; test backend (1087), Pint, PHPStan, dan `check:slop` backend juga dijalankan ulang tanpa temuan.

### Redirect `/api/auth/sesi-habis` relatif (branch `fe/sesi-habis-relatif`)

Ditemukan saat menguji PR #15 lewat Nginx, lalu dikerjakan atas permintaan pemilik repo. `/api/auth/sesi-habis` membentuk URL login dengan `request.nextUrl.origin`. Di build produksi di balik Nginx (`tkta8-fe.test` → port 3000), origin itu `http://localhost:3000`, sehingga pengguna yang sesinya habis diarahkan ke `http://localhost:3000/login?next=...`. Alamat itu tidak bisa dibuka dari HP lewat Cloudflare Tunnel maupun di produksi. Redirect dari `proxy.ts` tidak terkena, karena Next.js merelatifkan `Location` dari proxy.

- Route itu sekarang membalas 307 dengan `Location` relatif dari `urlLogin()`. `NextResponse.redirect()` tidak dipakai karena hanya menerima URL absolut. Penghapusan cookie, penyaringan `amankanTujuan()`, dan pemilihan halaman login dari `tk_role` tidak berubah.
- Tidak ada route handler lain yang membentuk URL dari origin request.

File yang diubah: `src/app/api/auth/sesi-habis/route.ts`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji ke build produksi (`next start` port 3000) dengan header `Host: tkta8-fe.test`, seperti yang diteruskan Nginx (`curl --connect-to`), karena Nginx tidak aktif setelah laptop dinyalakan ulang:

- `GET /api/auth/sesi-habis` dengan `tk_role` wali, Kepala Sekolah, dan tanpa role membalas 307 ke `/login?next=...` atau `/mudarris/login?next=...` (relatif), dan menghapus `tk_token`, `tk_role`, `tk_anak`. `next=//situs-lain.test` diganti `/dashboard`. Sebelumnya `Location` berisi `http://localhost:3000/...`, juga lewat Nginx.
- Belum diuji: alur lengkap dari halaman dashboard dengan cookie sesi palsu. MariaDB tidak aktif, jadi backend membalas 500 untuk `/auth/me` dan layout tidak sampai ke route ini. Pemilik repo memutuskan uji ini dilewati.

### `method="post"` di form berisi password (branch `fe/form-method-post`)

Diminta pemilik repo. Pada 17 Oktober FE dibuka lewat `tkta8-fe.test` sebelum JavaScript halaman hidup, sehingga form login terkirim dengan submit bawaan browser, yaitu GET karena form tidak punya `method`. Email dan password masuk ke URL, lalu tercatat di access log Nginx (juga kolom Referer aset), terminal `npm run dev`, `.next/dev/trace`, dan riwayat browser. Hal yang sama bisa terjadi di HP bersinyal lemah kalau Enter ditekan sebelum hydration selesai.

- Empat form yang memakai `KolomPassword` diberi `method="post"`: login wali, login staff, reset password, dan ganti password (dipakai `/dashboard/ganti-password` dan halaman profil kedua area). Tidak ada form lain berisi password (dicek lewat `KolomPassword` dan `type="password"`). JSDoc `KolomPassword` menyebut aturan ini untuk form password berikutnya.
- Dengan JavaScript tidak ada yang berubah: `handleSubmit` tetap menahan submit bawaan dan mengirim ke BFF.
- `proxy.ts` membalas POST ke halaman (`/login`, `/dashboard/*`, `/mudarris/*`) dengan 303 ke alamat yang sama, sehingga browser memuat ulang halaman lewat GET dan semua redirect berikutnya juga GET. Next.js 16.3.6 sendiri merender POST `application/x-www-form-urlencoded` tanpa header `Next-Action` seperti GET (`dist/server/app-render/action-handler.js`), tetapi redirect 307 dari proxy dan layout mengulang POST. Sebelum 303 ditambahkan, POST dengan cookie sesi yang sudah tidak berlaku berakhir 405 di `/api/auth/sesi-habis`, karena route itu hanya menerima GET.

File yang diubah: `src/components/features/auth/{form-login-wali, form-login-staff, form-reset-password}.tsx`, `src/components/features/profil/form-ganti-password.tsx`, `src/components/shared/kolom-teks.tsx` (komentar), `src/proxy.ts`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji lewat Nginx dengan isian dummy:

- curl POST bawaan ke build produksi (`next start`): `/login`, `/mudarris/login`, dan `/mudarris/reset-password` dibalas 303 ke alamat yang sama, lalu 200. `/dashboard/ganti-password`, `/dashboard/profil`, dan `/mudarris/profil` tanpa sesi: 303, lalu 307 ke halaman login dengan `?next=`, lalu 200. Dengan cookie sesi palsu (wali dan Kepala Sekolah), kelima halaman berakhir 200 di halaman login sesuai role, cookie terhapus, dan `?next=` terbawa. Log server tanpa error.
- Chrome headless lewat CDP dengan `/_next/static/*` diblokir, sehingga form tampil tetapi tidak terhidrasi (keadaan 17 Oktober): Enter di `/login` dan `/mudarris/login` mengirim POST dengan isian di body, lalu halaman dimuat ulang lewat GET. URL akhir tanpa query, dan isian kosong. Cookie sesi palsu yang dipasang setelah halaman dimuat membuat rantai GET berlanjut sampai halaman login.
- Chrome headless dengan JavaScript dimatikan penuh: `/mudarris/reset-password` terkirim sebagai POST dengan hasil yang sama. Form `/login` dan `/mudarris/login` tidak tampil sama sekali, karena isi `<Suspense>`-nya di-stream ke elemen `hidden` yang baru dipindah oleh skrip inline React.
- Chrome headless dengan JavaScript aktif: Enter di kedua form login mengirim `fetch` ke `/api/auth/wali/login` dan `/api/auth/staff/login` (422 untuk isian dummy) dan menampilkan pesan gagal seperti biasa, tanpa submit bawaan.
- Access log Nginx selama uji hanya berisi path halaman, tanpa isian form, termasuk di kolom Referer. Query `/mudarris/reset-password` adalah token dan email dari tautan reset. Nilai dummy tidak ada di access log maupun `.next/dev/trace`.
- Temuan di luar perubahan ini, belum diubah: `/api/auth/sesi-habis` membentuk URL login dari `request.nextUrl.origin`, yang di balik Nginx bernilai `http://localhost:3000`. Akibatnya browser diarahkan ke `localhost:3000/login?next=...`, juga saat route itu dibuka dengan GET biasa. Di produksi di balik reverse proxy, pengguna yang sesinya habis akan diarahkan ke alamat internal. Diperbaiki di branch `fe/sesi-habis-relatif`.
- Belum diuji: login yang berhasil (database lokal tidak punya akun wali, dan password Kepala Sekolah hanya ada di `.env` backend), serta POST bawaan ke halaman profil dengan sesi yang masih berlaku.

### Domain dev lewat Nginx dan `.claude/` diabaikan (langsung ke `main`)

Diminta pemilik repo. FE dibuka di `http://tkta8-fe.test` lewat reverse proxy Nginx lokal (ke port 3000). Next.js 16 mode dev menolak sambungan HMR dari origin selain `localhost`, sehingga halaman tidak interaktif dan form login terkirim sebagai GET bawaan browser. `next.config.ts` mendapat `allowedDevOrigins: ["tkta8-fe.test"]`; opsi ini hanya berlaku saat `next dev`. Folder `.claude/` (pengaturan Claude Code lokal) masuk `.gitignore`.

File yang diubah: `next.config.ts`, `.gitignore`, `dokumentasi.md`.

### Status dokumentasi dan saran dari Claude (branch `fe/status-dokumentasi`)

Diminta pemilik repo: fitur yang sudah di-merge dan dipakai dianggap disetujui, jadi baris "menunggu review" di tabel Status diubah, dan baris perapian Bagian C serta flowchart A6 diperbaiki. Bagian baru "Saran dari Claude" mencatat usulan di luar desain (payment gateway, push notification, lampiran pengumuman). File yang diubah: `dokumentasi.md`.

### Flowchart A6 absensi (branch `fe/flowchart-a6`)

Disetujui pemilik repo. Bagian A disalin identik dari `PROMPT_BE_TK.md` (branch `be/rapikan-dokumentasi`): flowchart A6 absensi sekarang memuat izin atau sakit, pulang lebih awal, notifikasi `absensi_tercatat` dan `absensi_dikoreksi`, serta koreksi dan pencatatan absensi oleh Kepala Sekolah. Kontrak A7 dan kode FE tidak berubah. Backend di branch yang sama juga mengganti pesan penolakan absen pulang untuk peserta yang tercatat tidak hadir; FE tidak terpengaruh karena halaman Absensi sudah menampilkan keterangan sendiri untuk kasus itu.

File yang diubah: `PROMPT_FE_TK.md`, `dokumentasi.md`.

### Perapian sesuai Bagian C (branch `fe/rapikan-slop`)

Diminta pemilik repo: semua revisi FE hari ini (PR #7 sampai #11) ditinjau manual terhadap Bagian C, tidak hanya `npm run check:slop`. Glosarium (C4), tanda seru, kata terlarang, pesan commit (C5), dan ukuran komponen tidak bermasalah. Yang diperbaiki:

- C1, penamaan: prop `keterangan` di `KartuAbsensiHarian` berisi jabatan dan bentrok dengan `absensi.keterangan` (alasan peserta), jadi diganti `subjudul`; variabel `keterangan` di tab Harian diganti `pesanTanpaAbsen`.
- C1, keterbacaan: isian absen di `AlurAbsen` disusun di fungsi bernama `susunIsian`, bukan IIFE di dalam render, dan `trim()` keterangan tidak diulang. `useRiwayatAbsensi` menerima objek `{ aktif, jumlahBulan }` sehingga pemanggil tidak lagi menulis `true` tanpa makna.
- C1, duplikasi: konstanta kelas select saringan yang sama persis ada di enam file, satu di antaranya dari revisi hari ini; sekarang satu `KELAS_KONTROL_SARINGAN` di `src/components/shared/kolom-teks.tsx`. `kenaikan-per-kelas.tsx` tetap memakai kelasnya sendiri karena nilainya berbeda.
- C1, komentar: komentar yang hanya mengulang nama fungsi (`alurMasihBerlaku`, `geserHari`) dihapus atau diganti alasan.
- C3, teks: tombol kirim pulang lebih awal "Kirim Pulang Lebih Awal" menjadi "Kirim Absen Pulang"; label tombol izin/sakit memakai `LABEL_STATUS_ABSENSI`; petunjuk surat dokter hanya untuk Sakit; deskripsi dialog Catat Absen Masuk menyebut izin dan sakit; pilihan rentang rekap seragam ("1 bulan", "2 bulan", "3 bulan") dan rentang lengkap ditulis di sebelahnya karena pemilih bulan hanya menunjukkan bulan akhir; petunjuk tab Bulanan menyebut pencatatan absen yang terlupa.
- C7: ikon di tombol sekunder Pulang Lebih Awal dihapus supaya sama dengan tombol sekunder Izin atau Sakit.
- C5: status fitur nomor 24–30 diperbarui (sudah di-merge), keputusan nomor 18 diberi catatan status izin dan sakit, dan B9 tidak lagi menyebut Catat Absen Masuk hanya untuk hadir atau terlambat.

File yang diubah: `src/components/features/absensi/{alur-absen, halaman-absensi, daftar-absensi-harian, dialog-koreksi-absensi, rekap-harian, rekap-absensi}.tsx`, `src/lib/api/absensi.ts`, `src/lib/tanggal.ts`, `src/components/shared/kolom-teks.tsx`, `src/components/features/{pembayaran/riwayat-pembayaran-sekolah, tagihan/tabel-tagihan, murid/daftar-murid, log-aktivitas/tabel-log-aktivitas, rapor/review-rapor}.tsx`, `PROMPT_FE_TK.md`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Di browser (Kepala Sekolah): tab Bulanan rentang 3 bulan menampilkan "Agustus 2026 – Oktober 2026" di sebelah pilihan "1 bulan / 2 bulan / 3 bulan", dan halaman Tagihan tetap menampilkan select saringannya dengan semua request 200. Alur Izin atau Sakit dan Pulang Lebih Awal tidak diuji ulang di browser setelah perapian (perubahannya teks tombol dan susunan isian yang sama; dicek lewat typecheck).

### Izin dan sakit, pulang lebih awal, notifikasi absensi, rekap 1–3 bulan (branch `fe/absensi-lanjutan`)

Diminta pemilik repo. Bagian A disalin identik dari `PROMPT_BE_TK.md` (branch `be/absensi-lanjutan`); B4 dan B9 ditambah. Tipe digenerate ulang. Keputusan dan hasil uji ada di "Keputusan absensi" nomor 24–30.

File yang diubah:

- `src/components/features/absensi/alur-absen.tsx` (mode `ModeAbsen`: masuk, pulang, pulang lebih awal, izin atau sakit), `halaman-absensi.tsx` (tombol Izin atau Sakit dan Pulang Lebih Awal, baris pulang "Tidak perlu", badge "Lebih awal"), `daftar-absensi-harian.tsx` (keterangan peserta, badge pulang lebih awal, "Tidak perlu"), `rekap-harian.tsx` (kotak Izin dan Sakit), `rekap-absensi.tsx` (kolom Izin dan Sakit, rentang 1–3 bulan), `dialog-koreksi-absensi.tsx` (status Izin dan Sakit).
- `src/lib/absensi.ts` (`langkahAbsen` untuk izin dan sakit), `src/lib/api/absensi.ts` (`IsianAbsen` tanpa lokasi untuk izin/sakit, `JUMLAH_BULAN_REKAP`, `jumlah_bulan` di riwayat, rekap, ekspor), `src/lib/api/query-keys.ts`, `src/lib/constants/label.ts`, `status.ts`, `notifikasi.ts`.
- `src/types/api.d.ts` (hasil generate), `PROMPT_FE_TK.md`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

### Sidebar: tidak ikut tergulir di beranda, scrollbar hanya saat digulir (branch `fe/sidebar-scrollbar`)

Diminta pemilik repo.

- Di beranda Kepala Sekolah, sidebar ikut naik saat halaman digulir sampai bawah. Penyebabnya tabel data grafik pemasukan (`sr-only`, untuk pembaca layar) yang menjulur 60 px di bawah kerangka halaman (diukur pada viewport 1280×700: dokumen 1149 px, kerangka 1089 px), sehingga sidebar `sticky` terdorong keluar pembungkusnya. `sr-only` dipindah ke pembungkus `<div>` di `src/components/features/beranda/kepala-sekolah/grafik-pemasukan.tsx`. Ini satu-satunya tabel `sr-only` di kode.
- Scrollbar menu sidebar disembunyikan kecuali saat menu digulir: `src/components/layout/dashboard/sidebar.tsx`, `src/app/globals.css` (`.scrollbar-saat-gulir`).

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan. Uji di browser (viewport 1280×700, Kepala Sekolah): setelah perbaikan tinggi dokumen sama dengan kerangka (1089 px) dan sidebar tetap di posisi 0 saat digulir sampai bawah, sedangkan tabel tetap ada untuk pembaca layar. Scrollbar menu transparan saat diam, terlihat (putih 45%) saat digulir, dan kembali transparan setelah jeda. Belum dicek di Firefox dan Safari (Safari belum mendukung `scrollbar-color`, sehingga di sana scrollbar mengikuti perilaku bawaan sistem).

### Catat Absen Pulang (branch `fe/absensi-pulang`)

Diminta pemilik repo. Bagian A disalin identik dari `PROMPT_BE_TK.md` (branch `be/absensi-pulang`, field `jenis` di `POST /absensi/koreksi`); B4 dan B9 ditambah. Tipe digenerate ulang. Keputusan dan hasil uji ada di "Keputusan absensi" nomor 21–23.

File yang diubah:

- `src/components/features/absensi/dialog-koreksi-absensi.tsx` (mode catat pulang, `AksiKoreksiHarian`), `daftar-absensi-harian.tsx` (catatan absen pulang, "Tanpa jam" dari `dikoreksi_at`, `aksi` menerima satu hari), `rekap-harian.tsx` (kotak "Belum absen pulang", `AksiKoreksiHarian`), `rekap-absensi.tsx` (`AksiKoreksiHarian` di detail per hari).
- `src/lib/api/absensi.ts` (`useCatatAbsen` dan `IsianAbsenBaru` menggantikan `useCatatAbsenMasuk`).
- `src/types/api.d.ts` (hasil generate), `PROMPT_FE_TK.md`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

### Absensi harian dan Catat Absen Masuk (branch `fe/absensi-harian`)

Diminta pemilik repo setelah uji di HP. Bagian A disalin identik dari `PROMPT_BE_TK.md` (branch `be/absensi-harian`); Bagian B4 dan B9 ditambah. Tipe digenerate ulang. Keputusan dan hasil uji ada di "Keputusan absensi" nomor 14–20.

File baru:

- `src/components/features/absensi/rekap-harian.tsx` (tab Harian: pilih tanggal, ringkasan, kartu per peserta, koreksi dan Catat Absen Masuk).

File yang diubah:

- `src/components/features/absensi/halaman-absensi.tsx` (kartu Riwayat Terbaru, tombol "Riwayat Saya" dihapus), `rekap-absensi.tsx` (tab Harian dan Bulanan), `dialog-koreksi-absensi.tsx` (mode absen masuk baru, pilihan status dihitung ulang tiap dibuka), `daftar-absensi-harian.tsx` (`KartuAbsensiHarian`, teks "Tanpa jam").
- `src/app/mudarris/(halaman)/absensi/rekap/page.tsx` (deskripsi), `src/lib/absensi.ts` (`langkahAbsen` menerima peran), `src/lib/api/absensi.ts` (`useAbsensiHarian`, `useCatatAbsenMasuk`), `src/lib/api/query-keys.ts`, `src/lib/tanggal.ts` (`geserHari`), `src/types/domain.ts` (`AbsensiPerTanggal`).
- `src/types/api.d.ts` (hasil generate), `PROMPT_FE_TK.md`.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

### Absensi guru dan Kepala Sekolah (branch `fe/absensi`)

Diminta pemilik repo. Bagian A disalin identik dari `PROMPT_BE_TK.md` (branch `be/absensi`); Bagian B ditambah baris peta di B1, empat route di B4, dan B9. Tipe digenerate ulang dari `api.json` backend. Keputusan detail dan hasil uji ada di "Keputusan absensi".

File baru:

- `src/app/mudarris/(halaman)/absensi/page.tsx`, `absensi/riwayat/page.tsx`, `absensi/rekap/page.tsx`, `pengaturan/absensi/page.tsx`.
- `src/components/features/absensi/`: `halaman-absensi.tsx` (kartu status, tombol absen), `alur-absen.tsx`, `use-lokasi.ts`, `info-lokasi.tsx`, `kamera-swafoto.tsx`, `daftar-absensi-harian.tsx`, `riwayat-absensi.tsx`, `rekap-absensi.tsx`, `dialog-koreksi-absensi.tsx`, `pilih-bulan.tsx`.
- `src/components/features/pengaturan/absensi/`: `form-pengaturan-absensi.tsx`, `peta-lokasi-sekolah.tsx` (Leaflet), `daftar-tanggal-libur.tsx`, `skema-pengaturan-absensi.ts`.
- `src/lib/absensi.ts` (jarak Haversine, URL foto, pengelompokan per hari, `langkahAbsen`), `src/lib/api/absensi.ts` (hook status, absen, riwayat, rekap, ekspor, koreksi).

File yang diubah:

- `src/lib/navigation.ts` (tiga menu), `src/lib/api/query-keys.ts`, `src/lib/api/pengaturan-dashboard.ts` (grup `absensi`, `skemaAbsensi`), `src/lib/constants/{label, status}.ts`, `src/lib/format.ts` (`formatHariTanggal`, `formatJam`), `src/lib/gambar.ts` (`kompresFotoAbsensi`, `tangkapBingkai`), `src/types/domain.ts`.
- `src/types/api.d.ts` (hasil generate), `package.json` dan `package-lock.json` (`leaflet`, `@types/leaflet`), `PROMPT_FE_TK.md`.

Tambahan setelah review: tanggal mulai absensi (`skema-pengaturan-absensi.ts`, `form-pengaturan-absensi.tsx`, `daftar-tanggal-libur.tsx`, `src/lib/absensi.ts`, `src/lib/api/pengaturan-dashboard.ts`), Bagian A disalin ulang, tipe digenerate ulang.

Hasil pengecekan: `npm run lint`, `npm run typecheck`, `npm run build`, dan `npm run check:slop` tanpa temuan.

### `/mudarris/login` satu form (branch `fe/login-staff-satu-form`)

Diminta pemilik repo: tombol Google tidak rata dengan elemen lain, dan form password di balik toggle terasa seperti dua halaman login yang ditumpuk. Keputusan detail ada di "Keputusan login Google staff".

File baru: `src/components/features/auth/masuk-staff.tsx` (kotak pesan bersama, form password, pemisah "atau", tombol Google).

`.gitignore`: `docs/review/` ditambahkan. Screenshot uji mulai dari perubahan ini tidak disimpan di repo; screenshot fase sebelumnya yang sudah ter-commit di `docs/review/` tetap ada.

File yang diubah:

- `src/app/(auth)/mudarris/login/page.tsx`: kolom `max-w-100`, `MasukStaff`, tanpa tautan login wali.
- `src/components/features/auth/form-login-staff.tsx`: menerima `masuk`, `sedangMemeriksa`, `sisaJeda`, `nonaktif` dari `MasukStaff`; tanpa kotak pesan sendiri; keterangan khusus Kepala Sekolah di bawah tombol Masuk.
- `src/components/features/auth/tombol-masuk-google.tsx`: menerima status dari `MasukStaff`; lebar lewat `ResizeObserver`; `initialize` dan `renderButton` dipisah; wadah `inert` selama login password diproses; pesan Client ID kosong menyebut password "di atas".
- `src/components/features/auth/tombol-masuk.tsx`: prop `nonaktif`.
- `src/components/features/auth/form-reset-password.tsx`: tombol Masuk setelah reset ke `/mudarris/login` tanpa `?cara=password`.
- `PROMPT_FE_TK.md`: B3 dan B4 untuk `/mudarris/login` satu form.

File yang dihapus: `src/components/features/auth/pilihan-masuk-staff.tsx` (toggle dan state `?cara`).

Pengujian (build produksi `next start` port 3001 ke backend lokal port 8000 branch `main`, Client ID dari `.env.local`, Firefox 155 headless lewat puppeteer-core di luar repo):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Tombol Google asli (skrip GIS dari Google) di 1280 × 800: kartu judul, isian email, tombol Masuk, dan tombol Google semua x = 707, lebar 400 px. Di 390 × 844: semua x = 16, lebar 346 px (Firefox headless memakai scrollbar 12 px). Tanpa scroll horizontal, tanpa toggle dan tanpa tautan wali; urutan elemen sesuai. `?cara=password` tetap menampilkan halaman yang sama.
- Kolom dipersempit lewat DOM: 300 px → tombol Google 300 px, 150 px → 200 px (batas bawah), kembali → 346 px; selalu satu tombol di wadah.
- Isian kosong → dua pesan validasi. Password salah → "Email atau password salah. ..." di kotak pesan di atas form.
- Skrip GIS diganti stub lewat intersepsi request (callback dengan token tidak sah, respons BFF ditahan 2,5 detik), desktop dan HP: selama Google diproses tombol Masuk nonaktif dan tombol Google diganti "Memeriksa..."; pesan backend "Login Google tidak valid atau sudah kedaluwarsa. ..." tampil di kotak pesan yang sama di atas form, satu kotak saja, lalu tombol Masuk aktif lagi.
- Selama login password diproses, wadah tombol Google `inert`. Percobaan password keempat dengan email yang sama → 429, tombol "Coba lagi dalam 52 detik", tombol Google tetap bisa dipakai.
- Belum diuji: login password Kepala Sekolah yang berhasil (password akun Kepala Sekolah lokal tidak dibaca dari `.env` backend), jendela Google asli sampai masuk, `setViewport` dari 1280 ke 390 di halaman yang sama (Firefox headless tidak menata ulang halaman; perubahan lebar diuji lewat DOM), Safari/Chromium, pembaca layar.

### Login Google staff dan guru tanpa pendaftaran mandiri (branch `fe/login-google-staff`)

Bergantung pada backend branch `be/login-google-staff` (`POST /auth/staff/google`, `api.json` baru). Keputusan detail ada di "Keputusan login Google staff".

File baru:

- `src/components/features/auth/tombol-masuk-google.tsx`: tombol Google Identity Services lewat `next/script`, status memuat/gagal/Client ID kosong, penanganan pesan backend dan hitung mundur.
- `src/components/features/auth/use-pantau-jendela-google.ts`: petunjuk kalau jendela Google tidak terbuka atau ditutup.
- `src/components/features/auth/pilihan-masuk-staff.tsx`: tombol Google + tautan "Masuk dengan password (Kepala Sekolah)" (`?cara=password`).
- `src/app/api/auth/staff/google/route.ts`: BFF ke `POST /auth/staff/google`.
- `src/types/google-identity.d.ts`: tipe minimal GIS tanpa `any`.
- `docs/review/login-google-staff/*.png`: screenshot HP 390 px dari uji browser.

File yang diubah:

- `src/app/(auth)/mudarris/login/page.tsx`, `src/components/features/auth/{form-login-staff,form-login-wali,use-masuk,form-lupa-password,form-reset-password}.ts(x)`, `src/app/(auth)/mudarris/lupa-password/page.tsx`: login password khusus Kepala Sekolah tanpa tautan daftar guru; `pesanGagal` berupa fungsi; reset password berhasil → `/mudarris/login?cara=password`.
- `src/lib/auth/{bff,masuk,rute-login,session}.ts`, `src/lib/api/errors.ts`, `src/types/domain.ts`: jenis login `google`, `masukGoogle()`, login password hanya `super_admin`, `RUTE_AKUN_STAFF` tanpa daftar dan menunggu persetujuan, kode `ACCOUNT_PENDING`/`ACCOUNT_REJECTED` dihapus.
- `src/components/features/guru/{daftar-guru,detail-guru,form-guru,tambah-guru}.tsx`, `src/lib/api/guru.ts`, `src/app/mudarris/(halaman)/guru/{page,baru/page}.tsx`: tanpa persetujuan dan password awal, label "Email Google".
- `src/components/features/beranda/kepala-sekolah/perlu-tindakan.tsx`, `src/components/features/profil/halaman-profil.tsx`, `src/lib/constants/{label,status,notifikasi}.ts`, `src/components/shared/{kotak-pesan,tombol-salin}.tsx`.
- `src/app/mudarris/*` → `src/app/mudarris/(halaman)/*` (kecuali `layout.tsx`, `not-found.tsx`, `error.tsx`, `[...lainnya]`): status 404 untuk alamat tak dikenal.
- `src/types/api.d.ts` (`npm run gen:api`), `.env.example` (`NEXT_PUBLIC_GOOGLE_CLIENT_ID`), `PROMPT_FE_TK.md` (Bagian A disalin dari backend, identik; B2–B5).

File yang dihapus: `src/app/(auth)/mudarris/daftar/page.tsx`, `src/app/(auth)/mudarris/menunggu-persetujuan/page.tsx`, `src/components/features/auth/form-daftar-guru.tsx`, `src/components/features/guru/aksi-persetujuan-guru.tsx`.

Tambahan setelah review:

- Reset tautan Google: `useResetGoogleGuru()` (`src/lib/api/guru.ts`), `ResetTautanGoogle` dan baris "Akun Google" di `src/components/features/guru/detail-guru.tsx`; `api.d.ts` digenerate ulang; Bagian A disalin ulang (identik).
- `src/app/dashboard/*` → `src/app/dashboard/(halaman)/*` (kecuali `layout.tsx`, `not-found.tsx`, `error.tsx`, `[...lainnya]`), re-export `loading` dan `notifikasi` di `/mudarris` disesuaikan.
- Pengujian: `lint`, `typecheck`, `build`, `check:slop` bersih. curl: wali dengan sesi `/dashboard/tidak-ada` dan `/dashboard/daftar/lama` 404, `/dashboard`, `/tagihan`, `/profil`, `/anak` 200; tanpa sesi 307 ke `/login?next=`; Kepala Sekolah ke `/mudarris/...` lalu 404. Firefox 390 px (6 skenario lulus): guru terhubung lewat Google, tombol Reset tautan Google tampil dan status "Terhubung", dialog → reset berhasil → tombol hilang, guru belum terhubung tanpa tombol, guru masuk dengan akun Google baru beremail sama, wali `/dashboard/tidak-ada` 404 di dalam kerangka (screenshot 13–15). Cache kunci uji dan `google_sub` uji dihapus setelahnya.

Pengujian (build produksi `next start` port 3001 dengan `NEXT_PUBLIC_GOOGLE_CLIENT_ID` uji, backend branch `be/login-google-staff` di port 8001 dengan MariaDB lokal berisi `DemoSeeder`, Firefox headless 390 × 844 lewat puppeteer-core di luar repo):

- `lint`, `typecheck`, `build`, `check:slop` bersih; `build` juga dicoba dengan `.env.local` biasa (Client ID kosong).
- Tanpa Client ID OAuth asli, skrip `https://accounts.google.com/gsi/client` diganti stub lewat intersepsi request di browser uji: tombol biasa yang memanggil callback GIS dengan ID token uji. Token itu ditandatangani kunci RSA uji yang kunci publiknya dipasang sementara di cache backend (`google:kunci-publik`), jadi BFF dan verifikasi backend (tanda tangan, `aud`, `iss`, `exp`, `email_verified`) berjalan sungguhan. Cache itu dihapus setelah uji.
- 23 skenario lulus: tampilan awal tanpa scroll horizontal dan tanpa form password; jendela Google tidak terbuka dan ditutup → petunjuk; email tidak terdaftar, akun nonaktif, token kedaluwarsa, akun Google lain dengan email sama → pesan backend; guru masuk (email di token berhuruf besar) → `/mudarris`, `tk_role=guru`, profil tanpa ganti password, buka `/mudarris/login` → beranda; Kepala Sekolah masuk lewat Google dan lewat password (`aria-expanded=true`), panel Perlu Tindakan tanpa guru, daftar guru hanya Aktif/Nonaktif, tambah guru dengan Email Google; guru ditolak di login password; `/mudarris/daftar` dan `/mudarris/menunggu-persetujuan` → 404 di dalam kerangka untuk guru dan Kepala Sekolah, tanpa sesi → `/mudarris/login?next=`; reset password Kepala Sekolah → tombol Masuk membuka `?cara=password`; 11 permintaan dalam semenit → hitung mundur "Coba lagi dalam N detik" dan tombol Google disembunyikan.
- curl dengan cookie sesi: kedua rute lama dan `/mudarris/tidak-ada` 404, `/mudarris`, `/mudarris/guru`, `/mudarris/profil` 200.
- Belum diuji: tombol dan jendela Google asli (butuh Client ID OAuth), axe dan pembaca layar, Safari/Chromium, tampilan desktop.

### Area /mudarris (branch `fe/rute-mudarris`)

File baru: `src/app/mudarris/{layout,page,loading,error,not-found}.tsx`, `src/app/mudarris/[...lainnya]/page.tsx`, dan halaman `/mudarris` untuk agenda, kegiatan, kegiatan/[id], pengumuman, pengumuman/[id], rapor, rapor/[id], tagihan, tagihan/[id], pembayaran, ppdb, ppdb/[id], notifikasi, profil.

File dipindah: halaman staff `src/app/dashboard/{guru,kelas,murid,keuangan,log-aktivitas,pengaturan,tahun-ajaran,wali-murid,website}`, `kegiatan/baru`, `pengumuman/baru`, `pengumuman/[id]/ubah` → `src/app/mudarris/...`; `src/app/(auth)/{staff/login,daftar-guru,lupa-password,reset-password,menunggu-persetujuan}` → `src/app/(auth)/mudarris/{login,daftar,lupa-password,reset-password,menunggu-persetujuan}`.

File yang diubah:

- `src/app/dashboard/*`: halaman bersama menjadi versi wali saja; layout mengarahkan staff ke `/mudarris`.
- `src/proxy.ts`: dua area, login per area, pemetaan `/dashboard/*` staff ke `/mudarris/*`, penolakan wali di `/mudarris/*`.
- `src/lib/auth/{path,role,rute-login,akses,masuk,redirect}.ts`: `BERANDA_WALI`, `BERANDA_STAFF`, `urlAksesDitolak()`, `aksesDitolak()`, `isRoleStaff()`, `berandaUntuk()`, `StatusSesi.beranda`, `RUTE_AKUN_STAFF`; tujuan setelah masuk ke beranda role.
- `src/lib/navigation.ts`: menu dengan path relatif.
- `src/components/layout/dashboard/{shell-dashboard,sidebar,menu-pengguna,notifikasi-bell,pesan-akses-ditolak}.tsx`: tautan dari beranda sesi.
- 35 komponen khusus staff di `src/components/features/*`: `/dashboard/...` → `/mudarris/...`. `KartuKegiatan`, `KegiatanRingkas`, `PengumumanRingkas`, `FeedPengumuman`: prop `beranda`.
- `src/components/features/auth/{form-login-staff,form-reset-password,use-masuk}.ts(x)`: tautan halaman akun guru.
- `src/types/api.d.ts`: `npm run gen:api` (deskripsi field `url` notifikasi).
- `PROMPT_FE_TK.md`: Bagian A disalin dari backend (identik, dicek `diff`); B2, B3, B4 untuk dua area.

Pengujian (build produksi `next start` port 3001, backend branch `be/rute-mudarris` di port 8001 dengan SQLite sementara berisi `DemoSeeder`, Firefox headless lewat puppeteer-core di luar repo):

- `lint`, `typecheck`, `build`, `check:slop` bersih. Backend: 691 test lulus, Pint, PHPStan, `check:slop` bersih.
- Tanpa sesi: `/mudarris` dan `/mudarris/murid` → `/mudarris/login?next=`, `/dashboard/tagihan` → `/login?next=`. Lima halaman akun guru di `/mudarris/*` 200; `/staff/login`, `/daftar-guru`, `/lupa-password`, `/reset-password`, `/menunggu-persetujuan` 404. Footer landing "Masuk guru" → `/mudarris/login`.
- Kepala Sekolah (1280 px): masuk → `/mudarris`; 22 item menu semua `/mudarris`; 23 halaman `/mudarris` terbuka tanpa halaman galat dan tanpa satu pun tautan `/dashboard`; detail murid juga. Notifikasi baru dari backend (`guru_baru`, url `/mudarris/guru/8`) dibuka dari lonceng → `/mudarris/guru/8`. `/dashboard/tagihan/1` → `/mudarris/tagihan/1`; `/dashboard`, `/login`, `/mudarris/login` → `/mudarris`; keluar → `/mudarris/login`.
- Guru petugas keuangan (390 px): `?next=/mudarris/tagihan` dihormati; `/mudarris/guru` → `/mudarris` (akses ditolak); notifikasi lama berisi `/dashboard/tagihan/1` → `/mudarris/tagihan/1`; menu HP semua `/mudarris`; keluar → `/mudarris/login`. Guru pending → `/mudarris/menunggu-persetujuan`.
- Wali (390 px): masuk → `/dashboard`; 11 halaman wali terbuka tanpa tautan `/mudarris`; navigasi bawah `/dashboard`; `/mudarris/murid` → `/dashboard` dengan toast akses; `/mudarris/login` → `/dashboard`; keluar → `/login`. Wali dengan password awal → `/dashboard/ganti-password`.
- Belum diuji: axe dan pembaca layar untuk halaman yang dipindah (markup tidak berubah), Safari/Chromium.

Pemeriksaan sebelum PR:

- **Duplikasi halaman bersama.** Pasangan `/dashboard` dan `/mudarris` dibandingkan. Yang tadinya tersalin: `notifikasi` (identik; `/mudarris/notifikasi` sekarang mengekspor ulang halaman `/dashboard`), `profil` (markup dipindah ke `HalamanProfil`, `src/components/features/profil/halaman-profil.tsx`; bagian data wali tampil kalau `user.wali_murid` ada), dan tautan kembali di `kegiatan/[id]`, `pengumuman/[id]`, `rapor/[id]`, `tagihan/[id]`, `ppdb/[id]` (kelas panjang yang sama di 12 halaman, sekarang `TautanKembali` di `src/components/shared/tautan-kembali.tsx`). Halaman lain (beranda, kegiatan, pengumuman, rapor, tagihan, pembayaran, PPDB, agenda) sudah wrapper tipis: memanggil komponen fitur sesuai area atau komponen yang sama dengan props berbeda (`kelola`, `penulis`, `beranda`, `peran`, `kepalaSekolah`).
- **Guru tanpa izin keuangan** (`nur.aini`, wali kelas TK A1). BE: `GET /tagihan` 200 hanya 60 dari 240 tagihan (kelasnya), `GET /tagihan/16` (TK A2) 404; `POST /tagihan`, `PUT /tagihan/1`, `POST /tagihan/1/pembayaran`, `POST /tagihan/generate`, `GET /pembayaran`, `GET /pembayaran/1`, `POST /pembayaran/1/terima`, `GET /pembayaran/1/kwitansi`, `GET /pembayaran/1/bukti`, `GET /jenis-tagihan`, `GET /keringanan`, `GET /laporan/keuangan`, `GET /laporan/tunggakan`, `GET /pengaturan?grup=keuangan` semua 403 `FORBIDDEN`; `bukti_url` tidak dikirim. FE: menu tanpa Pembayaran, Jenis Tagihan, Keringanan, Laporan Keuangan, Tunggakan; Tagihan tetap tampil karena A3/B4 memberi guru akses lihat tagihan kelasnya. Beranda tanpa kartu Verifikasi Pembayaran. `/mudarris/pembayaran`, `/mudarris/keuangan/*`, `/mudarris/pengaturan`, `/mudarris/guru`, dan `/dashboard/pembayaran` → `/mudarris` dengan pesan akses ditolak. `/mudarris/tagihan` tanpa tombol buat/generate; detail tagihan kelasnya tanpa aksi keuangan; detail tagihan kelas lain menampilkan "Data tidak ditemukan".
- **Temuan dan perbaikan:** detail tagihan menampilkan tombol "Unduh Kwitansi" untuk guru tanpa izin keuangan, padahal backend membalas 403 (A7: kwitansi hanya K dan W). `RiwayatPembayaran` sekarang menerima `bisaUnduhKwitansi` (`peran !== "guru"`). Kepala Sekolah dan wali tetap melihat tombolnya.
- Setelah perubahan: skenario Kepala Sekolah (23 halaman) dan wali (11 halaman) diulang tanpa kegagalan; profil wali berisi Data diri, Data wali murid, Ganti password; profil `/mudarris` tanpa Data wali murid; notifikasi di kedua area.

### Login terpisah (branch `fe/login-terpisah`)

File baru:

- `src/app/(auth)/staff/login/page.tsx`: login guru dan Kepala Sekolah.
- `src/app/api/auth/staff/login/route.ts`, `src/app/api/auth/wali/login/route.ts`: BFF ke endpoint backend baru.
- `src/components/features/auth/use-masuk.ts`: alur bersama kedua form (kirim, tujuan, pesan gagal, hitung mundur 429).
- `src/components/features/auth/tombol-masuk.tsx`: tombol Masuk dengan status memeriksa dan hitung mundur.

File yang diubah:

- `PROMPT_FE_TK.md`: Bagian A disalin dari `PROMPT_BE_TK.md` (identik, dicek dengan `diff`); B2, B3, B4 ke route baru.
- `src/types/api.d.ts`: `npm run gen:api` (path auth baru, `LoginStaffRequest`, header `Retry-After` di respons 429).
- `src/app/(auth)/login/page.tsx`: sekarang form login wali (isi `/login/wali` lama tanpa tautan ke login guru).
- `src/components/features/auth/form-login-guru.tsx` → `form-login-staff.tsx`, `form-login-wali.tsx`: memakai `useMasuk()` dan `TombolMasuk`.
- `src/lib/auth/bff.ts`: aturan per jenis login (path backend dicek terhadap `paths` hasil generate, field, role yang boleh).
- `src/lib/auth/masuk.ts`: `masukStaff()`, `masukWali()`.
- `src/lib/auth/rute-login.ts`: `RUTE_LOGIN { wali, staff }`, `ruteLogin(role)`.
- `src/lib/api/errors.ts`: `ApiError.tungguDetik` dari `Retry-After`.
- `src/proxy.ts`: matcher dan redirect halaman login.
- `src/app/api/auth/sesi-habis/route.ts`, `src/components/providers.tsx`, `src/components/features/auth/use-keluar.ts`: login sesuai role; keluar dengan muat ulang penuh.
- `src/components/layout/publik/{navbar-publik,footer-publik}.tsx`: "Masuk" ke `/login`, tautan kecil "Masuk guru".
- `src/components/features/auth/{form-lupa-password,form-reset-password,form-daftar-guru}.tsx`, `src/app/(auth)/menunggu-persetujuan/page.tsx`: tautan ke `/staff/login`.

File yang dihapus: `src/app/(auth)/login/wali/page.tsx`, `src/app/(auth)/login/guru/page.tsx`, `src/app/api/auth/login/route.ts`, `src/app/api/auth/login-wali/route.ts`, `src/components/features/auth/kembali-ke-pilihan.tsx`.

Pengujian (build produksi `next start` di port 3001, Firefox headless 390 × 844 lewat puppeteer-core di luar repo):

- Backend: `php artisan serve --port=8001` dari repo backend `main` (merge PR #4) dengan database SQLite sementara di luar repo berisi `DatabaseSeeder` + `DemoSeeder`, karena database MariaDB lokal hanya berisi 3 akun tanpa data demo. MariaDB tidak diubah.
- `lint`, `typecheck`, `build`, `check:slop` bersih.
- curl ke BFF: wali salah → 422; wali `ta2026 0001` benar → 200, cookie `tk_token` + `tk_role=wali_murid`, token tidak ada di body; guru → `tk_role=guru`; Kepala Sekolah → `super_admin`; guru pending → 403 `ACCOUNT_PENDING`; body wali ke endpoint staff → 422; percobaan ke-4 staff dengan email sama → 429 dengan `Retry-After: 60` diteruskan. `/api/auth/login`, `/api/auth/login-wali`, `/login/wali`, `/login/guru` → 404. `sesi-habis` dengan `tk_role=guru` → `/staff/login?next=`, dengan `wali_murid` → `/login?next=`. Sudah masuk buka `/login` atau `/staff/login` → 307 `/dashboard` (wali, guru, Kepala Sekolah). Wali buka `/dashboard/guru` dan `/dashboard/keuangan/laporan`, guru buka `/dashboard/anak` dan `/dashboard/onboarding` → redirect `/dashboard?akses=ditolak` (redirect setelah streaming: HTTP 200 dengan meta refresh + `NEXT_REDIRECT`).
- Browser, wali: landing punya tepat satu tautan ke `/staff/login` (footer); `/login` tanpa tautan ke login staff dan tanpa pilihan role, tanpa scroll horizontal; isian kosong → dua pesan; NIS/password salah → pesan generik; tombol "Memeriksa..." nonaktif selama request; masuk → `/dashboard`; buka `/staff/login` dan `/login` → `/dashboard`; buka `/dashboard/guru` → beranda; Keluar → `/login`. Wali `TA20250022` dengan password awal (`21092021`) → `/dashboard/ganti-password`, buka `/dashboard/tagihan` tetap ke ganti password.
- Browser, staff: guru pending → `/menunggu-persetujuan` dengan tautan kembali ke `/staff/login`; email/password salah → pesan generik; 4 percobaan salah → pesan jeda, tombol "Coba lagi dalam 57 detik" nonaktif, 3 detik kemudian 54, Enter tidak mengirim. Guru dengan `?next=/dashboard/murid` → `/dashboard/murid`; buka `/dashboard/anak` → beranda; buka `/login` → `/dashboard`; Keluar → `/staff/login`. Kepala Sekolah → beranda dengan "Perlu Tindakan".
- Browser, jeda wali sampai habis: 6 percobaan salah untuk NIS yang sama → hitungan, gaya tombol `opacity 1`, teks `#0A6E04` di atas `#E6F4E1`; setelah hitungan habis tombol kembali "Masuk", pesan jeda hilang, login berhasil.
- Belum diuji: axe dan pembaca layar untuk halaman login baru; Safari/Chromium; tampilan desktop (hanya 390 px).

### Fase 8 (branch `fe/fase-6-8`)

Dikerjakan agent lain (Gemini lewat Antigravity) dalam lima commit (`3e3c3b3`..`47beac9`), lalu direview dan diperbaiki (lihat "Review Fase 8"). Isi akhir:

File baru:

- `src/app/error.tsx`: error boundary untuk error dari layout (lihat Keputusan Fase 8).
- `README.md`: instalasi, variabel `.env`, perintah, fitur per peran, syarat deploy.
- `docs/review/fase-8/*.png`: screenshot HP 390 px Kepala Sekolah (PPDB, CMS lima tab, galeri, pengaturan lima tab, log aktivitas), desktop 1280 px (landing, login, beranda tiga peran, tagihan wali), dan halaman yang dibuka saat uji (`7a`–`7f`, hanya membuka halaman tanpa menjalankan aksi).

File yang diubah:

- `src/types/api.d.ts`: `npm run gen:api` dari `api.json` backend terbaru (`PerbaruiKegiatanRequest`, `PerbaruiMuridRequest`). Dicek ulang: generate ulang tidak mengubah file.
- `src/lib/api/kegiatan.ts`, `src/components/features/kegiatan/detail-kegiatan.tsx`: `PUT /kegiatan/{id}` mengirim JSON tanpa `kelas_id`; `useUbahKegiatan(id)` tanpa id kelas.
- `src/lib/api/murid.ts`, `src/components/features/murid/form-murid.tsx`: tipe `BodyUbahMurid`, props `FormMurid` dibedakan untuk tambah dan ubah, body dibentuk `keBody()`.
- `src/lib/api/publik.ts`: error diteruskan dan dicatat, build tanpa backend lewat `connection()`.
- `src/app/(public)/error.tsx`, `src/app/dashboard/error.tsx`: tombol Muat Ulang memakai `retry`.
- `src/components/features/beranda/kepala-sekolah/grafik-pemasukan.tsx`, `src/components/features/laporan/grafik-tagihan-bulanan.tsx`: `aria-hidden` + `accessibilityLayer={false}`.
- `src/components/features/landing/kontak.tsx`: struktur `dl` yang valid.
- `src/components/features/website/tombol-simpan-tab.tsx`: `sticky bottom-4`.
- `src/components/features/pembayaran/antrean-verifikasi.tsx`: judul kartu `h2` (axe `heading-order`).

Pengujian (build produksi `next start`, Firefox headless lewat puppeteer-core di luar repo, backend lokal):

- `lint`, `typecheck`, `check:slop` bersih. `build` bersih dengan backend hidup, dan dengan backend mati (`BE_API_URL` ke port tertutup): exit 0, 15 route publik/auth menjadi dinamis.
- Backend mati saat runtime (build tanpa backend, `next start` tanpa backend): `/`, `/pengumuman`, `/galeri/xyz`, `/ppdb`, `/login` membalas 500 dan menampilkan "Halaman belum bisa ditampilkan"; `/galeri/xyz` tidak berubah menjadi 404. Log server mencatat `Mengambil /public/... dari backend gagal`.
- Backend hidup: `/`, `/pengumuman`, `/galeri`, `/ppdb`, `/login` 200; `/galeri/tidak-ada` dan `/pengumuman/tidak-ada` 404.
- Ubah kegiatan (Kepala Sekolah, UI): `PUT /kegiatan/12` `application/json` berisi `tanggal`, `tema`, `judul`, `deskripsi` → 200, judul di backend berubah, lalu dikembalikan ke judul seeder "Praktik wudu dan salat duha" (sebelumnya tertinggal akhiran "(uji)").
- Murid (UI): tambah murid uji → `POST /murid` multipart tanpa `status`/`tanggal_keluar` → 201, NIS `TA20260031`; ubah catatan → `PUT` dengan `status` → 200; status pindah tanpa tanggal keluar → ditahan di browser dengan pesan; pindah dengan tanggal → 200 (`status=pindah`); kembali aktif → 200, `tanggal_keluar` kosong. Murid uji lalu dihapus.
- HP 390 px Kepala Sekolah: baris simpan di Website (Profil Sekolah, Program) dan Pengaturan (Rekening, PPDB) berjarak 16 px dari bawah layar, tombol aktif bisa diklik (tidak tertutup) di posisi scroll atas, tengah, bawah.
- Grafik beranda Kepala Sekolah dan laporan: `<svg>` tanpa `tabindex`/`role`, di dalam `aria-hidden`, tanpa elemen yang bisa difokus di dalamnya.
- axe-core (semua aturan bawaan, desktop 1280 px): 0 pelanggaran di `/`, `/pengumuman`, `/galeri`, `/ppdb`, `/ppdb/daftar`, `/ppdb/status`, `/login`, `/login/wali`, `/login/guru`, `/daftar-guru`; Kepala Sekolah `/dashboard`, `/dashboard/keuangan/laporan`, `/dashboard/website`, `/dashboard/pengaturan`, `/dashboard/pembayaran` (setelah perbaikan `heading-order`), `/dashboard/murid`; guru `/dashboard`, `/dashboard/rapor`, `/dashboard/kegiatan`. Halaman wali tidak diperiksa axe di review ini. axe tidak menggantikan uji pembaca layar, yang belum dilakukan.
- Uji asap wali, keyboard, dan baris sticky: lihat "Penutupan Fase 8" di bawah.

Data backend yang berubah: kegiatan 12 (judul dikembalikan), murid uji "Nadia Putri Rahmawati" (`TA20260031`, dihapus; akun wali otomatisnya nonaktif).

### Penutupan Fase 8 (branch `fe/fase-6-8`)

File yang diubah:

- `src/components/features/rapor/editor-rapor.tsx`, `src/components/features/tahun-ajaran/wizard-kenaikan.tsx`: baris simpan `sticky bottom-4`.
- `src/app/globals.css`, `src/components/layout/dashboard/{shell-dashboard,bottom-nav-wali}.tsx`: `scroll-padding` untuk topbar dan navigasi bawah wali, penanda `data-topbar-dashboard` dan `data-nav-bawah-wali`.
- `src/components/shared/zona-unggah.tsx`: fokus setelah memilih dan menghapus file.

Pengujian (build produksi `next start`, Firefox headless 390 × 844, backend lokal):

- Persiapan data: rapor semester 1 untuk Sakura Putra (`TA20250028`, TK B2) dibuat guru Endang Susilowati lewat API (draft → isi tiga elemen → ajukan) lalu diterbitkan Kepala Sekolah (rapor 19), karena tidak ada wali yang masih memakai password awal dengan rapor terbit.
- Uji asap wali `TA20250028` (masih `wajib_ganti_password`): login NIS + password awal (keyboard) → `/dashboard/ganti-password` → ganti password (keyboard, Enter) → `/dashboard/onboarding` → isi nama, nomor HP, alamat, pekerjaan → `/dashboard`. Lalu beranda, tagihan, detail tagihan 118 (terlambat), kegiatan dan detail kegiatan 10, rapor dan detail rapor 19, pengumuman, agenda, pembayaran, anak, profil, notifikasi, PPDB terbuka tanpa error.
- Unggah bukti transfer di tagihan 118: JPEG dan PNG palet (`logo-tk.png`) → `POST /tagihan/118/pembayaran` 201, toast "Bukti transfer terkirim. Sekolah akan memeriksanya.", riwayat menampilkan pembayaran. Setiap pembayaran uji ditolak Kepala Sekolah lewat API dengan alasan "Uji coba review Fase 8, bukan pembayaran sungguhan." supaya tagihan kembali `terlambat`.
- axe-core (semua aturan bawaan) di 390 px: 0 pelanggaran di `/login/wali`, `/dashboard/ganti-password`, `/dashboard/onboarding`, dan 14 halaman wali di atas; tidak ada scroll horizontal. axe dijalankan sebelum perubahan `scroll-padding` dan fokus `ZonaUnggah` (keduanya tidak mengubah markup yang diperiksa axe) dan tidak diulang sesudahnya.
- Keyboard:
  - `/login/wali`: urutan Tab logo → "Pilih jenis akun lain" → NIS anak → Password → Tampilkan password → Masuk → info pendaftaran → "Masuk dengan email"; login dengan Enter berhasil.
  - `/dashboard/ganti-password`: Password awal → Tampilkan → Password baru → Tampilkan → Ulangi → Tampilkan → Simpan Password Baru → Keluar; Enter di isian terakhir mengirim form.
  - Form bukti transfer: Tab mencapai input file (label dropzone mendapat ring hijau), tanggal (empat segmen tanggal Firefox), bank, nama pemilik, tombol kirim (ring dengan offset). Temuan dan perbaikannya: fokus hilang ke `body` setelah memilih file, dan tombol kirim tertutup navigasi bawah saat difokus. Setelah perbaikan: fokus ke "Hapus bukti-transfer.jpg" setelah memilih, Enter menghapus dan fokus kembali ke input, tombol kirim di y=456–504 (tidak tertutup), kirim dengan Enter → 201.
  - Pemilih file OS tidak bisa dibuka di browser headless; file dipasang dengan `uploadFile` setelah input difokus lewat Tab.
- Baris sticky di 390 px: editor rapor (guru `nur.aini`, rapor draft 16, setelah diubah) dan wizard kenaikan (Kepala Sekolah, dengan kelas TK B1 2027/2028 sementara) berjarak 16 px dari bawah layar; tombol aktif bisa diklik di posisi scroll atas, tengah, bawah. Kenaikan tidak disimpan.
- `lint`, `typecheck`, `check:slop` bersih; `build` bersih dengan backend hidup dan dengan backend mati.
- Belum diuji: pembaca layar sungguhan; Safari/Chromium di HP asli; halaman wali dengan lebih dari satu anak.

Data backend yang berubah: rapor 19 (Sakura, semester 1, terbit); wali `TA20250028` sudah melengkapi profil (nama "Rina Wulandari", HP, alamat, pekerjaan) lalu password-nya dikembalikan ke password awal lewat reset Kepala Sekolah (`wajib_ganti_password = true` lagi, onboarding tidak akan muncul lagi karena profil sudah lengkap); pembayaran 211–214 ditolak (tagihan 118 tetap `terlambat`); kelas TK B1 2027/2028 dibuat lalu dihapus; draft rapor 16 tidak disimpan.

## Review Fase 8

Temuan pada lima commit Gemini dan perbaikannya:

- `publik.ts` ditulis ulang dengan `try/catch` yang mengembalikan `PROFIL_CADANGAN` (NPSN, alamat, telepon, email, visi, misi, dan teks hero karangan, disalin dari seeder demo) atau daftar kosong, tanpa log. Saat runtime backend mati, landing tampil normal dengan data itu; detail yang gagal menjadi 404; `error.tsx` tidak pernah muncul. Melanggar C1 (error ditelan) dan C3 (data palsu ke publik). Diganti (Keputusan Fase 8).
- Error dari layout publik tidak pernah sampai ke `(public)/error.tsx`, jadi halaman error yang ada tidak berguna untuk kasus backend mati; ditemukan saat menguji perbaikan di atas. Ditambah `src/app/error.tsx`.
- Grafik: `aria-hidden` dihapus sehingga data terbaca dua kali. Dikembalikan dengan `accessibilityLayer={false}`.
- Kontak: `dl` diganti `p`, pasangan label–isi hilang. Dikembalikan ke `dl` yang valid.
- `TombolSimpanTab` `bottom-4`: benar, alasannya di changelog Gemini ("tidak bertabrakan dengan menu bawah") keliru.
- Kegiatan dan murid: benar dan jalan ke backend; body murid dirapikan.
- README: banyak klaim salah (lihat commit `docs(readme)`), ditulis ulang.
- Dokumentasi: status Fase 6–7 "belum direview" dihapus tanpa review; Fase 8 ditandai selesai tanpa review; "0 pelanggaran (WCAG 2.0, 2.1 Level A & AA)" padahal yang dijalankan axe otomatis; tombol `GalatMuat` disebut "Coba lagi" (sebenarnya "Muat Ulang"); wali disebut berhasil ganti password (tidak); `NEXT_PUBLIC_API_URL` di perintah build tidak ada di proyek; `TambahMuridRequest` tidak ada (namanya `SimpanMuridRequest`). Diganti catatan di atas.
- Screenshot: `4d` dan `4e` salinan `4a`, `7b` berisi layar ganti password; `7c`–`7f` bernama aksi yang tidak dijalankan. Diganti, dihapus, atau diberi nama sesuai isi.
- Tidak ditemukan: sisa kode/teks login Google di `src`, README, `.env.example`; gradien, glow, blur; `any`, `@ts-ignore`, `eslint-disable`; file sementara yang ter-commit.

### Fase 7 (branch `fe/fase-6-8`)

File baru:

- `src/app/api/revalidate/route.ts`, `src/lib/api/website.ts` (`segarkanWebsite`).
- `src/lib/api/{ppdb,galeri,log-aktivitas}.ts`, `src/lib/use-peringatan-belum-disimpan.ts`.
- `src/components/shared/kelola-foto.tsx` (dipakai kegiatan dan galeri).
- `src/components/features/ppdb-sekolah/{daftar-pendaftar,detail-pendaftaran,dokumen-pendaftaran,dialog-terima,ringkasan-ppdb}.tsx`.
- `src/components/features/website/{halaman-website,form-profil-sekolah,form-hero,form-daftar-berikon,form-fasilitas,unggah-gambar-cms,pilih-ikon,tombol-simpan-tab}.tsx`.
- `src/components/features/galeri-sekolah/{daftar-album,dialog-album,detail-album}.tsx`.
- `src/components/features/pengaturan/{halaman-pengaturan,form-rekening,form-aturan-tagihan,form-ppdb,elemen-penilaian}.tsx`.
- `src/components/features/log-aktivitas/tabel-log-aktivitas.tsx`.
- Halaman `src/app/dashboard/{ppdb/[id],website,website/galeri,website/galeri/[id],log-aktivitas}/page.tsx`.
- `docs/review/fase-6-7/*.png`: screenshot review Fase 6 dan 7.

File yang diubah:

- `src/app/dashboard/ppdb/page.tsx` (tampilan Kepala Sekolah), `src/app/dashboard/pengaturan/page.tsx` (tab).
- `src/lib/api/pengaturan-dashboard.ts`: skema zod grup profil, landing, keuangan, PPDB; `pesanErrorPengaturan()`; `useUnggahGambarPengaturan()`; simpan membuang cache publik per grup.
- `src/lib/api/{pengumuman,agenda,guru,rapor,query-keys}.ts`: revalidate website, hook elemen penilaian, key PPDB/galeri/log.
- `src/lib/constants/ikon-cms.ts` (`LABEL_IKON_CMS`), `src/types/domain.ts` (`PendaftaranDetail`).
- `src/components/features/pengaturan/form-info-wali.tsx`: melaporkan perubahan belum disimpan.
- `src/components/features/kegiatan/kelola-foto-kegiatan.tsx`: memakai `KelolaFoto`.
- `src/components/features/ppdb/pendaftaran-saya.tsx`: nama anak menaut ke detail.
- `src/components/features/landing/keunggulan.tsx`: ikon CMS di dalam bintang.

Pengujian Fase 7 (dev server lalu `next start` ke backend lokal, Firefox headless):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- PPDB: ringkasan "Dibuka, 2027/2028, sisa 36 dari 40"; tab Baru berisi 2 pendaftar. PPDB-2027-0002: verifikasi → dialog terima hanya menawarkan kelas TK A1 2027/2028 → diterima dengan NIS `TA20270002`, tertaut ke akun wali pendaftar. PPDB-2027-0003 (terverifikasi) ditolak dengan alasan → alasan tampil. Wali `TA20260001` membuka `/dashboard/ppdb/1` miliknya tanpa tombol keputusan.
- CMS: NPSN 3 angka → pesan; pindah tab saat ada perubahan → konfirmasi, batal tetap di tab; sambutan Kepala Sekolah (Tiptap) tersimpan; keunggulan kosong → "Judul wajib diisi." dan "Pilih ikon."; tiga keunggulan dengan ikon tersimpan; fasilitas dengan foto tersimpan (`gambar_url` terisi).
- CMS ke landing di `next start`: `/` memuat keunggulan, fasilitas, dan sambutan baru; subjudul pembuka diubah lalu `GET /` berikutnya langsung berisi subjudul baru (revalidate berjalan). `/api/revalidate` tanpa sesi → 401, sesi guru → 403, tag tidak dikenal → 422, origin asing → 403.
- Galeri: judul kosong → pesan; album baru → halaman detail; unggah 3 foto, keterangan, geser urutan, tampilkan di website → `/galeri/lomba-mewarnai-hari-anak-nasional` publik menampilkan album. Kelola foto kegiatan 13 tetap berjalan setelah dipindah ke `KelolaFoto`.
- Pengaturan: rekening kosong → tiga pesan; tambah rekening kedua → tersimpan (2), dihapus lagi → 1. Jatuh tempo 30 → "Antara tanggal 1 dan 28." (tidak disimpan). PPDB dibuka tanpa tahun ajaran → pesan (tidak disimpan). Elemen: kode "uji coba" → pesan format; "MOTORIK" ditambahkan lalu dihapus; hapus Jati Diri → pesan backend "sudah dipakai di rapor ...".
- Log aktivitas: saringan jenis Pengaturan menampilkan "Mengubah pengaturan: keuangan.rekening".
- Data backend yang berubah: pendaftaran 2 diterima (murid 64 `TA20270002`), pendaftaran 3 ditolak, `profil.npsn` 20328765, `profil.sambutan_kepsek`, subjudul pembuka, tiga keunggulan, fasilitas Taman bermain, album galeri 3 (publik, 3 foto).
- Catatan lingkungan: di tengah sesi laptop restart; server backend dijalankan ulang dengan `php artisan serve` (tanpa migrate/seed dan tanpa mengubah kode backend), dan harness uji di `/tmp` dibuat ulang.

### Fase 6 (branch `fe/fase-6-8`)

File baru:

- `src/lib/api/{kegiatan,rapor,pengumuman,agenda,wali}.ts`: hook React Query per modul; `src/lib/{rapor,pengumuman}.ts`: nama file PDF rapor, periode, label sasaran pengumuman.
- `src/components/shared/editor-teks.tsx`: editor Tiptap bersama.
- `src/components/features/kegiatan/{kartu-kegiatan,feed-kegiatan,form-kegiatan,tambah-kegiatan,detail-kegiatan,kelola-foto-kegiatan}.tsx`.
- `src/components/features/rapor/{daftar-rapor-wali,rapor-kelas,review-rapor,rapor-kepala-sekolah,detail-rapor,editor-rapor,foto-elemen-rapor,tampilan-rapor,aksi-rapor,tombol-pdf-rapor}.tsx`.
- `src/components/features/pengumuman/{feed-pengumuman,detail-pengumuman,form-pengumuman,pilih-kelas,pengumuman-baru,ubah-pengumuman}.tsx`.
- `src/components/features/agenda/{kalender-agenda,form-agenda,halaman-agenda}.tsx`.
- Halaman `src/app/dashboard/{kegiatan,kegiatan/baru,kegiatan/[id],rapor,rapor/[id],pengumuman,pengumuman/baru,pengumuman/[id],pengumuman/[id]/ubah,agenda}/page.tsx`.

File yang diubah:

- `src/lib/api/query-keys.ts` (key kegiatan, rapor, elemen penilaian, pengumuman, agenda), `src/lib/api/kelas.ts` (`useKelasAktif`), `src/lib/tanggal.ts` (`geserBulan`, `hariDalamBulan`), `src/lib/constants/status.ts` (`NADA_JENIS_AGENDA`), `src/types/domain.ts` (`RaporDetail`, `ElemenPenilaian`).
- `src/components/features/galeri/grid-foto-galeri.tsx`: prop `privat` dan `keteranganDiBawah` untuk foto kegiatan.
- `src/components/features/wali/daftar-anak.tsx`: memakai `useAnakWali`.
- `src/components/features/laporan/daftar-tunggakan.tsx`: tombol Kirim Pengumuman di samping total.

Screenshot review Fase 6 dan 7 ada di `docs/review/fase-6-7/`: `1-feed-kegiatan-wali-hp`, `1b-detail-kegiatan-wali-hp`, `2a-rapor-kelas-guru`, `2-editor-rapor-guru`, `3-review-rapor-kepala-sekolah`, `3b-review-rapor-detail`, `4-form-pengumuman`, `5-kalender-agenda`, `5b-kalender-agenda-wali-hp`, `6a-daftar-ppdb`, `6-review-ppdb`, `7-cms-website-keunggulan`, `7b-cms-website-profil`, `7c-landing-hasil-cms` (diambil dari `next start`).

Pengujian Fase 6 (dev server ke backend lokal, Firefox headless):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Kegiatan (guru `nur.aini`): kirim kosong → "Pilih kelas." dan "Judul kegiatan wajib diisi."; simpan dengan 3 foto (kegiatan 13) → detail; keterangan foto 1 tersimpan; geser foto 1 ke bawah → urutan berubah; hapus foto 3 → sisa 2; ubah judul → "Kegiatan tersimpan."; lightbox terbuka, panah kanan pindah ke foto 2.
- Rapor (guru `nur.aini`, TK A1): ringkasan "15 murid · ... · 12 belum dibuat"; Buat Draft (rapor 19, Aurora); ajukan kosong → pesan backend "Lengkapi deskripsi elemen ..." di dialog; tinggi 300 → "Tinggi badan antara 50 dan 200."; isi tiga elemen, foto elemen, catatan → tersimpan → diajukan (editor hilang).
- Rapor (Kepala Sekolah): tab Menunggu Review 5; di rapor 19 Terbitkan nonaktif selama ada perubahan; Simpan Perbaikan → Terbitkan → Terbit. Minta revisi rapor 10 dengan catatan → catatan tampil. Tarik rapor 1 tanpa catatan → "Catatan untuk guru wajib diisi."; dengan catatan → Perlu revisi.
- Wali `TA20250001`: sebelum ditarik rapor 1 bisa dibuka dan PDF 200; sesudah ditarik → kotak "Rapor ini belum bisa dibuka" (HP).
- Pengumuman: dari Tunggakan (TK A1) → 6 murid terpilih, judul dan isi terisi → terbit (pengumuman 8, "Untuk: 6 murid"). Form kosong → dua pesan; target kelas tanpa kelas → "Pilih minimal satu kelas."; daftar poin lewat toolbar tersimpan sebagai `<ul><li>`; draft (pengumuman 9) → ubah → terbit. Guru `sri.wahyuni` hanya melihat opsi Kelas tertentu dan Murid tertentu. Wali `TA20260001` melihat pengingat di feed, tanpa draft.
- Agenda (Kepala Sekolah): tanggal selesai sebelum mulai dan judul kosong → dua pesan; tambah agenda 9 Oktober → pilih tanggal 9 menyaring daftar; ubah jenis; hapus. Wali di HP melihat Desember 2026 tanpa tombol tambah dan tanpa badge Internal.
- Tidak ada error konsol browser selama pengujian di atas.
- Data backend yang berubah: kegiatan 13 (TK A1, 2 foto), rapor 19 terbit, rapor 10 revisi, rapor 1 ditarik (revisi), pengumuman 8 dan 9 terbit.

### Fase 5 (branch `fe/fase-4-5`)

File baru:

- `src/lib/api/{tagihan,pembayaran,jenis-tagihan,keringanan,laporan,segarkan-keuangan}.ts`.
- `src/components/shared/pilih-murid.tsx`.
- `src/components/features/tagihan/{tagihan-wali,tabel-tagihan,detail-tagihan,aksi-tagihan,rekening-sekolah,form-bukti-transfer,riwayat-pembayaran,dialog-ubah-tagihan,dialog-catat-pembayaran,dialog-tagihan-sekali,dialog-generate-tagihan,tagihan-murid}.tsx`.
- `src/components/features/pembayaran/{pembayaran-sekolah,pembayaran-wali,antrean-verifikasi,riwayat-pembayaran-sekolah,aksi-verifikasi,bukti-transfer,tombol-kwitansi}.tsx`.
- `src/components/features/keuangan/{daftar-jenis-tagihan,form-jenis-tagihan,daftar-keringanan,form-keringanan}.tsx`, `src/components/features/laporan/{laporan-keuangan,grafik-tagihan-bulanan,daftar-tunggakan}.tsx`.
- Halaman `src/app/dashboard/{tagihan,tagihan/[id],pembayaran,keuangan/jenis-tagihan,keuangan/keringanan,keuangan/laporan,keuangan/tunggakan}/page.tsx`.

File yang diubah:

- `src/lib/api/query-keys.ts` (key keuangan), `src/lib/tagihan.ts` (`tagihanTerbuka()`), `src/app/globals.css` (`--grafik-terbayar`, `--grafik-belum`).
- `src/app/dashboard/murid/[id]/page.tsx`: bagian tagihan di detail murid. `src/components/features/kelas/tambah-murid-kelas.tsx`: memakai `PilihMurid`.
- `src/components/features/beranda/kepala-sekolah/perlu-tindakan.tsx`: guru menunggu persetujuan membuka `/dashboard/guru?status=pending`.

Pengujian Fase 5 (dev server ke backend lokal, Firefox headless):

- `lint`, `typecheck`, `build`, `check:slop` bersih (build sempat gagal di prerender `/login` saat backend mati setelah laptop restart, lalu lolos setelah backend hidup lagi). Uji setelah restart memakai `next start`.
- Alur bayar sampai lunas pada tagihan 181 (Uang Kegiatan Rika, `terlambat`): wali `TA20260001` di HP membuka detail tagihan, kirim kosong → "Unggah foto atau tangkapan layar bukti transfer." dan "Bank pengirim wajib diisi."; unggah foto + bank BRI → toast "Bukti transfer terkirim...", status Menunggu verifikasi. Kepala Sekolah: tab Menunggu Verifikasi menunjukkan 6; terima di detail tagihan → Lunas, pembayaran Diterima; Unduh Kwitansi → 200 `application/pdf`.
- Catat tunai tagihan 129 (Nardi) → "Pembayaran Rp 150.000 tercatat, tagihan lunas.".
- Ubah tagihan 130 (Endra): potongan Rp 200.000 → "Potongan paling besar Rp 150.000."; jatuh tempo 1 September → "Jatuh tempo baru paling cepat hari ini."; jatuh tempo 10 Oktober 2026 → status kembali Belum dibayar.
- Batalkan tagihan 139 (Pia) tanpa alasan → pesan wajib; dengan alasan → Dibatalkan; aktifkan kembali → toast "aktif kembali dan berstatus terlambat". Catatan tagihan itu sekarang berisi alasan uji (backend tidak menghapus catatan saat aktifkan).
- Tolak satu bukti di antrean dengan alasan → antrean 5 → 4, riwayat tersaring status Ditolak lewat `?tab=riwayat&status=ditolak`.
- Tagihan sekali bayar: validasi jenis, kelas, jatuh tempo; Uang Kegiatan untuk Rika → "0 tagihan dibuat, 1 murid dilewati...". Generate September 2026 → "0 tagihan dibuat, 60 dilewati karena sudah ada." (tidak menambah data).
- Laporan: ringkasan dan tabel tampil (83% lunas), Unduh Excel → 200 `.xlsx`, rentang terbalik → pesan di field. Tunggakan: 23 murid, total Rp 5.850.000. Jenis tagihan: validasi form. Keringanan: validasi form, persen 150 ditolak di browser, 50% untuk Nardi tersimpan lalu dihapus.
- Guru petugas keuangan `siti.rahmawati`: tombol Buat Tagihan Sekali Bayar ada, Generate tidak; antrean pembayaran terbuka; detail tagihan punya Catat Pembayaran dan Ubah Tagihan tanpa Batalkan; `/dashboard/keuangan/jenis-tagihan` → beranda. Guru biasa `nur.aini`: tagihan TK A1 saja (60 tagihan), detail tanpa tombol aksi, `/dashboard/pembayaran` → beranda.
- Tidak ada error di konsol browser selama uji Kepala Sekolah.
- Data backend yang berubah karena pengujian Fase 5: tagihan 181 dan 129 lunas, tagihan 130 jatuh tempo 10 Oktober, catatan tagihan 139, satu bukti transfer seed ditolak.
- Perbaikan setelah melihat screenshot: kartu total di `/dashboard/tagihan` wali memerah kalau ada tagihan terlambat (sama dengan beranda); judul kolom "L/P" di tabel murid menjadi "Jenis kelamin".
- Belum diuji: tambah/ubah jenis tagihan sampai tersimpan, tagihan sekali bayar yang benar-benar membuat tagihan baru, catat transfer dengan bukti oleh petugas, wali unggah ulang setelah ditolak, tampilan HP halaman petugas keuangan.

Screenshot review ada di `docs/review/fase-4-5/` (diambil dari `next start`, Firefox headless): `1-login-wali-hp`, `2-ganti-password-wajib-hp`, `3-ppdb-publik-hp`, `4-tabel-murid`, `5-detail-murid`, `6-antrean-verifikasi`, `7-tagihan-wali-hp`, `7b-detail-tagihan-wali-hp`, `8-laporan-keuangan`.


File baru:

- `src/components/ui/{table,switch}.tsx`: mengikuti pola shadcn (ditulis manual).
- `src/components/shared/{tabel-data,paginasi,dialog-konfirmasi,kolom-cari,saring-segmen,tombol-salin}.tsx`.
- `src/lib/api/{tahun-ajaran,kelas,guru,murid,wali-murid,pengaturan-dashboard,unduh}.ts`: hook React Query per modul dengan invalidasi silang (misalnya simpan murid → murid, kelas, wali murid, dashboard).
- `src/components/features/tahun-ajaran/{daftar-tahun-ajaran,form-tahun-ajaran,wizard-kenaikan,kenaikan-per-kelas,penempatan-kenaikan}`.
- `src/components/features/guru/{daftar-guru,detail-guru,form-guru,tambah-guru,aksi-persetujuan-guru}.tsx`.
- `src/components/features/kelas/{daftar-kelas,detail-kelas,form-kelas,tambah-murid-kelas}.tsx`.
- `src/components/features/murid/{daftar-murid,detail-murid,form-murid,tambah-murid,ubah-murid,kartu-akun-murid,wali-tertaut}.tsx`.
- `src/components/features/wali-murid/{daftar-wali-murid,detail-wali-murid,form-ubah-wali}.tsx`.
- `src/components/features/pengaturan/form-info-wali.tsx`.
- Halaman di `src/app/dashboard/{guru,tahun-ajaran,kelas,murid,wali-murid,pengaturan}/` (lihat peta route).

File yang diubah:

- `src/lib/api/query-keys.ts`: key guru, tahun ajaran, kelas, murid, wali murid, pengaturan. `src/lib/halaman.ts`: `idDariParam()` (id bukan bilangan bulat positif → 404).
- `src/components/features/notifikasi/daftar-notifikasi.tsx`: memakai `SaringSegmen` dan `Paginasi`. `src/components/features/ppdb/daftar-ppdb-publik.tsx`: memakai `TombolSalin`.
- `eslint.config.mjs`: `react-hooks/incompatible-library` dimatikan dengan alasan di komentar.

Pengujian Fase 4 (dev server ke backend lokal, Firefox headless; Kepala Sekolah, guru `nur.aini`):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Sepuluh halaman Kepala Sekolah (guru, guru pending, tahun ajaran, kelas, murid, wali murid, pengaturan, kenaikan, tambah guru, tambah murid) memuat tanpa error konsol.
- Kartu akun Rika (`TA20260001`): `GET /api/proxy/murid/1/kartu-akun` 200 `application/pdf`. Bella (`TA20250004`, akun otomatis nonaktif): pesan backend "Tidak ada akun wali aktif dengan username TA20250004. ..." tampil di kartu.
- Tautan wali Rika: hubungan Iriana diubah ke Wali lalu kembali ke Ibu; kontak utama dipindah ke Iriana lalu kembali ke Joko.
- Reset password wali `TA20250022`: dialog menyebut tanggal lahir Jaga; setelah reset, detail menampilkan "Wali masih memakai password awal". Akun itu kembali ke password `31102021`.
- Guru Dwi Lestari: email kosong → "Email wajib diisi."; simpan data tanpa perubahan → "Data guru tersimpan.".
- Kelas: validasi nama/kelompok, pendamping sama dengan wali kelas ditolak di browser; kelas uji TK B1 di 2027/2028 dibuat, wizard kenaikan 2026/2027 → 2027/2028 menampilkan 60 murid dengan saran TK B1, lalu kelas uji dihapus. Tanpa kelas tujuan → "Belum ada kelas di Tahun Ajaran 2027/2028.". Kenaikan tidak disimpan supaya data demo tetap.
- Banner: judul kosong saat aktif → pesan; judul diubah dan disimpan, lalu dikembalikan ke judul semula (dicek lewat `GET /pengaturan`).
- Guru `nur.aini`: `/dashboard/murid` hanya TK A1 (tampilan kartu di HP), `/dashboard/kelas` hanya TK A1 tanpa tombol tambah, `/dashboard/wali-murid` → beranda dengan pesan tidak punya akses.
- Belum diuji: tambah guru dan tambah murid sampai tersimpan (supaya tidak menambah akun demo), persetujuan/penolakan guru pending, nonaktifkan guru/wali, simpan kenaikan kelas, hapus murid, keluarkan murid, dan unggah foto guru/murid.

### Penyesuaian login wali NIS (branch `fe/fase-4-5`, sebelum Fase 4)

Backend mengganti login Google dengan login NIS anak + password, menghapus kode tautan, dan membuka PPDB tanpa login (Bagian A, commit `1d8355c` di `main`, sudah di-merge).

File baru:

- `src/app/api/auth/login-wali/route.ts`: BFF `POST /auth/login-wali` (menggantikan `api/auth/google`).
- `src/components/features/auth/{form-login-wali,tombol-keluar}.tsx`: form NIS + password (NIS dinormalkan huruf besar tanpa spasi), tombol keluar untuk halaman tanpa menu.
- `src/app/dashboard/ganti-password/page.tsx`, `src/components/layout/dashboard/kerangka-tanpa-menu.tsx`: halaman ganti password wajib; kerangka tanpa menu dipakai bersama onboarding.
- `src/components/features/wali/form-tambah-anak.tsx` (menggantikan `form-tautkan-anak.tsx`): `POST /wali/tambah-anak`. NIS/tanggal lahir salah → pesan backend di field NIS; anak sudah tertaut/tidak aktif dan batas percobaan → kotak pesan.
- `src/components/features/ppdb/`: `form-pendaftaran` (4 langkah: data anak, orang tua, dokumen, periksa), `langkah-{data-anak,orang-tua,dokumen}`, `ringkasan-pendaftaran`, `penanda-langkah`, `skema-pendaftaran` (aturan sama dengan `BuatPendaftaranRequest`), `daftar-ppdb-publik`, `daftar-ppdb-wali`, `cek-status-ppdb`, `hasil-status-ppdb`, `pendaftaran-saya`.
- `src/app/(public)/ppdb/{daftar,status}/page.tsx`, `src/app/dashboard/ppdb/{page,daftar/page}.tsx`.
- `src/components/shared/{zona-unggah,kolom-radio}.tsx`, `KolomPilih` di `kolom-teks.tsx`, `src/lib/api/multipart.ts` (`keFormData`).
- Dari branch lokal `simpan/banner-data-wali` (cherry-pick `588a511`, branch sudah dihapus): `src/components/features/beranda/wali/info-sekolah.tsx` (banner `info_sekolah`, isi teks biasa dengan baris baru), `src/components/features/wali/form-data-wali.tsx` (alamat, pekerjaan, NIK di profil).

File yang dihapus: `src/app/api/auth/google/route.ts`, `src/components/features/auth/masuk-google.tsx`, `src/components/features/wali/form-tautkan-anak.tsx`; paket `@react-oauth/google`; variabel `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.

File yang diubah:

- `src/types/api.d.ts`: generate ulang. `scripts/gen-api.mjs` sekarang memakai API Node openapi-typescript dengan `transform`: field `format: binary` menjadi `Blob` (`Blob | null` kalau nullable), supaya `File` bisa masuk body multipart tanpa cast. Selain 20 baris itu isinya sama dengan hasil CLI.
- `src/lib/auth/{masuk,bff,path}.ts`, `src/components/providers.tsx`, `src/app/dashboard/layout.tsx`: login NIS, `tujuanSetelahMasuk()` dengan ganti password wajib, `RUTE_GANTI_PASSWORD`, penanganan `PASSWORD_WAJIB_DIGANTI`. `src/types/domain.ts`, `src/lib/api/errors.ts`: kode error baru, alias `Pendaftaran`, `PendaftaranPublik`.
- `src/components/features/profil/form-ganti-password.tsx`: prop `wajib` (label "Password awal", setelah berhasil ambil ulang `/auth/me` lalu lanjut ke onboarding/beranda). `form-profil.tsx`: username NIS untuk wali, `skemaNama`.
- `src/components/features/wali/{form-onboarding,form-data-wali}.tsx`: `PUT /wali/profil` wajib `nama` dan `no_hp`. Onboarding menambah kolom nama (terisi nama sementara "Wali ..."); form data wali mengambil nama dan nomor HP dari sesi.
- `src/app/dashboard/profil/page.tsx`: catatan "Masuk dengan Google" dihapus, ganti password untuk semua role.
- `src/app/(auth)/login/{page,wali/page,guru/page}.tsx`, `lupa-password/page.tsx`, `src/app/(public)/ppdb/page.tsx`, `beranda-wali.tsx`, `anak-switcher.tsx`, `daftar-anak.tsx`, `src/app/dashboard/anak/page.tsx`: teks login NIS, Tambah Anak, dan PPDB publik.
- `src/lib/gambar.ts`: `kompresGambar()` membungkus hasil menjadi `File` (browser-image-compression kadang mengembalikan Blob biasa, yang membuat validasi `instanceof File` gagal tanpa pesan). `src/lib/constants/label.ts`: `HUBUNGAN`, `OPSI_HUBUNGAN`, `OPSI_JENIS_KELAMIN`, `AGAMA`.
- `PROMPT_FE_TK.md`: B1, B2, B3, B4, B6, contoh pesan C3, glosarium C4 (baris Kode Tautan dihapus mengikuti backend), fase di D.

Keputusan:

- Halaman ganti password wajib ada di dalam `/dashboard` (bukan grup auth) karena butuh sesi dan dijaga layout yang sama.
- `/dashboard/ppdb` untuk Kepala Sekolah masih 404 (Fase 7); bagian wali dibuat sekarang karena diminta bersama PPDB publik.
- Tombol "Lanjut" dan "Kirim Pendaftaran" diberi `key` berbeda. Tanpa itu React memakai ulang elemen tombol yang sama dan mengubah `type` menjadi `submit` di tengah klik, sehingga "Lanjut ke Periksa" langsung mengirim form (ditemukan saat uji; pendaftaran uji PPDB-2027-0006 sampai 0010 terkirim karena bug ini).
- Pilihan agama memakai enam agama di data kependudukan (`AGAMA`); backend menyimpannya sebagai teks bebas maksimal 20 karakter.

Pengujian (dev server ke backend lokal, Firefox 155 headless lewat puppeteer-core di luar repo):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Login wali: kosong → "NIS anak wajib diisi." dan "Password wajib diisi."; `ta2026 0001` + password salah → "NIS atau password salah." dari backend; `TA20260001`/`wali2026` → beranda.
- Ganti password wajib (akun `TA20250022`, password awal `31102021`): login → `/dashboard/ganti-password`; membuka `/dashboard/tagihan` dan `/dashboard/onboarding` kembali ke halaman itu; `/api/proxy/dashboard` → 403 `PASSWORD_WAJIB_DIGANTI`. Setelah ganti → onboarding (nama terisi "Wali Jaga"; kosong → empat pesan field) → beranda dengan banner info sekolah.
- Tambah anak (akun yang sama): tanggal lahir salah → pesan di field NIS; anak sendiri → kotak pesan "Jaga sudah tertaut ke akun Anda."; `TA20250023` benar → toast, kartu anak kedua muncul.
- PPDB publik: validasi langkah 1 (tujuh pesan), dokumen kosong (tiga pesan), file teks ditolak, PDF ditolak di kolom pas foto, NIK yang sudah terdaftar → pesan backend, batas 3 per jam → pesan 429 backend, kirim berhasil → kode `PPDB-2027-0011`. Cek status: tanggal salah → pesan tidak cocok; `0011` → Diajukan; `0004` → ditolak dengan alasan; `0005` → "Selamat, pendaftaran diterima. ...".
- Wali `TA20260001` di `/dashboard/ppdb` melihat pendaftarannya (`PPDB-2027-0001`); form `/dashboard/ppdb/daftar` terbuka. Kiriman dari dashboard wali tidak diuji supaya tidak menambah data demo.
- Data backend yang berubah karena pengujian: `TA20250022` sudah ganti password (sekarang `31102021a`) dan profilnya "Slamet Riyadi"; `TA20250023` ditambahkan ke akun itu sehingga akun otomatis `TA20250023` dinonaktifkan backend; pendaftaran PPDB uji `PPDB-2027-0006` sampai `0011` (semua "Aisyah", status diajukan). Akun `TA20250030` tidak disentuh.

### Sebelum Fase 4 (branch `fe/fase-4-5`)

- `src/types/api.d.ts`: generate ulang dari `api.json` backend hasil revisi audit. Skema detail punya nama sendiri (`TagihanDetailResource`, `MuridDetailResource`, `KelasDetailResource`, `RaporDetailResource`, `PendaftaranDetailResource`, `WaliMuridDetailResource`, `GaleriAlbumDetailResource`, `RiwayatPembayaranResource`), field relasi yang selalu dikirim wajib, tanpa `allOf`.
- `src/types/domain.ts`: alias skema baru (guru, tahun ajaran, kelas, murid, wali murid, jenis tagihan, keringanan, tagihan, pembayaran beserta bentuk detailnya, `NadaInfo`) dan `DataRespons<operasi>` untuk `data` respons tanpa skema bernama (`Dashboard`, `LaporanKeuangan`, `LaporanTunggakan`).
- `src/lib/api/dashboard.ts`: tipe dashboard dari `Dashboard` di `domain.ts`, bukan dari `ReturnType` pemanggilan.
- `src/lib/api/query-string.ts`: boolean tidak lagi diubah ke `1`/`0`; string kosong tidak dikirim.
- `PROMPT_FE_TK.md`: baris "Password | Kata sandi" di glosarium C4. `scripts/check-slop.sh`: menolak "kata sandi" di `src`.

### Fase 3

File baru:

- `src/lib/navigation.ts`: menu per role (B4) dan urutan bottom nav wali.
- `src/lib/auth/{akses,path,anak-aktif}.ts`: `wajibSesi()`, `wajibAkses()`, header path dari proxy, pemilihan anak aktif.
- `src/lib/api/{dashboard,notifikasi,query-string}.ts`, `src/lib/{tagihan,gambar}.ts`, `src/lib/constants/notifikasi.ts`.
- `src/components/layout/dashboard/{shell-dashboard,sidebar,daftar-menu,menu-hp,bottom-nav-wali,menu-pengguna,anak-switcher,anak-aktif,notifikasi-bell,pesan-akses-ditolak}.tsx`.
- `src/components/features/beranda/`: `sapaan-beranda`, `panel-beranda`, `daftar-ringkas`, `kegiatan-ringkas`, `kartu-angka`, `wali/{beranda-wali,kartu-anak,kartu-tagihan,kartu-rapor}`, `guru/{beranda-guru,progres-rapor}`, `kepala-sekolah/{beranda-kepala-sekolah,perlu-tindakan,grafik-pemasukan}`.
- `src/components/features/wali/{form-onboarding,form-tautkan-anak,daftar-anak}.tsx`, `src/components/features/profil/{form-profil,form-ganti-password}.tsx`, `src/components/features/notifikasi/{item-notifikasi,daftar-notifikasi}.tsx`, `src/components/features/auth/use-keluar.ts` (pengganti `tombol-keluar.tsx`).
- `src/components/shared/{kepala-halaman,status-badge,galat-muat,foto-profil,halaman-kosong}.tsx`.
- `src/components/ui/{dropdown-menu,popover,textarea}.tsx`: ditulis manual mengikuti pola shadcn.
- `src/app/dashboard/{onboarding,anak,notifikasi,profil}/page.tsx`, `[...lainnya]/page.tsx`, `not-found.tsx`, `error.tsx`, `loading.tsx`.
- `docs/review/fase-3/*.png`: screenshot beranda wali (HP viewport, HP penuh, desktop, tanpa anak), guru (desktop, HP), Kepala Sekolah (desktop, HP), Anak Saya, Notifikasi.

File yang diubah:

- `src/proxy.ts`: header `x-tk-path` untuk `/dashboard/*`.
- `src/app/dashboard/layout.tsx`: sesi, penjaga onboarding, cookie sidebar dan anak aktif, kerangka dashboard. `src/app/dashboard/page.tsx`: beranda per role.
- `src/lib/api/{client,server}.ts`: `querySerializer`. `src/lib/api/query-keys.ts`: key dashboard, anak wali, notifikasi. `src/lib/auth/cookies.ts`: `tk_sidebar` dan penulis cookie preferensi. `src/lib/auth/skema.ts`: NIK opsional. `src/types/domain.ts`: alias Resource yang dipakai.
- `src/components/shared/{empty-state,kolom-teks}.tsx`: ilustrasi keadaan kosong, `KolomArea`. `src/app/globals.css`: animasi batang `gerak-tumbuh`.

Pengujian Fase 3 (dev server lalu `next start` ke backend lokal, Chromium headless lewat Playwright; token Kepala Sekolah dan guru dari `POST /auth/login`, token wali dari Tinker):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Menu sidebar yang tampil: Kepala Sekolah 22 item (semua grup); guru petugas keuangan: Beranda, Notifikasi, Kelas, Murid, Kegiatan Kelas, Rapor, Pengumuman, Agenda, Tagihan, Pembayaran, Keringanan, Laporan Keuangan, Tunggakan; guru biasa: sampai Tagihan saja; wali: Beranda, Anak Saya, Notifikasi, Kegiatan Kelas, Rapor, Pengumuman, Agenda, Tagihan, Pembayaran, PPDB.
- Onboarding: wali `profil_lengkap = false` yang membuka `/dashboard/tagihan` diarahkan ke `/dashboard/onboarding`; kirim kosong → "Alamat wajib diisi.", "Pekerjaan wajib diisi."; NIK 5 angka → pesan NIK; data benar → toast "Profil tersimpan. Selamat datang!" dan pindah ke beranda.
- Tautkan anak (kode demo): kode salah → "Kode tautan tidak ditemukan..." dari backend di field kode; tanggal lahir salah → "Tanggal lahir tidak cocok..." di field tanggal; data benar → toast, kartu anak muncul, beranda langsung menampilkan anak itu, dan Kepala Sekolah menerima notifikasi "Wali murid baru tertaut" (badge 1, muncul di popover dan halaman notifikasi).
- Ganti anak aktif lewat pemilih di topbar: beranda berganti dari Prakosa ke Ika tanpa muat ulang, dan tetap Ika setelah halaman dimuat ulang (cookie).
- Profil: nomor HP salah → pesan field; simpan → toast, foto profil (JPEG dikompres) terunggah (`avatar_url` baru) dan langsung tampil di form dan topbar. Ganti password dengan password lama salah → pesan backend di field password lama.
- Kepala Sekolah membuka `/dashboard/anak` → kembali ke `/dashboard` dengan toast "Anda tidak punya akses ke halaman itu."; `/dashboard/tidak-ada` → 404 di dalam kerangka dashboard.
- Belum diuji: notifikasi di wali/guru (data demo tidak punya notifikasi untuk mereka), ganti password yang berhasil (sengaja tidak dijalankan supaya akun demo tetap `guru2026`), tampilan dengan foto murid (data demo tanpa foto), pembaca layar, Safari/Firefox. Tautan kartu ke halaman fase 4–7 (kegiatan, pengumuman, tagihan, rapor) masih 404.

### Revisi setelah review Fase 1–2

File baru:

- `src/app/(auth)/login/wali/page.tsx`, `src/app/(auth)/login/guru/page.tsx`: halaman login per jenis akun.
- `src/components/features/auth/{ilustrasi-login,kembali-ke-pilihan}.tsx`: ilustrasi kartu pilihan login (orang tua menggandeng anak, buku terbuka dari logo) dan tautan kembali.
- `src/lib/auth/rute-login.ts`: `RUTE_LOGIN` dan `urlLogin()`.
- `src/components/shared/ornamen/{bintang,perisai,orbit-logo,pola-geometri,sulur,tepi-bergelombang}.tsx`, `src/components/shared/{muncul,angka-naik}.tsx`: ornamen dan gerak.
- `docs/review/font/`: pratinjau tiga pasangan font. `docs/review/fase-2-revisi/`: screenshot landing (desktop, HP), `/login`, `/login/wali`, `/login/guru`.

File yang diubah:

- `src/types/api.d.ts`: generate ulang dari `api.json` backend yang sudah diperbaiki. `src/lib/api/pengaturan.ts` membaca tipe hasil generate (zod dihapus); `src/lib/api/pagination.ts` dihapus; `src/lib/api/publik.ts` memakai `meta` apa adanya.
- `package-lock.json`: disinkronkan dengan npm 11 (`npm ci` gagal karena `@emnapi/core` dan `@emnapi/runtime` tidak tercatat). Versi paket langsung tidak berubah.
- `src/app/globals.css`: token warna baru, font, skala `2xl`, kelas gerak dan keyframe. `src/app/layout.tsx`: Baloo 2 + Andika, `themeColor` hijau logo.
- `src/components/ui/button.tsx`: font Baloo 2, varian `terang` (garis putih di atas hijau), efek tekan. `src/components/ui/field.tsx` dan tautan di form auth serta halaman publik: `text-primary-strong` untuk teks hijau kecil.
- `src/app/(auth)/layout.tsx`, `login/page.tsx`: panel hijau dengan pola, bintang, dan logo berorbit; di HP diganti pita hijau bertepi gelombang. `tab-login.tsx` dihapus.
- `src/proxy.ts`, `src/app/api/auth/sesi-habis/route.ts`, `src/components/providers.tsx`, `src/components/features/auth/{tombol-keluar,form-*}.tsx`, `menunggu-persetujuan/page.tsx`, `ppdb/page.tsx`, navbar, footer: tautan dan redirect ke login baru.
- `src/components/features/landing/*`, `src/components/shared/{judul-bagian,judul-halaman,blok-tanggal}.tsx`, `src/components/layout/publik/*`, `src/lib/format.ts` (`rentangTanggal`): tampilan landing dan halaman publik (lihat "Ornamen dan gerak").
- `PROMPT_FE_TK.md`: B8 dan C7 (aturan gerak dan warna baru), B4 (login terpisah), sapaan "Anda".

Pengujian revisi (`next start` ke backend lokal di container cloud, Chromium headless lewat Playwright):

- `lint`, `typecheck`, `build`, `check:slop` bersih.
- Tanpa cookie ke `/dashboard/tagihan` → 307 `/login?next=%2Fdashboard%2Ftagihan`. Dengan cookie ke `/login`, `/login/wali`, `/login/guru` → 307 `/dashboard`. `/login?next=/dashboard/ppdb` menautkan ke `/login/wali?next=%2Fdashboard%2Fppdb` dan `/login/guru?next=...`; `?next=//evil.com` diganti `/dashboard`.
- Screenshot desktop 1440 px dan HP 390 px diambil setelah halaman digulir sampai bawah (supaya efek muncul selesai).
- Belum diuji: tampilan dengan foto guru, gambar hero, dan fasilitas dari CMS (data demo kosong); perilaku di Safari dan Firefox (hanya Chromium di container).
- `prefers-reduced-motion` diemulasikan di Chromium: dengan `reduce`, tidak ada elemen `data-siap` (isi di bawah layar tetap opacity 1) dan animasi bintang `none`; dengan `no-preference`, 6 grup di bawah layar menunggu (opacity 0) dan bintang berkelip.

### Fase 2

File baru:

- `src/app/(public)/layout.tsx`, `page.tsx`, `error.tsx`, `not-found.tsx`, `pengumuman/(daftar)/{page,loading}.tsx`, `pengumuman/[slug]/page.tsx`, `galeri/(daftar)/{page,loading}.tsx`, `galeri/[slug]/page.tsx`, `ppdb/page.tsx`: halaman publik.
- `src/app/(auth)/layout.tsx`, `login/page.tsx`, `daftar-guru/page.tsx`, `lupa-password/page.tsx`, `reset-password/page.tsx`, `menunggu-persetujuan/page.tsx`: halaman auth.
- `src/app/not-found.tsx`: 404 untuk URL di luar layout publik.
- `src/components/layout/publik/{navbar-publik,menu-publik-hp,footer-publik,tautan-publik}`: navbar (sheet di HP), footer.
- `src/components/features/landing/{hero,pita-ppdb,profil-sekolah,program,keunggulan,fasilitas,daftar-guru,galeri-terbaru,pengumuman-agenda,kontak}.tsx`: section landing, masing-masing dengan komposisi sesuai isinya.
- `src/components/features/galeri/grid-foto-galeri.tsx`: grid foto + lightbox.
- `src/components/features/auth/{tab-login,form-login-guru,masuk-google,form-daftar-guru,form-lupa-password,form-reset-password}.tsx`.
- `src/components/shared/{judul-bagian,judul-halaman,konten-html,avatar-inisial,logo-sekolah,kotak-pesan,empty-state,paginasi-tautan,blok-tanggal,kolom-teks}.tsx`.
- `src/components/ui/{input,label,tabs,sheet,dialog,skeleton,radio-group,field,separator}.tsx`: dari shadcn, disesuaikan (input 44 px, tab 44 px, radio 20 px, overlay tanpa blur, label "Tutup", kelas dark mode dibuang).
- `src/lib/api/{publik,pengaturan}.ts`, `src/lib/auth/{masuk,skema}.ts`, `src/lib/constants/{sekolah,ikon-cms}.ts`, `src/lib/{tanggal,html,halaman}.ts`.
- `docs/review/fase-2/*.png`: screenshot untuk review desain.

File yang diubah:

- `src/app/page.tsx` dihapus (diganti `src/app/(public)/page.tsx`).
- `src/app/globals.css`: gaya `.konten-html`.
- `src/components/ui/button.tsx`: warna border dan ukuran teks dipindah ke varian supaya `buttonVariants()` yang dipakai langsung di `Link` tidak membawa kelas yang bertabrakan.
- `src/app/dashboard/page.tsx`: sapaan "Anda".

Pengujian Fase 2 (`next start` ke backend lokal, browser Firefox 155 headless lewat WebDriver BiDi):

- Semua route publik dan auth membalas 200; `/tidak-ada`, `/pengumuman/tidak-ada`, `/galeri/tidak-ada` membalas 404.
- Form login guru di browser: field kosong → "Email wajib diisi."; password salah → pesan backend di field email; akun `pending` → pindah ke `/menunggu-persetujuan`; akun benar → `/dashboard` menampilkan nama guru. Tombol Keluar → `/login`, cookie `tk_role` hilang.
- Daftar guru: validasi browser menampilkan enam pesan field; email yang sudah dipakai → "Email sudah digunakan." dari backend di field email. Pendaftaran baru tidak dikirim supaya tidak menambah data di backend.
- Lupa password dengan email tidak terdaftar → pesan netral. Reset dengan token palsu → pesan backend dan tautan ke lupa password.
- Lightbox galeri terbuka dengan klik, menampilkan caption dan tombol sebelumnya/berikutnya. Menu HP terbuka lewat tombol.
- Screenshot desktop 1440 px dan HP 390 px ada di `docs/review/fase-2/`.
- Belum diuji: tampilan dengan sambutan, fasilitas, keunggulan, logo, gambar hero, dan peta dari CMS (kosong di data demo), tampilan dengan foto guru (data demo tanpa foto). Pembaca layar belum dicoba; yang sudah dipastikan: label form terhubung ke input, pesan error terhubung lewat `aria-describedby`, tautan "Lewati ke konten", fokus terlihat.

### Fase 1

File baru:

- `package.json`, `package-lock.json`, `.nvmrc`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `components.json`, `.gitignore`: kerangka dari `create-next-app@16.3.6` dan `shadcn init` (Radix, preset Nova), versi paket dipasang persis (tanpa `^`). ESLint menambah `no-explicit-any`, `no-non-null-assertion`, dan `no-console` (kecuali `error`/`warn`) sebagai error. `next.config.ts` membaca `BE_API_URL` untuk `remotePatterns` dan hanya membuka `dangerouslyAllowLocalIP` kalau backend berjalan di localhost.
- `AGENTS.md`: blok aturan agen bawaan Next.js 16. Di-commit karena `next dev` menulisnya ulang kalau hilang.
- `.env.example`: daftar variabel.
- `scripts/gen-api.mjs`: generate tipe dari `API_SPEC_PATH`, berhenti dengan pesan jelas kalau kosong atau file tidak ada.
- `scripts/check-slop.sh`: pemeriksaan C6 (emoji, sisa debug, placeholder, pembungkam checker, kata terlarang C3). Sudah diuji dengan file berisi semua pelanggaran (terdeteksi, keluar dengan kode 1).
- `src/types/api.d.ts` (generate), `src/types/domain.ts`: alias tipe skema, `KodeError`, `ResponsError`, `MetaPaginasi`, `StatusKelasMurid`.
- `src/app/globals.css`: token warna, font, skala tipografi, radius, bayangan (lihat "Desain visual").
- `src/app/layout.tsx`: font, metadata cadangan, `lang="id"`, Providers.
- `src/app/page.tsx`: halaman sementara berisi nama sekolah dari CMS (diganti landing di Fase 2).
- `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/logo-tk.png`, `public/logo-tk-asli.jpeg`: logo dan favicon.
- `src/app/api/auth/{login,google,logout,sesi-habis}/route.ts`, `src/app/api/proxy/[...path]/route.ts`: BFF.
- `src/app/dashboard/layout.tsx`, `src/app/dashboard/page.tsx`, `src/components/features/auth/tombol-keluar.tsx`: dashboard sementara untuk membuktikan login sampai dashboard.
- `src/proxy.ts`: route guard.
- `src/components/providers.tsx`: React Query, nuqs, sonner.
- `src/components/ui/button.tsx`: dari shadcn, disesuaikan (tinggi 40/32/48 px, radius 10 px, varian `highlight` kuning, hover memakai token, transisi warna 150 ms).
- `src/lib/api/{be,server,client,ambil-data,errors,pagination,query-keys}.ts`, `src/lib/auth/{cookies,sesi-cookie,bff,session,role,use-session,redirect}.ts`, `src/lib/format.ts`, `src/lib/constants/{label,status}.ts`, `src/lib/utils.ts` (dari shadcn).

Pengujian Fase 1 (server `next start` ke backend lokal dengan data demo):

- Login guru demo lewat `/api/auth/login`: 200, respons tanpa token, cookie `tk_token` HttpOnly + `tk_role`, keduanya SameSite=Lax, 30 hari.
- `/dashboard` dengan cookie menampilkan nama dan role; `/api/proxy/auth/me` membalas data guru beserta kelas diampu.
- Tanpa cookie ke `/dashboard/tagihan` → 307 ke `/login?next=%2Fdashboard%2Ftagihan`; dengan cookie ke `/login` → 307 ke `/dashboard`.
- Password salah → 422 `VALIDATION_ERROR` dengan pesan di field `email`; akun `pending` → 403 `ACCOUNT_PENDING`.
- POST ke proxy dengan `Origin` asing → 403. Endpoint tidak ada → 404 dari backend.
- `X-Forwarded-For`: enam login gagal dengan email yang sama dari IP `203.0.113.10` → yang keenam 429 (`Retry-After: 60`); email yang sama dari `203.0.113.11` tetap 422. Jadi backend (`TRUSTED_PROXIES=127.0.0.1,::1`) memakai IP yang diteruskan FE.
- Logout: 200, cookie terhapus, `/dashboard` kembali redirect ke login.
- Belum diuji: unggahan multipart lewat proxy (diuji saat fitur unggah dibuat).
