"use client";

import { HeaderClassic } from "@/components/HeaderClassic";
import { ContactBlock } from "@/components/ContactBlock";
import { Footer } from "@/components/Footer";
import { LogoIntro } from "@/components/LogoIntro";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <div className="site-shell flex min-h-full flex-col bg-[color:var(--bg)] text-[color:var(--fg)]">
      <LogoIntro />
      <HeaderClassic />
      <main className="theme-page flex-1">{children}</main>
      <ContactBlock />
      <Footer />
    </div>
  );
}
