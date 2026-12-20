"use client";

import { useEffect, useRef, useState } from "react";

interface NxsBuddyOrbProps {
  size?: number;
}

/**
 * Interactive blue circular AI buddy orb whose dark pill eyes smoothly track the mouse cursor
 * with 3D spherical rotation + natural periodic blinking.
 */
export function NxsBuddyOrb({ size = 42 }: NxsBuddyOrbProps) {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const [look, setLook] = useState({ x: 3.5, y: -1.5, tilt: -14 });
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = orbRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(Math.hypot(dx, dy) / 140, 1);

      const maxOffset = size * 0.16;
      const ox = Math.cos(angle) * maxOffset * dist;
      const oy = Math.sin(angle) * maxOffset * dist;
      const tilt = (ox / Math.max(maxOffset, 1)) * -14;

      setLook({ x: ox, y: oy, tilt });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [size]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 140);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const eyeW = Math.max(3.5, size * 0.125);
  const eyeH = Math.max(7, size * 0.24);
  const gap = Math.max(4, size * 0.13);

  return (
    <div
      ref={orbRef}
      style={{
        width: size,
        height: size,
        boxShadow: "0 0 22px -4px rgba(59, 130, 246, 0.7)",
      }}
      className="relative rounded-full bg-gradient-to-br from-[#4f8dff] via-[#3b82f6] to-[#2563eb] flex items-center justify-center shrink-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div
        style={{
          transform: `translate3d(${look.x.toFixed(2)}px, ${look.y.toFixed(2)}px, 0) rotate(${look.tilt.toFixed(1)}deg)`,
          gap,
          transition: "transform 75ms ease-out",
        }}
        className="flex items-center justify-center"
      >
        <span
          style={{
            width: eyeW,
            height: blink ? 2 : eyeH,
            transition: "height 90ms ease",
          }}
          className="rounded-full bg-[#111318]"
        />
        <span
          style={{
            width: eyeW,
            height: blink ? 2 : eyeH,
            transition: "height 90ms ease",
          }}
          className="rounded-full bg-[#111318]"
        />
      </div>
    </div>
  );
}
