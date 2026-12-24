import type { NextConfig } from "next";

const beApiUrl = process.env.BE_API_URL;
if (!beApiUrl) {
  throw new Error("BE_API_URL belum diisi. Salin .env.example ke .env.local lalu isi nilainya.");
}

const beOrigin = new URL(beApiUrl).origin;

// Tanpa Content-Security-Policy: Next menyisipkan skrip inline, jadi CSP butuh nonce per request.
// HSTS dipasang di Nginx, tempat TLS berakhir.
const HEADER_KEAMANAN = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), geolocation=(self), microphone=()" },
];

const nextConfig: NextConfig = {
  // Image Docker hanya membawa .next/standalone (server.js beserta dependensi yang terpakai), bukan node_modules utuh.
  output: "standalone",
  // Domain lokal lewat Nginx. Tanpa ini, mode dev menolak sambungan HMR dan halaman tidak interaktif.
  allowedDevOrigins: ["tkta8-fe.test"],
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: HEADER_KEAMANAN }];
  },
  images: {
    // Satu-satunya gambar lokal yang boleh lewat optimizer: logo cadangan.
    localPatterns: [{ pathname: "/logo-tk.png", search: "" }],
    // File publik backend (galeri, logo, foto guru) disajikan dari /storage.
    remotePatterns: [new URL(`${beOrigin}/storage/**`)],
    // Optimizer menolak host yang resolve ke IP lokal. Backend selalu di mesin yang sama: di laptop
    // lewat localhost, di VPS domain api diarahkan ke 127.0.0.1 lewat /etc/hosts. Yang boleh diambil
    // tetap hanya /storage backend sendiri (remotePatterns), dan storage tidak me-redirect.
    dangerouslyAllowLocalIP: true,
  },
};

export default nextConfig;
