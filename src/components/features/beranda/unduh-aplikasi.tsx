import { headers } from "next/headers";

import { buttonVariants } from "@/components/ui/button";

/** Tautan APK untuk semua role. Hanya tampil di HP Android, karena APK tidak bisa dipasang di perangkat lain. */
export async function UnduhAplikasi() {
  const peramban = (await headers()).get("user-agent") ?? "";
  if (!peramban.includes("Android")) return null;

  return (
    <a href="/aplikasi/tk-ta8.apk" className={buttonVariants({ variant: "secondary", size: "sm" })}>
      Unduh untuk Android
    </a>
  );
}
