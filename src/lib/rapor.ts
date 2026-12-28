import type { Rapor } from "@/types/domain";

/** "Semester 1 · 2026/2027" */
export function periodeRapor(rapor: Pick<Rapor, "tahun_ajaran" | "semester">): string {
  return `Semester ${rapor.semester} · ${rapor.tahun_ajaran.nama}`;
}

/** Hanya guru pembuat rapor yang mengisinya, selama masih draft atau diminta revisi. Guru lain di kelas itu hanya membaca. */
export function pembuatBisaIsi(rapor: Pick<Rapor, "pembuat" | "status">, guruId: number | undefined): boolean {
  return rapor.pembuat.id === guruId && (rapor.status === "draft" || rapor.status === "revisi");
}
