"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { contact, site, variants } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-12 text-[color:var(--fg)] sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-[auto_1fr_auto] sm:items-start">
        <div>
          <BrandLogo size="sm" />
          <p className="mt-4 max-w-[14rem] text-sm leading-relaxed opacity-50">{site.tagline}</p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[10px] tracking-[0.16em] uppercase opacity-55 sm:justify-center sm:pt-3">
          {variants.map((v) => (
            <Link key={v.id} href={v.href} className="hover:opacity-100">
              {v.homeLabel}
            </Link>
          ))}
        </div>

        <div className="text-sm opacity-55 sm:text-right sm:pt-2">
          <a href={`mailto:${contact.email}`} className="block hover:opacity-100">
            {contact.email}
          </a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="mt-1 block hover:opacity-100">
            {contact.phone}
          </a>
          <p className="mt-4 text-[11px] tracking-[0.12em] uppercase opacity-70">
            © 2026 {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
