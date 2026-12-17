"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";

type Props = {
  className?: string;
};

export function BrandLogo({ className = "" }: Props) {
  const { isDark } = useTheme();

  return (
    <Link
      href="/"
      className={`relative block shrink-0 ${className}`}
      aria-label="Loranger Signs home"
    >
      <span className="relative block h-16 w-[86px] sm:h-[4.75rem] sm:w-[102px]">
        <Image
          src={isDark ? "/logo-white.png" : "/logo-transparent.png"}
          alt="Loranger Signs"
          fill
          priority
          className="object-contain object-left drop-shadow-sm"
          sizes="102px"
        />
      </span>
    </Link>
  );
}
