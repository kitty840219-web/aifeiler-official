"use client";

import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} data-page-transition className={pathname.replace(/\/+$/, "") === "/story" ? undefined : "animate-page-in"}>
      {children}
    </div>
  );
}
