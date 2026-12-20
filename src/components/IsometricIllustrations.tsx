"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const WIRE = "var(--cad-wire)";
const WIRE_SOFT = "var(--cad-wire-soft)";
const BODY_DARK = "var(--cad-body-dark)";
const BODY_MID = "var(--cad-body-mid)";
const BLUE_DEEP = "var(--cad-blue-deep)";
const BLUE_MID = "var(--cad-blue-mid)";
const BLUE_STROKE = "var(--cad-blue-stroke)";
const BLUE_BRIGHT = "var(--cad-blue-bright)";

/**
 * 1. Isometric CAD Control Terminal (Layered Monitor — Autonomous Screen & Emblem Power Cycle)
 * Matches Reference Image 2: Pure wireframe CAD chassis + electric-blue illuminated CRT screen layer.
 */
export function IsoControlTerminal() {
  const [lit, setLit] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setLit((v) => !v), 3200);
    return () => clearInterval(id);
  }, []);

  const isOn = lit || hovered;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setLit((v) => !v)}
      className="relative w-full max-w-[320px] flex items-center justify-center cursor-pointer select-none"
    >
      <svg
        viewBox="0 0 360 310"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-label="محطة التحكم الموحّدة CAD"
      >
        <defs>
          <filter id="cad-blue-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* LAYER 1: Pedestal Base */}
        <g stroke={WIRE} strokeWidth="1" strokeLinejoin="round">
          <path
            d="M 102 222 L 102 238 L 204 282 L 296 244 L 296 226 L 204 264 Z"
            fill={BODY_DARK}
          />
          <path d="M 204 264 L 204 282" />
        </g>

        {/* LAYER 2: Main Isometric Rear & Side Chassis */}
        <g stroke={WIRE} strokeWidth="1" strokeLinejoin="round">
          {/* Right Deep Side Panel */}
          <path
            d="M 206 98 L 266 72 L 294 86 L 306 112 L 306 238 L 206 280 Z"
            fill={BODY_DARK}
          />
          {/* Top Roof Panel with Recessed Handle */}
          <path
            d="M 92 52 L 178 18 L 222 36 L 200 46 L 234 62 L 260 52 L 294 86 L 206 98 Z"
            fill={BODY_MID}
          />
          {/* Top Handle Cavity */}
          <path
            d="M 178 36 L 214 52 L 200 58 L 164 42 Z"
            fill={BODY_DARK}
            stroke={WIRE_SOFT}
          />
          {/* Front Face Chassis */}
          <path
            d="M 92 52 L 206 98 L 206 254 L 84 202 L 84 62 Q 84 54 92 52 Z"
            fill={BODY_MID}
          />
          {/* Inner Front Bezel Lip */}
          <path
            d="M 98 64 L 196 104 L 196 208 L 94 166 L 94 70 Q 94 64 98 64 Z"
            fill={BODY_DARK}
            stroke={WIRE_SOFT}
          />
        </g>

        {/* LAYER 3: Side Cooling Vents & Front Floppy/Drive Slot */}
        <g stroke={WIRE_SOFT} strokeWidth="1" strokeLinecap="round">
          {/* Side Cooling Vents */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <line x1="224" y1={246 - row * 5} x2="244" y2={238 - row * 5} />
              <line x1="252" y1={234 - row * 5} x2="272" y2={226 - row * 5} />
              <line x1="280" y1={222 - row * 5} x2="296" y2={215 - row * 5} />
            </g>
          ))}
          {/* Front Drive Slot */}
          <path d="M 122 198 L 182 223 L 182 228 L 122 203 Z" fill={BODY_DARK} stroke={WIRE} />
          <path d="M 164 210 L 182 217 L 182 232 L 164 225 Z" fill={BODY_DARK} stroke={WIRE} />
        </g>

        {/* LAYER 4: Animated Illuminated Curved CRT Screen */}
        <motion.g
          animate={{ opacity: isOn ? 1 : 0.22 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <path
            d="M 106 78 C 134 88, 166 101, 188 112 C 190 138, 189 166, 184 192 C 158 182, 128 169, 105 156 C 102 132, 103 102, 106 78 Z"
            fill={isOn ? BLUE_DEEP : BODY_DARK}
            stroke={isOn ? BLUE_STROKE : WIRE}
            strokeWidth="1.25"
          />
          {/* Subtle Screen Inner Scanline Highlight */}
          <path
            d="M 110 86 C 136 95, 162 106, 182 115"
            stroke={BLUE_BRIGHT}
            strokeOpacity={isOn ? 0.45 : 0}
            strokeWidth="1"
            strokeLinecap="round"
          />
        </motion.g>

        {/* LAYER 5: Animated N NEXORIS Center Emblem inside Screen */}
        <motion.g
          animate={{
            opacity: isOn ? 1 : 0.15,
            scale: isOn ? 1 : 0.92,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "145px 136px" }}
          filter={isOn ? "url(#cad-blue-glow)" : undefined}
        >
          {/* Crisp Geometric N Mark tilted to match screen plane */}
          <path
            d="M 134 146 L 134 123 L 140 125.5 L 150 144 L 150 129.5 L 156 132 L 156 155 L 150 152.5 L 140 134 L 140 148.5 Z"
            fill={BLUE_BRIGHT}
          />
          {/* Pixel Spark Accent */}
          <rect x="157" y="125" width="3.5" height="3.5" rx="0.8" fill={BLUE_BRIGHT} />
          <rect x="162" y="122" width="2.5" height="2.5" rx="0.6" fill={BLUE_BRIGHT} opacity="0.7" />
        </motion.g>

        {/* LAYER 6: Power Status Indicator LED */}
        <motion.circle
          cx="96"
          cy="194"
          r="3.2"
          animate={{
            fill: isOn ? BLUE_BRIGHT : "rgba(255,255,255,0.18)",
            opacity: isOn ? [0.7, 1, 0.7] : 0.35,
          }}
          transition={{ duration: 1.8, repeat: Infinity }}
          filter={isOn ? "url(#cad-blue-glow)" : undefined}
        />
      </svg>
    </div>
  );
}

