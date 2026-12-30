"use client";

import { useEffect } from "react";
import { clearTransitionTimers, resetOverlayImmediate } from "@/context/animatePageIn";

/**
 * Persistent Signature Obsidian + Amber Reveal split-curtain overlay.
 * Mounted once in RootLayout so it survives route transitions smoothly.
 */
export default function PageTransitionOverlay() {
  useEffect(() => {
    const handlePopState = () => {
      resetOverlayImmediate();
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      clearTransitionTimers();
    };
  }, []);

  return (
    <div
      id="obsidian-transition-root"
      aria-hidden="true"
      className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
      style={{ visibility: "hidden" }}
    >
      {/* Top Obsidian Panel */}
      <div
        id="obsidian-panel-top"
        className="absolute top-0 left-0 right-0 h-1/2 will-change-transform"
        style={{
          transform: "translate3d(0, -102%, 0)",
          background:
            "linear-gradient(180deg, #04060d 0%, #070b17 65%, #0c1122 100%)",
          boxShadow: "inset 0 -1px 0 rgba(233, 180, 93, 0.25)",
        }}
      />

      {/* Bottom Obsidian Panel */}
      <div
        id="obsidian-panel-bottom"
        className="absolute bottom-0 left-0 right-0 h-1/2 will-change-transform"
        style={{
          transform: "translate3d(0, 102%, 0)",
          background:
            "linear-gradient(0deg, #04060d 0%, #070b17 65%, #0c1122 100%)",
          boxShadow: "inset 0 1px 0 rgba(233, 180, 93, 0.25)",
        }}
      />

      {/* Thin Glowing Amber/Gold Center Seam */}
      <div
        id="obsidian-amber-seam"
        className="absolute top-1/2 left-0 right-0 h-[2px] -translate-y-1/2 will-change-transform"
        style={{
          transform: "translateY(-50%) scaleX(0)",
          opacity: 0,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(233,180,93,0.4) 15%, #E9B45D 50%, rgba(233,180,93,0.4) 85%, transparent 100%)",
          boxShadow:
            "0 0 18px rgba(233, 180, 93, 0.85), 0 0 36px rgba(233, 180, 93, 0.45)",
        }}
      />

      {/* Centered AM Monogram */}
      <div
        id="obsidian-monogram"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center will-change-transform"
        style={{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.92)",
        }}
      >
        <div
          className="px-5 py-3 rounded-2xl border bg-[#060814]/90 backdrop-blur-md"
          style={{
            borderColor: "rgba(233, 180, 93, 0.55)",
            boxShadow:
              "0 0 28px rgba(233, 180, 93, 0.3), inset 0 0 16px rgba(233, 180, 93, 0.12)",
          }}
        >
          <span
            className="block text-2xl sm:text-3xl font-black tracking-[0.22em] pl-[0.22em] select-none"
            style={{
              color: "#E9B45D",
              textShadow: "0 0 18px rgba(233, 180, 93, 0.55)",
            }}
          >
            AM
          </span>
        </div>
      </div>
    </div>
  );
}
