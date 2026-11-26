"use client";

import { useEffect, useRef, useState } from "react";
import { AURORA_CONFIG, PORTRAIT_CONFIG } from "@/lib/constants";
import type { DigitalAurora } from "./DigitalAurora";

export function HeroEffects() {
  const effectsRef = useRef<HTMLDivElement>(null);
  const [Aurora, setAurora] = useState<typeof DigitalAurora | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const effects = effectsRef.current;
    const hero = effects?.closest("section");
    if (!effects || !hero) return;
    containerRef.current = hero;

    const desktopMotion = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );
    let disposed = false;
    let frame = 0;
    let requestedAurora = false;
    let pointerX = 0;
    let pointerY = 0;

    function updateEffects() {
      frame = 0;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const x = pointerX - bounds.left;
      const y = pointerY - bounds.top;
      const normX = (x / bounds.width) * 2 - 1;
      const normY = (y / bounds.height) * 2 - 1;

      hero.style.setProperty("--hero-background-x", -normX * AURORA_CONFIG.PARALLAX.BACKGROUND + "px");
      hero.style.setProperty("--hero-background-y", -normY * AURORA_CONFIG.PARALLAX.BACKGROUND + "px");
      hero.style.setProperty("--hero-cursor-x", x + "px");
      hero.style.setProperty("--hero-cursor-y", y + "px");
      hero.style.setProperty("--hero-portrait-x", normX * PORTRAIT_CONFIG.SHIFT_MAX_X + "px");
      hero.style.setProperty("--hero-portrait-y", normY * PORTRAIT_CONFIG.SHIFT_MAX_Y + "px");
      hero.style.setProperty("--hero-portrait-tilt-x", -normY * PORTRAIT_CONFIG.TILT_MAX_X + "deg");
      hero.style.setProperty("--hero-portrait-tilt-y", normX * PORTRAIT_CONFIG.TILT_MAX_Y + "deg");
      hero.dataset.pointerActive = "";
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !desktopMotion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(updateEffects);

      if (requestedAurora) return;
      requestedAurora = true;
      const gl = document.createElement("canvas").getContext("webgl2");
      if (!gl) return;
      gl.getExtension("WEBGL_lose_context")?.loseContext();

      // Load the decorative canvas only when a desktop visitor uses the hero.
      void import("./DigitalAurora")
        .then(({ DigitalAurora }) => {
          if (!disposed && desktopMotion.matches) setAurora(() => DigitalAurora);
          else requestedAurora = false;
        })
        .catch(() => {
          // The static background and pointer effects remain available.
        });
    }

    function resetPointer() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (hero) delete hero.dataset.pointerActive;
    }

    function handlePreferenceChange() {
      if (desktopMotion.matches) return;
      resetPointer();
      setAurora(null);
      requestedAurora = false;
    }

    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", resetPointer);
    desktopMotion.addEventListener("change", handlePreferenceChange);
    return () => {
      disposed = true;
      resetPointer();
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", resetPointer);
      desktopMotion.removeEventListener("change", handlePreferenceChange);
    };
  }, []);

  return (
    <div ref={effectsRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {Aurora && <Aurora containerRef={containerRef} />}
      <div className="hero-cursor-glow absolute left-0 top-0 size-[500px] rounded-full" />
    </div>
  );
}
