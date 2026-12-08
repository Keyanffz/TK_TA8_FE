import type { NextConfig } from "next";

const beApiUrl = process.env.BE_API_URL;
if (!beApiUrl) {
  throw new Error("BE_API_URL belum diisi. Salin .env.example ke .env.local lalu isi nilainya.");
}

const beOrigin = new URL(beApiUrl).origin;

const nextConfig: NextConfig = {
  // Image Docker hanya membawa .next/standalone (server.js beserta dependensi yang terpakai), bukan node_modules utuh.
  output: "standalone",
  // Domain lokal lewat Nginx. Tanpa ini, mode dev menolak sambungan HMR dan halaman tidak interaktif.
  allowedDevOrigins: ["tkta8-fe.test"],
  images: {
    // File publik backend (galeri, logo, foto guru) disajikan dari /storage.
    remotePatterns: [new URL(`${beOrigin}/storage/**`)],
    // Optimizer menolak host yang resolve ke IP lokal. Backend selalu di mesin yang sama: di laptop
    // lewat localhost, di VPS domain api diarahkan ke 127.0.0.1 lewat /etc/hosts. Yang boleh diambil
    // tetap hanya /storage backend sendiri (remotePatterns), dan storage tidak me-redirect.
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
