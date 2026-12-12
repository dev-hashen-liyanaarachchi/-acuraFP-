"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const NAV_START_EVENT = "acurafp:navstart";

export function triggerNavStart() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(NAV_START_EVENT));
  }
}

/**
 * Slim architectural gold progress indicator at the top of the viewport
 * during React client-side route transitions (especially helpful on mobile 4G).
 */
export function TopProgressBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;

    const handleStart = () => {
      setVisible(true);
      setProgress(22);
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        setProgress((prev) => (prev < 86 ? prev + (90 - prev) * 0.14 : prev));
      }, 180);
    };

    window.addEventListener(NAV_START_EVENT, handleStart);
    return () => {
      window.removeEventListener(NAV_START_EVENT, handleStart);
      if (timer) clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    setProgress(100);
    const doneTimer = setTimeout(() => {
      setVisible(false);
      setProgress(0);
    }, 240);
    return () => clearTimeout(doneTimer);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[120] h-[3px] pointer-events-none bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#c5a052] via-[#e7ca84] to-[#c5a052] transition-all duration-200 ease-out shadow-[0_0_10px_rgba(197,160,82,0.7)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
