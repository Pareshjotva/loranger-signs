import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { BootSplash } from "@/components/BootSplash";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { BootScript } from "@/components/theme/BootScript";
import { ThemeScript } from "@/components/theme/ThemeScript";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} · Interior Design`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <ThemeScript />
        <BootScript />
      </head>
      <body className="flex min-h-full flex-col bg-[color:var(--bg)] font-[family-name:var(--font-body)] text-[color:var(--fg)]">
        <BootSplash />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
