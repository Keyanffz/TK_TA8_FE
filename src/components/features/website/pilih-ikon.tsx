"use client";

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";

import { RadioGroup } from "@/components/ui/radio-group";
import { IKON_CMS, LABEL_IKON_CMS } from "@/lib/constants/ikon-cms";
import { cn } from "@/lib/utils";

/** Pilihan ikon program/keunggulan dari daftar IKON_CMS (nama lain tidak ditampilkan di landing). */
export function PilihIkon({ nilai, onUbah, label, error }: { nilai: string; onUbah: (ikon: string) => void; label: string; error?: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold">{label}</legend>
      <RadioGroup aria-label={label} value={nilai} onValueChange={onUbah} className="flex flex-wrap gap-1.5">
        {Object.entries(IKON_CMS).map(([nama, Ikon]) => (
          <RadioGroupPrimitive.Item
            key={nama}
            value={nama}
            aria-label={LABEL_IKON_CMS[nama] ?? nama}
            title={LABEL_IKON_CMS[nama] ?? nama}
            className={cn(
              "flex size-10 items-center justify-center rounded-md border transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-md:size-11",
              nama === nilai ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-primary-strong hover:border-primary",
            )}
          >
            <Ikon aria-hidden="true" className="size-5" />
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroup>
      {error ? <p className="mt-1 text-sm text-destructive">{error}</p> : null}
    </fieldset>
  );
}