/**
 * 2. Isometric 3D Radio & Checkbox Controls (Layered CAD — Autonomous Toggle Illumination)
 * Matches Reference Image 4: Extruded 3D circular radio + rounded-square checkmark in electric blue.
 */
export function IsoTactileUI() {
  const [phase, setPhase] = useState(0); // alternates which controls are lit in electric blue

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 3), 2400);
    return () => clearInterval(id);
  }, []);

  const radioOn = phase === 0 || phase === 1;
  const checkOn = phase === 0 || phase === 2;

  return (
    <div
      onClick={() => setPhase((p) => (p + 1) % 3)}
      className="relative w-full max-w-[270px] flex items-center justify-center cursor-pointer select-none"
    >
      <svg
        viewBox="0 0 320 260"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-label="أزرار وصلاحيات ثلاثية الأبعاد CAD"
      >
        <defs>
          <filter id="iso-ui-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* LAYER 1: Top-Center Unchecked 3D Square Frame */}
        <g stroke={WIRE} strokeWidth="1" strokeLinejoin="round">
          <path
            d="M 164 26 L 216 56 Q 228 63 216 70 L 178 92 Q 166 99 154 92 L 102 62 Q 90 55 102 48 L 140 26 Q 152 19 164 26 Z"
            fill={BODY_DARK}
          />
          <path
            d="M 96 58 L 96 76 Q 96 81 102 84 L 154 114 Q 166 121 178 114 L 216 92 Q 222 88 222 82 L 222 64"
            fill={BODY_DARK}
          />
          {/* Inner recessed cavity */}
          <path
            d="M 161 36 L 202 60 Q 208 63 202 67 L 172 84 Q 166 88 160 84 L 119 60 Q 113 57 119 53 L 149 36 Q 155 32 161 36 Z"
            fill={BODY_MID}
            stroke={WIRE_SOFT}
          />
        </g>

        {/* LAYER 2: Left Inactive 3D Radio Ring */}
        <g stroke={WIRE} strokeWidth="1">
          <path
            d="M 32 132 L 32 148 A 50 28 0 0 0 132 148 L 132 132"
            fill={BODY_DARK}
          />
          <ellipse cx="82" cy="132" rx="50" ry="28" fill={BODY_MID} />
          <ellipse cx="82" cy="132" rx="34" ry="18.5" fill={BODY_DARK} stroke={WIRE_SOFT} />
        </g>

        {/* LAYER 3: Right Active 3D Checkbox + Extruded Checkmark (Illuminates Electric Blue) */}
        <motion.g
          animate={{ y: checkOn ? -3 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          {/* Side Wall */}
          <path
            d="M 182 118 L 182 138 Q 182 144 188 148 L 240 178 Q 252 185 264 178 L 298 158 Q 304 154 304 148 L 304 128"
            fill={checkOn ? BLUE_DEEP : BODY_DARK}
            stroke={checkOn ? BLUE_STROKE : WIRE}
            strokeWidth="1.1"
          />
          {/* Top Face */}
          <path
            d="M 248 86 L 298 115 Q 310 122 298 129 L 264 149 Q 252 156 240 149 L 188 119 Q 176 112 188 105 L 222 85 Q 234 78 248 86 Z"
            fill={checkOn ? BLUE_MID : BODY_MID}
            stroke={checkOn ? BLUE_STROKE : WIRE}
            strokeWidth="1.1"
          />
          {/* Extruded 3D Checkmark Cap */}
          <motion.g
            animate={{ opacity: checkOn ? 1 : 0.25 }}
            transition={{ duration: 0.4 }}
            filter={checkOn ? "url(#iso-ui-glow)" : undefined}
          >
            <path
              d="M 218 117 L 236 128 L 270 107 L 279 113 L 237 139 L 210 123 Z"
              fill={checkOn ? BLUE_BRIGHT : "rgba(255,255,255,0.22)"}
            />
          </motion.g>
        </motion.g>

        {/* LAYER 4: Bottom-Left Active 3D Radio Button + Cylindrical Core Cap */}
        <motion.g
          animate={{ y: radioOn ? -3 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
        >
          {/* Outer Base Wall */}
          <path
            d="M 94 188 L 94 206 A 50 28 0 0 0 194 206 L 194 188"
            fill={radioOn ? BLUE_DEEP : BODY_DARK}
            stroke={radioOn ? BLUE_STROKE : WIRE}
            strokeWidth="1.1"
          />
          {/* Outer Top Rim */}
          <ellipse
            cx="144"
            cy="188"
            rx="50"
            ry="28"
            fill={radioOn ? BLUE_MID : BODY_MID}
            stroke={radioOn ? BLUE_STROKE : WIRE}
            strokeWidth="1.1"
          />
          {/* Extruded Glowing Center Cylinder */}
          <motion.g
            animate={{ y: radioOn ? -3 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            filter={radioOn ? "url(#iso-ui-glow)" : undefined}
          >
            <path
              d="M 118 182 L 118 193 A 26 14.5 0 0 0 170 193 L 170 182"
              fill={radioOn ? "#2563eb" : BODY_DARK}
              stroke={radioOn ? BLUE_BRIGHT : WIRE_SOFT}
              strokeWidth="1"
            />
            <ellipse
              cx="144"
              cy="182"
              rx="26"
              ry="14.5"
              fill={radioOn ? BLUE_BRIGHT : BODY_MID}
              stroke={radioOn ? "#93c5fd" : WIRE}
              strokeWidth="1"
            />
          </motion.g>
        </motion.g>
      </svg>
    </div>
  );
}

/**
 * Exact 30-degree Isometric Projection Helper for Flawless CAD Geometry
 */
function isoPoint(u: number, v: number, z: number, cx: number, cy: number): [number, number] {
  const x = cx + (u - v) * 0.8660254;
  const y = cy + (u + v) * 0.5 - z;
  return [Number(x.toFixed(2)), Number(y.toFixed(2))];
}

/**
 * Generates an exact mathematically smooth isometric stadium (pill) closed path
 */
function buildIsoStadiumPath(
  length: number,
  radius: number,
  z: number,
  cx: number,
  cy: number,
  steps = 28
): string {
  const pts: [number, number][] = [];
  // Right semicircle (u = length, angle from -90° to +90°)
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / steps;
    pts.push(isoPoint(length + Math.cos(a) * radius, Math.sin(a) * radius, z, cx, cy));
  }
  // Left semicircle (u = 0, angle from +90° to +270°)
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI / 2 + (Math.PI * i) / steps;
    pts.push(isoPoint(Math.cos(a) * radius, Math.sin(a) * radius, z, cx, cy));
  }
  return (
    pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ") + " Z"
  );
}

/**
 * Generates an exact isometric circle (ellipse) closed path
 */
function buildIsoCirclePath(
  uCenter: number,
  vCenter: number,
  radius: number,
  z: number,
  cx: number,
  cy: number,
  steps = 40
): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < steps; i++) {
    const a = (Math.PI * 2 * i) / steps;
    pts.push(isoPoint(uCenter + Math.cos(a) * radius, vCenter + Math.sin(a) * radius, z, cx, cy));
  }
  return (
    pts.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ") + " Z"
  );
}

/**
 * Generates the exact extruded front-facing wall for an isometric stadium
 */
function buildIsoStadiumWall(
  length: number,
  radius: number,
  zTop: number,
  zBottom: number,
  cx: number,
  cy: number,
  steps = 24
): string {
  // Visible front silhouette runs from right-side tangent (a = 30°?) -> bottom-front -> left-side tangent
  const topPts: [number, number][] = [];
  const botPts: [number, number][] = [];

  // Right arc front half (a: -30° to +90°)
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 6 + ((Math.PI * 2) / 3) * (i / steps);
    topPts.push(isoPoint(length + Math.cos(a) * radius, Math.sin(a) * radius, zTop, cx, cy));
    botPts.push(isoPoint(length + Math.cos(a) * radius, Math.sin(a) * radius, zBottom, cx, cy));
  }
  // Left arc front half (a: +90° to +150°)
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI / 2 + (Math.PI / 3) * (i / steps);
    topPts.push(isoPoint(Math.cos(a) * radius, Math.sin(a) * radius, zTop, cx, cy));
    botPts.push(isoPoint(Math.cos(a) * radius, Math.sin(a) * radius, zBottom, cx, cy));
  }

  const forward = topPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const backward = [...botPts]
    .reverse()
    .map((p) => `L ${p[0]} ${p[1]}`)
    .join(" ");
  return `${forward} ${backward} Z`;
}

