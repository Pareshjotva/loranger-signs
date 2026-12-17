"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useTheme } from "@/components/theme/ThemeProvider";
import { navLinks, variants } from "@/data/site";

export function HeaderClassic() {
  const pathname = usePathname();
  const { isDark } = useTheme();
  const [openHome, setOpenHome] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenHome(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setOpenHome(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--header-bg)] text-[color:var(--fg)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <BrandLogo priority />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          <div className="relative" ref={dropRef}>
            <button
              type="button"
              aria-expanded={openHome}
              onClick={() => setOpenHome((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium tracking-[0.18em] uppercase opacity-80 hover:opacity-100"
            >
              Home
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden>
                <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            </button>
            <AnimatePresence>
              {openHome && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="absolute left-0 top-full z-50 mt-2 w-[300px] border border-[color:var(--border)] bg-[color:var(--panel)] shadow-lg"
                >
                  <p className="border-b border-[color:var(--border)] px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase opacity-40">
                    Demo homes
                  </p>
                  {variants.map((v) => (
                    <Link
                      key={v.id}
                      href={v.href}
                      className={`block px-4 py-3 hover:bg-[color:var(--muted)] ${
                        pathname === v.href ? "bg-[color:var(--muted)]" : ""
                      }`}
                    >
                      <span className="block text-[11px] tracking-[0.16em] uppercase">
                        {v.homeLabel} · {v.label}
                      </span>
                      <span className="mt-1 block text-[11px] opacity-45">{v.description}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-[11px] font-medium tracking-[0.18em] uppercase opacity-55 hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center border border-[color:var(--border)] lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <div className="flex w-4 flex-col gap-1">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[color:var(--border)] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              <p className="text-[10px] tracking-[0.2em] uppercase opacity-40">Home demos</p>
              {variants.map((v) => (
                <Link key={v.id} href={v.href} className="block py-2 text-[12px] tracking-[0.14em] uppercase">
                  {v.homeLabel} — {v.label}
                </Link>
              ))}
              <div className="my-3 border-t border-[color:var(--border)]" />
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-[12px] tracking-[0.14em] uppercase opacity-70"
                >
                  {link.label}
                </a>
              ))}
              <p className="pt-2 text-[10px] tracking-[0.16em] uppercase opacity-40">
                Theme · {isDark ? "Dark" : "Light"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
