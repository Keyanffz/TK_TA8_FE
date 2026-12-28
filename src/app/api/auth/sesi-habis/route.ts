import { NextResponse, type NextRequest } from "next/server";

import { ROLE_COOKIE } from "@/lib/auth/cookies";
import { amankanTujuan } from "@/lib/auth/redirect";
import { ruteLogin, urlLogin } from "@/lib/auth/rute-login";
import { ambilSesi } from "@/lib/auth/session";
import { hapusCookieSesi } from "@/lib/auth/sesi-cookie";

// Location relatif: di balik reverse proxy, origin request di route handler adalah
// alamat server Next.js (misalnya localhost:3000), bukan domain yang dibuka browser.
// NextResponse.redirect() hanya menerima URL absolut.
function alihkan(lokasi: string): NextResponse {
  return new NextResponse(null, { status: 307, headers: { Location: lokasi } });
}

/**
 * Tujuan redirect dari Server Component saat token di cookie ditolak backend.
 * Server Component tidak bisa menghapus cookie, jadi penghapusan dilakukan di sini.
 * Alamat ini juga bisa dibuka lewat tautan dari situs lain, jadi token diperiksa lagi:
 * sesi yang masih berlaku, atau yang tidak bisa diperiksa karena backend mati, dibiarkan.
 */
export async function GET(request: NextRequest) {
  const tujuan = amankanTujuan(request.nextUrl.searchParams.get("next"));
  const masihDipakai = await ambilSesi().then(
    (user) => user !== null,
    (galat: unknown) => {
      console.error("Sesi tidak dapat diperiksa:", galat);
      return true;
    },
  );
  if (masihDipakai) return alihkan(tujuan);

  const response = alihkan(urlLogin(ruteLogin(request.cookies.get(ROLE_COOKIE)?.value), tujuan));
  hapusCookieSesi(response);
  return response;
}
