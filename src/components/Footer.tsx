import { site, variants } from "@/data/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--bg)] px-4 py-8 text-[color:var(--fg)] sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm tracking-[0.12em] uppercase opacity-50">© 2026 {site.name}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] tracking-[0.16em] uppercase opacity-50">
          {variants.map((v) => (
            <Link key={v.id} href={v.href} className="hover:opacity-100">
              {v.homeLabel}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
