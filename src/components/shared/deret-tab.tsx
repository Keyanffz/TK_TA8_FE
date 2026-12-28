"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Pembungkus TabsList yang bisa digulir di layar sempit. Tab yang sedang dibuka digulir ke tengah, supaya tidak tersembunyi. */
export function DeretTab({ aktif, className, children }: { aktif: string; className?: string; children: ReactNode }) {
  const wadah = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const deret = wadah.current;
    const tab = deret?.querySelector('[role="tab"][data-state="active"]');
    if (!deret || !tab) return;
    const kotakDeret = deret.getBoundingClientRect();
    const kotakTab = tab.getBoundingClientRect();
    deret.scrollLeft += kotakTab.left - kotakDeret.left - (kotakDeret.width - kotakTab.width) / 2;
  }, [aktif]);

  return (
    <div ref={wadah} className={cn("-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0", className)}>
      {children}
    </div>
  );
}
