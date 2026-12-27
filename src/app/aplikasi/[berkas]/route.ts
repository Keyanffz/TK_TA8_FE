import { notFound } from "next/navigation";

const RILIS_TERBARU = "https://github.com/Keyanffz/TK_TA8_Mobile/releases/latest/download";
const BERKAS: readonly string[] = ["tk-ta8.apk", "versi.json"];

/**
 * Dipakai tombol unduh di beranda dan pemeriksa versi di app yang sudah terpasang di HP wali. Alamatnya tetap,
 * supaya tempat file bisa dipindah tanpa memperbarui app.
 */
export async function GET(_request: Request, { params }: RouteContext<"/aplikasi/[berkas]">) {
  const { berkas } = await params;
  if (!BERKAS.includes(berkas)) notFound();
  return Response.redirect(`${RILIS_TERBARU}/${berkas}`, 307);
}
