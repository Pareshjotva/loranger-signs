"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/components/theme/ThemeProvider";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
};

const sizes = {
  sm: { box: "h-12 w-[68px]", sizes: "68px" },
  md: { box: "h-16 w-[86px] sm:h-[4.75rem] sm:w-[102px]", sizes: "102px" },
  lg: { box: "h-20 w-[110px]", sizes: "110px" },
};

export function BrandLogo({ className = "", size = "md", priority = false }: Props) {
  const { isDark } = useTheme();
  const dim = sizes[size];

  return (
    <Link
      href="/"
      className={`relative block shrink-0 ${className}`}
      aria-label="Loranger Signs home"
    >
      <span className={`relative block ${dim.box}`}>
        <Image
          src={isDark ? "/logo-white.png" : "/logo-transparent.png"}
          alt="Loranger Signs"
          fill
          priority={priority}
          className="object-contain object-left"
          sizes={dim.sizes}
        />
      </span>
    </Link>
  );
}
