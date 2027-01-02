"use client";

import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const section = pathname.replace(/\/+$/, "") || "/";
  // Independent game experiences and static work demos keep their own palettes.
  const ordinaryNightSurface = !["/forest-adventure", "/forest-game", "/games", "/new-year-2027", "/demo", "/travel-planner"].some(base => section === base || section.startsWith(base + "/"));

  return (
    <div key={pathname} data-page-transition data-ordinary-night-surface={ordinaryNightSurface ? "" : undefined} className={pathname.replace(/\/+$/, "") === "/story" ? undefined : "animate-page-in"}>
      {children}
    </div>
  );
}
