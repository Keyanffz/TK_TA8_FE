import "server-only";

import { cookies } from "next/headers";

import { ambilData } from "@/lib/api/ambil-data";
import { apiServer } from "@/lib/api/server";
import { TOKEN_COOKIE } from "@/lib/auth/cookies";
import type { AbsensiHariIni } from "@/types/domain";

/** Isi yang sama dengan `useAbsensiHariIni()`, untuk dimuat bersama halamannya. */
export async function ambilAbsensiHariIni(): Promise<AbsensiHariIni> {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  return (await ambilData(apiServer({ token }).GET("/absensi/hari-ini"))).data;
}
