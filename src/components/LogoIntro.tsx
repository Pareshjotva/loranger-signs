"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";

const SESSION_KEY = "loranger-intro-seen";

export function LogoIntro() {
  const { isDark } = useTheme();
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      /* ignore */
    }
    setShow(true);
    const done = window.setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 2600);
    return () => window.clearTimeout(done);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{ background: isDark ? "#0c0c0c" : "#f9f6f0" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* soft expanding ring */}
          <motion.div
            className="pointer-events-none absolute h-[min(70vw,420px)] w-[min(70vw,420px)] rounded-full border"
            style={{ borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)" }}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1.35, opacity: [0, 0.7, 0] }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />

          <div className="relative flex flex-col items-center px-6">
            <motion.div
              className="relative h-28 w-28 sm:h-36 sm:w-36"
              initial={{ opacity: 0, scale: 0.72, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={isDark ? "/logo-white.png" : "/logo-transparent.png"}
                alt="Loranger Signs"
                fill
                priority
                className="object-contain"
                sizes="144px"
              />
            </motion.div>

            <motion.p
              className="mt-6 text-[10px] tracking-[0.42em] uppercase opacity-50"
              style={{ color: isDark ? "#f4f4f4" : "#111" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.55, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              Interior design
            </motion.p>

            <motion.div
              className="mt-8 h-px w-16 origin-center"
              style={{ background: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
            />
          </div>

          {/* curtain wipe exit feel */}
          <motion.div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background: `linear-gradient(to top, ${isDark ? "#0c0c0c" : "#f9f6f0"}, transparent)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1] }}
            transition={{ duration: 2.4, times: [0, 0.7, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
