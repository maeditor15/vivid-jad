"use client";
import { useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { boot } from "@/lib/engine";

const viewFor = (path: string) => (path === "/" ? "home" : path.replace(/^\/|\/$/g, ""));

export default function Engine() {
  const path = usePathname();
  const router = useRouter();

  // Start the engine before the new page is painted, so it never shows unstyled first.
  useLayoutEffect(() => boot(viewFor(path)), [path]);

  // Links inside the page markup are plain <a> tags: route them client-side.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("main a[href^='/']") as HTMLAnchorElement | null;
      if (!a || a.target) return;
      e.preventDefault();
      router.push(a.getAttribute("href")!);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router]);

  return null;
}
