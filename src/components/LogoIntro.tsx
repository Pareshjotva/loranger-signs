"use client";

import { useEffect } from "react";

const SESSION_KEY = "loranger-intro-seen";
const MIN_MS = 2000;
const MAX_MS = 5000;

/**
 * Logo splash first (server + boot script), site stays hidden.
 * Reveals after at least 2s, or when window load finishes (whichever later),
 * capped at 5s so slow networks don't stick forever.
 */
export function LogoIntro() {
  useEffect(() => {
    const root = document.documentElement;
    const splash = document.getElementById("boot-splash");
    let finished = false;
    let loadFired = document.readyState === "complete";
    const started = Date.now();

    const finish = () => {
      if (finished) return;
      finished = true;
      root.classList.remove("intro-pending");
      root.classList.add("intro-done");
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* ignore */
      }
      if (splash) {
        splash.classList.add("boot-splash--exit");
        window.setTimeout(() => splash.remove(), 450);
      }
    };

    const tryFinish = () => {
      const elapsed = Date.now() - started;
      if (!loadFired && elapsed < MAX_MS) return;
      const wait = Math.max(0, MIN_MS - elapsed);
      window.setTimeout(finish, wait);
    };

    if (root.classList.contains("intro-done")) {
      splash?.remove();
      return;
    }

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        root.classList.remove("intro-pending");
        root.classList.add("intro-done");
        splash?.remove();
        return;
      }
    } catch {
      /* ignore */
    }

    root.classList.add("intro-pending");

    const onLoad = () => {
      loadFired = true;
      tryFinish();
    };

    if (loadFired) {
      tryFinish();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    const maxTimer = window.setTimeout(() => {
      loadFired = true;
      tryFinish();
    }, MAX_MS);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(maxTimer);
    };
  }, []);

  return null;
}