/**
 * Generates the exact extruded front-facing cylinder skirt for an isometric knob
 */
function buildIsoCylinderWall(
  radius: number,
  zTop: number,
  zBottom: number,
  cx: number,
  cy: number,
  steps = 28
): string {
  const topPts: [number, number][] = [];
  const botPts: [number, number][] = [];
  // Front silhouette of an isometric circle spans a = -30° to +150°
  for (let i = 0; i <= steps; i++) {
    const a = -Math.PI / 6 + (Math.PI * i) / steps;
    topPts.push(isoPoint(Math.cos(a) * radius, Math.sin(a) * radius, zTop, cx, cy));
    botPts.push(isoPoint(Math.cos(a) * radius, Math.sin(a) * radius, zBottom, cx, cy));
  }
  const forward = topPts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const backward = [...botPts]
    .reverse()
    .map((p) => `L ${p[0]} ${p[1]}`)
    .join(" ");
  return `${forward} ${backward} Z`;
}

/**
 * 3. Isometric Dual 3D Toggle Switches (Mathematically Exact CAD Geometry + Smooth Sliding Cylinders)
 * Matches Reference Image 3: Two precision-extruded isometric pill tracks with concentric sliding knobs.
 */
export function IsoAutomationToggles() {
  const [toggles, setToggles] = useState<[boolean, boolean]>([false, true]);

  useEffect(() => {
    const states: [boolean, boolean][] = [
      [false, true],
      [true, true],
      [true, false],
      [false, true],
    ];
    let idx = 0;
    const id = setInterval(() => {
      idx = (idx + 1) % states.length;
      setToggles(states[idx]);
    }, 2300);
    return () => clearInterval(id);
  }, []);

  const handleToggle = (i: 0 | 1) => {
    setToggles((prev) => (i === 0 ? [!prev[0], prev[1]] : [prev[0], !prev[1]]));
  };

  // Exact shared dimensions for both isometric toggle tracks
  const LENGTH = 62;
  const R_OUT = 42;
  const R_IN = 36;
  const R_KNOB = 30;
  const H_TRACK = 12;
  const H_KNOB = 14;

  // Exact isometric slide displacement for u = 0 -> u = LENGTH
  const SLIDE_X = LENGTH * 0.8660254;
  const SLIDE_Y = LENGTH * 0.5;

  const tracks: { idx: 0 | 1; cx: number; cy: number }[] = [
    { idx: 1, cx: 184, cy: 86 },
    { idx: 0, cx: 102, cy: 136 },
  ];

  return (
    <div className="relative w-full max-w-[280px] flex items-center justify-center select-none">
      <svg
        viewBox="0 0 340 250"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-label="مفاتيح تبديل ثلاثية الأبعاد CAD"
      >
        <defs>
          <filter id="iso-toggle-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {tracks.map(({ idx, cx, cy }) => {
          const isOn = toggles[idx];
          const outerWall = buildIsoStadiumWall(LENGTH, R_OUT, H_TRACK, 0, cx, cy);
          const outerTop = buildIsoStadiumPath(LENGTH, R_OUT, H_TRACK, cx, cy);
          const innerTop = buildIsoStadiumPath(LENGTH, R_IN, H_TRACK, cx, cy);
          const innerFloor = buildIsoStadiumPath(LENGTH, R_IN, 2, cx, cy);
          const knobWall = buildIsoCylinderWall(R_KNOB, H_KNOB + 2, 2, cx, cy);
          const knobTop = buildIsoCirclePath(0, 0, R_KNOB, H_KNOB + 2, cx, cy);

          // Crisp vertical architectural seam lines on outer wall (just like CAD reference)
          const seam1Top = isoPoint(LENGTH, R_OUT, H_TRACK, cx, cy);
          const seam1Bot = isoPoint(LENGTH, R_OUT, 0, cx, cy);
          const seam2Top = isoPoint(0, R_OUT, H_TRACK, cx, cy);
          const seam2Bot = isoPoint(0, R_OUT, 0, cx, cy);

          return (
            <g key={idx} onClick={() => handleToggle(idx)} className="cursor-pointer">
              {/* Track Extruded Outer Wall */}
              <path
                d={outerWall}
                fill={isOn ? BLUE_DEEP : BODY_DARK}
                stroke={isOn ? BLUE_STROKE : WIRE}
                strokeWidth="1"
                strokeLinejoin="round"
                className="transition-colors duration-300"
              />
              {/* Vertical CAD Seam Lines */}
              <line
                x1={seam1Top[0]}
                y1={seam1Top[1]}
                x2={seam1Bot[0]}
                y2={seam1Bot[1]}
                stroke={isOn ? "rgba(96,165,250,0.45)" : WIRE_SOFT}
                strokeWidth="0.9"
              />
              <line
                x1={seam2Top[0]}
                y1={seam2Top[1]}
                x2={seam2Bot[0]}
                y2={seam2Bot[1]}
                stroke={isOn ? "rgba(96,165,250,0.45)" : WIRE_SOFT}
                strokeWidth="0.9"
              />

              {/* Track Top Bezel Rim */}
              <path
                d={outerTop}
                fill={isOn ? BLUE_MID : BODY_MID}
                stroke={isOn ? BLUE_STROKE : WIRE}
                strokeWidth="1"
                className="transition-colors duration-300"
              />

              {/* Recessed Inner Well Floor & Rim */}
              <path
                d={innerTop}
                fill={BODY_DARK}
                stroke={isOn ? BLUE_STROKE : WIRE}
                strokeWidth="0.95"
              />
              <path
                d={innerFloor}
                fill={BODY_MID}
                stroke={isOn ? "rgba(59,130,246,0.35)" : WIRE_SOFT}
                strokeWidth="0.85"
              />

              {/* Sliding 3D Cylindrical Knob (Exact Concentric Isometric Motion) */}
              <motion.g
                animate={{
                  x: isOn ? SLIDE_X : 0,
                  y: isOn ? SLIDE_Y : 0,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                filter={isOn ? "url(#iso-toggle-glow)" : undefined}
              >
                <path
                  d={knobWall}
                  fill={isOn ? "#1d4ed8" : BODY_MID}
                  stroke={isOn ? BLUE_BRIGHT : WIRE}
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                <path
                  d={knobTop}
                  fill={isOn ? BLUE_BRIGHT : BODY_DARK}
                  stroke={isOn ? "#93c5fd" : WIRE}
                  strokeWidth="1"
                />
              </motion.g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * 4. Exploded Isometric API & Cloud Architecture Layers (Autonomous Vertical Breathing + Callout Pins)
 * Matches Reference Image 3: Stacked transparent CAD layers, deep cobalt API glass, bright electric-blue active bar,
 * and crisp vertical leader lines naming each layer.
 */
export function IsoOsStack() {
  const [hovered, setHovered] = useState(false);

  // Helper isometric rectangle path (center-aligned tilted plane: top-left -> top-right -> bottom-right -> bottom-left)
  // Using exact 30-degree isometric axes: right-down (+176, +102), left-down (-104, +60)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full max-w-[460px] flex items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        className="w-full h-auto overflow-visible"
        aria-label="طبقات التكامل الفوري API والأنظمة السحابية"
      >
        <defs>
          <filter id="layer-bar-glow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* LAYER 1 (BOTTOM): Dashed Cloud Infrastructure Base Plate */}
        <motion.g
          animate={{ y: hovered ? 12 : [0, 5, 0] }}
          transition={
            hovered
              ? { type: "spring", stiffness: 200, damping: 24 }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          {/* Extruded Dashed Base Side Wall */}
          <path
            d="M 76 184 L 76 202 L 280 318 L 408 244 L 408 226"
            fill={BODY_MID}
            fillOpacity="0.55"
            stroke={WIRE}
            strokeWidth="1"
            strokeDasharray="3 3"
            strokeLinejoin="round"
          />
          {/* Dashed Top Perimeter */}
          <path
            d="M 204 110 L 408 226 L 280 300 L 76 184 Z"
            fill={BODY_DARK}
            fillOpacity="0.45"
            stroke={WIRE}
            strokeWidth="1"
            strokeDasharray="3 3"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* LAYER 2 (MIDDLE): Deep Cobalt Translucent API Gateway Plate + Internal Data Rows */}
        <motion.g
          animate={{ y: hovered ? 0 : [0, -6, 0] }}
          transition={
            hovered
              ? { type: "spring", stiffness: 200, damping: 24 }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.15 }
          }
        >
          {/* Main Translucent Deep-Blue Glass Sheet */}
          <path
            d="M 204 72 L 408 188 L 280 262 L 76 146 Z"
            fill="var(--cad-glass)"
            stroke={BLUE_STROKE}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />

          {/* Internal Isometric API Endpoint Skeleton Rows */}
          {[0, 1, 2, 3].map((row) => {
            const rx = -row * 22;
            const ry = row * 12.8;
            return (
              <g key={row} stroke="rgba(96,165,250,0.42)" strokeWidth="0.9">
                {/* Tiny node square */}
                <path
                  d={`M ${176 + rx} ${118 + ry} L ${186 + rx} ${124 + ry} L ${179 + rx} ${128 + ry} L ${169 + rx} ${122 + ry} Z`}
                  fill="rgba(59,130,246,0.15)"
                />
                {/* Primary endpoint bar */}
                <path
                  d={`M ${195 + rx} ${129 + ry} L ${234 + rx} ${151 + ry} L ${229 + rx} ${154 + ry} L ${190 + rx} ${132 + ry} Z`}
                  fill="rgba(59,130,246,0.12)"
                />
                {/* Short metadata tag */}
                <path
                  d={`M ${242 + rx} ${156 + ry} L ${258 + rx} ${165 + ry} L ${253 + rx} ${168 + ry} L ${237 + rx} ${159 + ry} Z`}
                  fill="rgba(59,130,246,0.08)"
                />
              </g>
            );
          })}

          {/* Bottom-Right Micro Status Pills on API Plate */}
          {[0, 1, 2, 3].map((p) => (
            <path
              key={p}
              d={`M ${276 + p * 21} ${241 - p * 12} L ${286 + p * 21} ${247 - p * 12} L ${281 + p * 21} ${250 - p * 12} L ${271 + p * 21} ${244 - p * 12} Z`}
              stroke="rgba(96,165,250,0.38)"
              strokeWidth="0.85"
              fill="rgba(59,130,246,0.12)"
            />
          ))}

          {/* Leader Line Down -> البنية السحابية / بوابة API */}
          <line x1="168" y1="196" x2="168" y2="278" stroke={WIRE} strokeWidth="1" />
          <circle cx="168" cy="196" r="2.2" fill={BLUE_BRIGHT} />
          <g transform="translate(106, 282)">
            <rect
              width="124"
              height="26"
              rx="6"
              fill="var(--cad-label-bg)"
              stroke={WIRE_SOFT}
              strokeWidth="0.9"
            />
            <text
              x="62"
              y="17"
              textAnchor="middle"
              fill="var(--cad-label-fg)"
              fontSize="11"
              fontWeight="600"
            >
              البنية السحابية API
            </text>
          </g>
        </motion.g>

        {/* LAYER 3 (HIGHLIGHTED ACTIVE BAR): Bright Glowing Electric-Blue ERP Sync Strip */}
        <motion.g
          animate={{ y: hovered ? -14 : [0, -14, 0] }}
          transition={
            hovered
              ? { type: "spring", stiffness: 200, damping: 24 }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }
          }
        >
          {/* Bright Glowing Isometric Highlight Bar */}
          <path
            d="M 196 86 L 384 193 L 365 204 L 177 97 Z"
            fill={BLUE_BRIGHT}
            stroke="#93c5fd"
            strokeWidth="1"
            strokeLinejoin="round"
            filter="url(#layer-bar-glow)"
          />
          {/* Subtle Etched Details inside Bright Bar */}
          <path
            d="M 198 95 L 240 119 L 236 121.5 L 194 97.5 Z"
            fill="rgba(10,36,86,0.32)"
          />
          <path
            d="M 248 124 L 274 139 L 270 141.5 L 244 126.5 Z"
            fill="rgba(10,36,86,0.25)"
          />

          {/* Leader Line Up-Right -> تكامل ERP */}
          <line x1="362" y1="184" x2="362" y2="112" stroke={WIRE} strokeWidth="1" />
          <circle cx="362" cy="184" r="2.2" fill={BLUE_BRIGHT} />
          <g transform="translate(308, 82)">
            <rect
              width="108"
              height="26"
              rx="6"
              fill="var(--cad-label-bg)"
              stroke={BLUE_STROKE}
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <text
              x="54"
              y="17"
              textAnchor="middle"
              fill={BLUE_BRIGHT}
              fontSize="11"
              fontWeight="600"
            >
              تكامل ERP
            </text>
          </g>
        </motion.g>

        {/* LAYER 4 (TOP): Precision Dark CAD Wireframe Frame (IoT & Field Devices) */}
        <motion.g
          animate={{ y: hovered ? -26 : [0, -21, 0] }}
          transition={
            hovered
              ? { type: "spring", stiffness: 200, damping: 24 }
              : { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.45 }
          }
        >
          {/* Outer Adaptive CAD Bezel Frame (Hollow Window showing Blue Layers Underneath) */}
          <path
            d="M 204 34 L 408 150 L 280 224 L 76 108 Z M 204 50 L 98 111 L 280 208 L 386 147 Z"
            fill="var(--cad-frame)"
            fillRule="evenodd"
            stroke={WIRE}
            strokeWidth="1.05"
            strokeLinejoin="round"
          />

          {/* Top Bar Detail Strip */}
          <path
            d="M 224 54 L 274 82 L 269 85 L 219 57 Z"
            fill={BODY_MID}
            stroke={WIRE_SOFT}
            strokeWidth="0.85"
          />

          {/* Left Corner Micro Action Square */}
          <path
            d="M 94 106 L 104 112 L 97 116 L 87 110 Z"
            fill={BODY_MID}
            stroke={WIRE}
            strokeWidth="0.85"
          />

          {/* Leader Line Up-Left -> أجهزة الميدان IoT */}
          <line x1="96" y1="108" x2="96" y2="54" stroke={WIRE} strokeWidth="1" />
          <circle cx="96" cy="108" r="2.2" fill={WIRE} />
          <g transform="translate(34, 24)">
            <rect
              width="124"
              height="26"
              rx="6"
              fill="var(--cad-label-bg)"
              stroke={WIRE_SOFT}
              strokeWidth="0.9"
            />
            <text
              x="62"
              y="17"
              textAnchor="middle"
              fill="var(--cad-label-fg)"
              fontSize="11"
              fontWeight="600"
            >
              أجهزة الميدان IoT
            </text>
          </g>

          {/* Leader Line Up-Center -> الفوترة ZATCA */}
          <line x1="294" y1="92" x2="294" y2="44" stroke={WIRE} strokeWidth="1" />
          <circle cx="294" cy="92" r="2.2" fill={WIRE} />
          <g transform="translate(238, 14)">
            <rect
              width="112"
              height="26"
              rx="6"
              fill="var(--cad-label-bg)"
              stroke={WIRE_SOFT}
              strokeWidth="0.9"
            />
            <text
              x="56"
              y="17"
              textAnchor="middle"
              fill="var(--cad-label-fg)"
              fontSize="11"
              fontWeight="600"
            >
              الفوترة ZATCA
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
