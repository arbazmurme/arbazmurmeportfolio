"use client";

import { useEffect } from "react";
import { animatePageIn } from "@/context/animatePageIn";

export default function Template({ children }) {
  useEffect(() => {
    animatePageIn();
  }, []);

  return (
    <div id="page-transition-shell" className="will-change-[opacity,transform,filter]">
      {children}
    </div>
  );
}
