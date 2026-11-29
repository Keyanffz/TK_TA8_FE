import type { ReactNode } from "react";

/** Dipasang ulang tiap pindah halaman dashboard wali, jadi isi halaman baru muncul halus (topbar dan menu bawah di layout tetap diam). */
export default function TemplateDashboard({ children }: { children: ReactNode }) {
  return <div className="gerak-halaman">{children}</div>;
}
