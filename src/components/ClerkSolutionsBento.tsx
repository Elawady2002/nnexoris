"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Loader2, Lock } from "lucide-react";
import {
  siOdoo,
  siSap,
  siZoho,
  siPostgresql,
  siCloudflare,
  siFlutter,
  siApple,
  siAndroid,
  siNextdotjs,
  siReact,
  siNodedotjs,
  siShopify,
  siStripe,
  type SimpleIcon,
} from "simple-icons";

const aiProviders = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "/logos/ai/chatgpt.svg",
    color: "#10A37F",
    borderColor: "rgba(16, 163, 127, 0.32)",
    glowBg: "radial-gradient(80% 55% at 50% 0%, rgba(16, 163, 127, 0.14), transparent 72%)",
    shadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 0 36px -16px rgba(16, 163, 127, 0.32)",
    yPos: 26,
  },
  {
    id: "claude",
    name: "Claude",
    logo: "/logos/ai/claude.svg",
    color: "#D97757",
    borderColor: "rgba(217, 119, 87, 0.34)",
    glowBg: "radial-gradient(80% 55% at 50% 0%, rgba(217, 119, 87, 0.15), transparent 72%)",
    shadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 0 36px -16px rgba(217, 119, 87, 0.34)",
    yPos: 85,
  },
  {
    id: "gemini",
    name: "Gemini",
    logo: "/logos/ai/gemini.svg",
    color: "#60A5FA",
    borderColor: "rgba(96, 165, 250, 0.34)",
    glowBg: "radial-gradient(80% 55% at 50% 0%, rgba(99, 102, 241, 0.16), transparent 72%)",
    shadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 0 36px -16px rgba(99, 102, 241, 0.34)",
    yPos: 144,
  },
] as const;

const UNIFIED_EASE = [0.22, 1, 0.36, 1] as const;
const CARD_BASE =
  "group relative rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] hover:border-[var(--hairline-strong)] transition-all duration-300 overflow-hidden flex flex-col justify-between";

const channelOutputs = [
  { id: "whatsapp", name: "WhatsApp", logo: "/logos/ai/whatsapp.svg", color: "#25D366", yPos: 26 },
  { id: "telegram", name: "Telegram", logo: "/logos/ai/telegram.svg", color: "#26A5E4", yPos: 85 },
  { id: "gmail", name: "Gmail", logo: "/logos/ai/gmail.svg", color: "#EA4335", yPos: 144 },
] as const;

function BrandSvg({
  icon,
  className = "w-5 h-5",
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-label={icon.title}
      role="img"
    >
      <path d={icon.path} />
    </svg>
  );
}

/**
 * Clerk.com-inspired Architectural Dark Bento Grid for N NEXORIS
 * Showcases real official Technology Logos (Odoo, SAP, Zoho, PostgreSQL, Cloudflare,
 * Gemini, n8n, Docker, Flutter, Apple, Android, Next.js, React, Node.js, Shopify, Stripe).
 */
export function ClerkSolutionsBento() {
  const [activeAiIdx, setActiveAiIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tankLevels, setTankLevels] = useState([74, 58, 22]);
  const [hoveredTank, setHoveredTank] = useState<number | null>(null);
  const [activeErp, setActiveErp] = useState<string | null>(null);
  const [cloudLocked, setCloudLocked] = useState(false);
  const hardwareRef = useRef<HTMLDivElement | null>(null);
  const hardwareInView = useInView(hardwareRef, { amount: 0.35 });

  const handleTankClick = (idx: number) => {
    setTankLevels((prev) =>
      prev.map((lvl, i) => (i === idx ? (lvl < 40 ? 88 : Math.max(18, lvl - 24)) : lvl))
    );
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveAiIdx((prev) => (prev + 1) % aiProviders.length);
    }, 3200);
    return () => clearInterval(id);
  }, [paused]);

  const activeAi = aiProviders[activeAiIdx];

  return (
    <section id="store" className="py-24 border-t border-[var(--hairline)]">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Clean Minimal Section Header */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold leading-[1.3] text-[var(--fg)] tracking-tight mb-5">
            قدرات متعددة. منظومة واحدة لأعمالك.
          </h2>
          <p className="text-[var(--fg-muted)] text-base leading-relaxed">
            بنية تقنية متكاملة مبنية بأحدث التقنيات العالمية لتشغيل محطات الوقود، ربط أنظمة ERP، وأتمتة عمليات منشأتك في السعودية.
          </p>
        </div>

        {/* ROW 1: 3 Pure Architectural Dark Visual Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-5">
          {/* CARD 1: أتمتة محطات الوقود — Live Glass Fuel Tank Gauges (91 / 95 / Diesel) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0, ease: UNIFIED_EASE }}
            className={CARD_BASE}
          >
            <div className="relative h-56 overflow-hidden flex items-center justify-center bg-[var(--stage-bg)] px-6">
              <div className="pointer-events-none absolute inset-0 ray-dots opacity-35" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 70% at 50% 0%, rgba(96,165,250,0.12), transparent 72%)",
                }}
              />

              {/* 3 Interactive Vertical Dark Glass Tank Cylinders — Hover for Liters, Click to Refill/Consume! */}
              <div className="relative z-10 flex items-end justify-center gap-5 pt-4 select-none">
                {[
                  {
                    label: "بنزين 91",
                    capacity: 40000,
                    fill: "from-emerald-500/20 via-emerald-500/32 to-emerald-400/45",
                    line: "bg-emerald-400/85",
                    borderHover: "border-emerald-400/45",
                    text: "text-emerald-400",
                  },
                  {
                    label: "بنزين 95",
                    capacity: 40000,
                    fill: "from-blue-600/20 via-blue-500/32 to-blue-400/45",
                    line: "bg-[#60a5fa]/90",
                    borderHover: "border-blue-400/45",
                    text: "text-[#60a5fa]",
                  },
                  {
                    label: "ديزل",
                    capacity: 40000,
                    fill: "from-amber-500/20 via-amber-500/32 to-amber-400/45",
                    line: "bg-amber-400/85",
                    borderHover: "border-amber-400/45",
                    text: "text-amber-400",
                  },
                ].map((tank, i) => {
                  const pct = tankLevels[i];
                  const isLow = pct <= 28;
                  const isHovered = hoveredTank === i;
                  const liters = Math.round((pct / 100) * tank.capacity).toLocaleString("en-US");

                  return (
                    <button
                      key={tank.label}
                      type="button"
                      onMouseEnter={() => setHoveredTank(i)}
                      onMouseLeave={() => setHoveredTank(null)}
                      onClick={() => handleTankClick(i)}
                      title={isLow ? "اضغط لمحاكاة التوريد الفوري" : "اضغط لمحاكاة الاستهلاك"}
                      className="flex flex-col items-center gap-2 cursor-pointer group/tank"
                    >
                      {/* Top Dynamic Badge (RED Warning Alert / Liters on Hover / Percentage) */}
                      <div className="h-5 flex items-center justify-center">
                        {isLow ? (
                          <motion.span
                            animate={{ opacity: [0.65, 1, 0.65] }}
                            transition={{ duration: 1.6, repeat: Infinity }}
                            className="text-[9.5px] font-medium px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/45 text-red-400"
                          >
                            {isHovered ? "توريد +" : "منخفض"}
                          </motion.span>
                        ) : isHovered ? (
                          <span className={`font-mono text-[10px] font-semibold ${tank.text}`} dir="ltr">
                            {liters} L
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] text-[var(--fg-muted)]" dir="ltr">
                            {pct}%
                          </span>
                        )}
                      </div>

                      {/* Vertical Adaptive Glass Cylinder */}
                      <motion.div
                        animate={{ y: isHovered ? -4 : 0 }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`relative w-14 h-28 rounded-xl border bg-[var(--stage-tile)] overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] flex flex-col justify-end transition-colors ${
                          isLow
                            ? isHovered
                              ? "border-red-400/70"
                              : "border-red-500/40"
                            : isHovered
                              ? tank.borderHover
                              : "border-[var(--hairline-strong)]"
                        }`}
                      >
                        {/* Graduated Glass Tick Marks */}
                        <div className="pointer-events-none absolute inset-y-2.5 right-1.5 flex flex-col justify-between z-10">
                          <span className="w-2 h-px bg-[var(--hairline-strong)]" />
                          <span className="w-1.5 h-px bg-[var(--hairline)]" />
                          <span className="w-2 h-px bg-[var(--hairline-strong)]" />
                          <span className="w-1.5 h-px bg-[var(--hairline)]" />
                          <span className="w-2 h-px bg-[var(--hairline-strong)]" />
                        </div>

                        {/* Animated Liquid Level (Smoothly Refills / Consumes on Click) */}
                        <motion.div
                          animate={{ height: `${pct}%` }}
                          transition={{ type: "spring", stiffness: 120, damping: 18 }}
                          className={`relative w-full bg-gradient-to-t ${
                            isLow
                              ? "from-red-600/25 via-red-500/45 to-red-400/60"
                              : tank.fill
                          }`}
                        >
                          <motion.div
                            animate={{ opacity: isHovered ? [0.7, 1, 0.7] : 0.9 }}
                            transition={{ duration: 1.2, repeat: isHovered ? Infinity : 0 }}
                            className={`w-full h-[2px] ${isLow ? "bg-red-400" : tank.line}`}
                          />
                        </motion.div>

                        {isLow && (
                          <span
                            className="absolute top-2 inset-x-0 text-center font-mono text-[10px] font-semibold text-red-400"
                            dir="ltr"
                          >
                            {pct}%
                          </span>
                        )}
                      </motion.div>

                      <span className="text-[11px] text-[var(--fg-muted)] group-hover/tank:text-[var(--fg)] font-medium transition-colors">
                        {tank.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[var(--surface)] to-transparent" />
            </div>

            <div className="p-7 pt-5">
              <h3 className="text-[18px] font-bold text-[var(--fg)] mb-2.5">أتمتة محطات الوقود</h3>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-[1.72]">
                مراقبة حية للمضخات وحساسات الخزانات وكشف فوري للفاقد وانخفاض المخزون عبر كافة الفروع.
              </p>
            </div>
          </motion.div>

          {/* CARD 2: تكامل الأنظمة وERP — Official Tech Logos (Odoo, SAP, Zoho, PostgreSQL) -> N NEXORIS Hub */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.07, ease: UNIFIED_EASE }}
            className={CARD_BASE}
          >
            <div className="relative h-56 overflow-hidden flex items-center justify-center bg-[var(--stage-bg)]">
              <div className="pointer-events-none absolute inset-0 ray-dots opacity-40" />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(55% 60% at 50% 50%, var(--blue-soft-bg), transparent 72%)",
                }}
              />

              {/* PCB Traces + Animated Flowing Pulses (Adopt Active Brand Color on Hover/Click) */}
              <svg viewBox="0 0 320 220" className="absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
                <path
                  d="M68 58 H114 L136 86"
                  stroke={activeErp === "sap" ? "#0FAAFF" : "rgba(148,163,184,0.2)"}
                  strokeWidth={activeErp === "sap" ? "1.6" : "1.2"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M252 58 H206 L184 86"
                  stroke={activeErp === "odoo" ? "#A24689" : "rgba(148,163,184,0.2)"}
                  strokeWidth={activeErp === "odoo" ? "1.6" : "1.2"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M68 162 H114 L136 134"
                  stroke={activeErp === "pg" ? "#4169E1" : "rgba(148,163,184,0.2)"}
                  strokeWidth={activeErp === "pg" ? "1.6" : "1.2"}
                  className="transition-colors duration-300"
                />
                <path
                  d="M252 162 H206 L184 134"
                  stroke={activeErp === "zoho" ? "#E42527" : "rgba(148,163,184,0.2)"}
                  strokeWidth={activeErp === "zoho" ? "1.6" : "1.2"}
                  className="transition-colors duration-300"
                />

                <motion.circle
                  r="2.6"
                  fill={activeErp === "sap" ? "#0FAAFF" : "#60a5fa"}
                  animate={{ cx: [68, 114, 136], cy: [58, 58, 86], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle
                  r="2.6"
                  fill={activeErp === "odoo" ? "#A24689" : "#38bdf8"}
                  animate={{ cx: [252, 206, 184], cy: [58, 58, 86], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: 0.6, ease: "easeInOut" }}
                />
                <motion.circle
                  r="2.6"
                  fill={activeErp === "pg" ? "#4169E1" : "#60a5fa"}
                  animate={{ cx: [68, 114, 136], cy: [162, 162, 134], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: 1.2, ease: "easeInOut" }}
                />
                <motion.circle
                  r="2.6"
                  fill={activeErp === "zoho" ? "#E42527" : "#38bdf8"}
                  animate={{ cx: [252, 206, 184], cy: [162, 162, 134], opacity: [0, 1, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: 1.8, ease: "easeInOut" }}
                />
              </svg>

              {/* 4 Official Tech Brand Logos — Reveal True Official Brand Colors on Hover/Click */}
              {[
                { id: "odoo", title: "Odoo ERP", icon: siOdoo, size: "w-7 h-7", pos: "top-8 right-5", brandColor: "#A24689" },
                { id: "sap", title: "SAP", icon: siSap, size: "w-6 h-6", pos: "top-8 left-5", brandColor: "#0FAAFF" },
                { id: "zoho", title: "Zoho", icon: siZoho, size: "w-7 h-7", pos: "bottom-8 right-5", brandColor: "#E42527" },
                { id: "pg", title: "PostgreSQL", icon: siPostgresql, size: "w-5 h-5", pos: "bottom-8 left-5", brandColor: "#4169E1" },
              ].map((item) => {
                const isLit = activeErp === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.title}
                    onMouseEnter={() => setActiveErp(item.id)}
                    onMouseLeave={() => setActiveErp(null)}
                    onClick={() => setActiveErp((prev) => (prev === item.id ? null : item.id))}
                    style={{
                      color: isLit ? item.brandColor : undefined,
                      borderColor: isLit ? `${item.brandColor}80` : undefined,
                      boxShadow: isLit ? `0 0 22px -4px ${item.brandColor}70` : undefined,
                    }}
                    className={`absolute ${item.pos} w-14 h-10 rounded-xl border border-[var(--hairline-strong)] bg-[var(--stage-tile)] flex items-center justify-center text-[var(--fg-muted)] shadow-sm transition-all duration-300 cursor-pointer`}
                  >
                    <BrandSvg icon={item.icon} className={item.size} />
                  </button>
                );
              })}

              {/* Central Adaptive N NEXORIS Hub Tile */}
              <motion.div
                whileHover={{ scale: 1.07 }}
                style={{
                  background: "var(--core-hub-tile)",
                  boxShadow: "var(--core-hub-shadow)",
                }}
                className="relative z-10 w-16 h-16 rounded-2xl border border-[var(--blue-soft-border)] flex items-center justify-center"
              >
                <img
                  src="/brand/favicon-192.png"
                  alt="N NEXORIS Core"
                  className="w-8 h-8 object-contain trust-svg-adaptive"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--surface)] to-transparent" />
            </div>

            <div className="p-7 pt-5">
              <h3 className="text-[18px] font-bold text-[var(--fg)] mb-2.5">تكامل الأنظمة وERP</h3>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-[1.72]">
                طبقة ربط API فورية مع Odoo وSAP وZoho وقواعد البيانات والفوترة الإلكترونية ZATCA بدون إدخال مكرر.
              </p>
            </div>
          </motion.div>

          {/* CARD 3: الحلول السحابية والأمان — Intruder-Reactive Cloud-to-Lock Security Medallion */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: UNIFIED_EASE }}
            onMouseEnter={() => setCloudLocked(true)}
            onMouseLeave={() => setCloudLocked(false)}
            className={CARD_BASE}
          >
            <div className="relative h-56 overflow-hidden flex items-center justify-center bg-[var(--stage-bg)]">
              <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-[var(--hairline-strong)] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[var(--hairline)] to-transparent" />
              <div
                className="pointer-events-none absolute inset-0 transition-all duration-500"
                style={{
                  background: cloudLocked
                    ? "radial-gradient(55% 65% at 50% 50%, rgba(16,185,129,0.12), transparent 70%)"
                    : "radial-gradient(55% 65% at 50% 50%, var(--blue-soft-bg), transparent 70%)",
                }}
              />

              {/* Resting Subtle Pulse Wave (when safe) */}
              {!cloudLocked && (
                <motion.div
                  animate={{ scale: [0.95, 1.32], opacity: [0.35, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
                  className="pointer-events-none absolute w-28 h-28 rounded-full border border-blue-400/40"
                />
              )}

              {/* Instant Defensive Lock Shockwave (fires when cursor enters) */}
              <AnimatePresence>
                {cloudLocked && (
                  <motion.div
                    key="lock-shockwave"
                    initial={{ scale: 0.82, opacity: 0.75 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute w-28 h-28 rounded-full border-2 border-emerald-400/70"
                  />
                )}
              </AnimatePresence>

              {/* Outer Cryptographic Orbit Ring — Tightens & Locks on Intruder Hover */}
              <motion.div
                animate={{
                  rotate: cloudLocked ? 0 : 360,
                  scale: cloudLocked ? 0.88 : 1,
                }}
                transition={
                  cloudLocked
                    ? { type: "spring", stiffness: 260, damping: 22 }
                    : {
                        rotate: { duration: 22, repeat: Infinity, ease: "linear" },
                        scale: { type: "spring", stiffness: 220, damping: 20 },
                      }
                }
                className={`pointer-events-none absolute w-36 h-36 rounded-full border transition-colors duration-300 flex items-start justify-center ${
                  cloudLocked
                    ? "border-solid border-emerald-500/50 shadow-[0_0_24px_-4px_rgba(16,185,129,0.35)]"
                    : "border-dashed border-[var(--hairline-strong)]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 -mt-[3px] rounded-full transition-colors duration-300 ${
                    cloudLocked
                      ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                      : "bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]"
                  }`}
                />
              </motion.div>

              {/* Embossed Adaptive Center Medallion — Cloud Morphs into Lock */}
              <motion.div
                animate={{ scale: cloudLocked ? 1.07 : 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className={`relative z-10 w-24 h-24 rounded-full border bg-[var(--stage-tile)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  cloudLocked
                    ? "border-emerald-500/55 shadow-[0_0_36px_-6px_rgba(16,185,129,0.45)]"
                    : "border-[var(--hairline-strong)] shadow-[0_14px_32px_-10px_rgba(15,23,42,0.22)]"
                }`}
              >
                <div
                  className={`w-16 h-16 rounded-full border bg-[var(--stage-bg)] flex items-center justify-center transition-colors duration-300 ${
                    cloudLocked
                      ? "border-emerald-500/35 text-emerald-500"
                      : "border-[var(--hairline)] text-[var(--blue-bright)]"
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {cloudLocked ? (
                      <motion.div
                        key="shield-lock"
                        initial={{ opacity: 0, scale: 0.55, rotate: -18, filter: "blur(4px)" }}
                        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.6, rotate: 14, filter: "blur(4px)" }}
                        transition={{ type: "spring", stiffness: 420, damping: 24 }}
                        className="flex items-center justify-center"
                      >
                        <Lock className="w-7 h-7 stroke-[2.1] drop-shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="cloud-safe"
                        initial={{ opacity: 0, scale: 0.6, rotate: 12, filter: "blur(4px)" }}
                        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, scale: 0.55, rotate: -14, filter: "blur(4px)" }}
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className="flex items-center justify-center"
                      >
                        <BrandSvg icon={siCloudflare} className="w-8 h-8" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            <div className="p-7 pt-5">
              <h3 className="text-[18px] font-bold text-[var(--fg)] mb-2.5">الحلول السحابية والأمان</h3>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-[1.72]">
                بنية سحابية سعودية آمنة بصلاحيات RBAC دقيقة، تشفير كامل، وحماية Cloudflare ضد الهجمات.
              </p>
            </div>
          </motion.div>
        </div>

        {/* ROW 2: Wide 2-Col Hardware Server Rack Flow + 1-Col AI Hub with Real Logos */}
        <div className="grid lg:grid-cols-12 gap-5 mb-5">
          {/* WIDE 2-COL CARD: أتمتة العمليات وسير العمل */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18, ease: UNIFIED_EASE }}
            className={`lg:col-span-8 p-7 ${CARD_BASE}`}
          >
            <div className="pointer-events-none absolute inset-0 ray-dots opacity-25" />

            <div className="relative max-w-lg mb-8">
              <h3 className="text-[18px] font-bold text-[var(--fg)] mb-2.5">أتمتة العمليات وسير العمل</h3>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-[1.72]">
                حوّل الموافقات اليومية، تقارير الفروع، وأوامر التوريد إلى مسارات آلية دقيقة تعمل على مدار الساعة وتقلل الوقت التشغيلي بنسبة 70%.
              </p>
            </div>

            {/* Detailed Hardware Sync Stage — Flush Edge-to-Edge Connected Servers <-> Syncing... <-> Slim Laptop */}
            <div
              ref={hardwareRef}
              dir="ltr"
              className="relative py-4 flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-0"
            >
              {/* LEFT: 3 Living Obsidian 1U Rack Server Blades — Flush to Cable Ports */}
              <div className="w-full sm:w-[41%] shrink-0 space-y-2.5 relative z-10">
                {[
                  { accent: "#34d399", baseLoad: [42, 78, 55, 84, 42], delay: 0 },
                  { accent: "#38bdf8", baseLoad: [65, 38, 82, 50, 65], delay: 0.45 },
                  { accent: "#60a5fa", baseLoad: [52, 86, 44, 72, 52], delay: 0.9 },
                ].map((srv, idx) => (
                  <div
                    key={idx}
                    className="relative h-10 rounded-[10px] border border-[var(--hairline-strong)] bg-[var(--stage-tile)] shadow-[0_6px_18px_-10px_rgba(15,23,42,0.25)] flex items-center justify-between px-3 gap-3"
                  >
                    {/* Subtle Top Specular Accent Hairline */}
                    <div
                      className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-45"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${srv.accent}, transparent)`,
                      }}
                    />

                    {/* Right-Edge Anchored Port Connector (Physically Attached to Server Edge) */}
                    <span
                      style={{
                        borderColor: srv.accent,
                        boxShadow: `0 0 8px ${srv.accent}80`,
                      }}
                      className="hidden sm:block absolute -right-[4.5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[var(--stage-port-bg)] border-[1.8px] z-20"
                    />

                    {/* Left: Recessed Live Status LED + Animated Telemetry Load Bar */}
                    <div className="flex items-center gap-2.5 flex-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--stage-well)] border border-[var(--hairline-strong)] shrink-0" />

                      {/* Live Breathing Status LED */}
                      <span className="relative w-4.5 h-4.5 rounded-full bg-[var(--stage-well)] border border-[var(--hairline-strong)] flex items-center justify-center shrink-0">
                        {hardwareInView && (
                          <motion.span
                            animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: srv.delay, ease: "easeOut" }}
                            style={{ backgroundColor: srv.accent }}
                            className="absolute w-1.5 h-1.5 rounded-full"
                          />
                        )}
                        <motion.span
                          animate={{ opacity: hardwareInView ? [0.5, 1, 0.5] : 0.35 }}
                          transition={{ duration: 1.8, repeat: Infinity, delay: srv.delay }}
                          style={{
                            backgroundColor: srv.accent,
                            boxShadow: `0 0 8px ${srv.accent}`,
                          }}
                          className="w-1.5 h-1.5 rounded-full"
                        />
                      </span>

                      {/* Animated Live Processing Load Bar */}
                      <div className="flex-1 max-w-[84px] h-[7px] rounded-full bg-[var(--stage-well)] border border-[var(--hairline)] p-[1.5px] overflow-hidden flex items-center">
                        <motion.div
                          animate={
                            hardwareInView
                              ? { width: srv.baseLoad.map((v) => `${v}%`) }
                              : { width: "28%" }
                          }
                          transition={{
                            duration: 3.4,
                            repeat: Infinity,
                            delay: srv.delay,
                            ease: "easeInOut",
                          }}
                          style={{
                            background: `linear-gradient(90deg, ${srv.accent}55, ${srv.accent})`,
                            boxShadow: `0 0 8px ${srv.accent}70`,
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>

                    {/* Right: Precision Micro-Ventilation Grille + Rack Screw */}
                    <div className="flex items-center gap-2.5 shrink-0">
                      <div className="flex items-center gap-[3px] px-2 py-1 rounded-[5px] bg-[var(--stage-well)] border border-[var(--hairline)]">
                        {Array.from({ length: 10 }).map((_, s) => (
                          <span key={s} className="w-[1.5px] h-3.5 rounded-full bg-[var(--hairline-strong)]" />
                        ))}
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--stage-well)] border border-[var(--hairline-strong)] shrink-0" />
                    </div>
                  </div>
                ))}
              </div>

              {/* CENTER: Full-Span Edge-to-Edge Luminous Comet Cables + Syncing Pill */}
              <div className="flex-1 w-full sm:w-auto h-[140px] flex items-center justify-center relative">
                <svg
                  viewBox="0 0 240 140"
                  preserveAspectRatio="none"
                  className="hidden sm:block absolute inset-0 w-full h-full overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Soft Ambient Wire Glows — Exact Server Centers (y=20, 70, 120) -> Center (y=70) -> Laptop Edge (x=240, y=70) */}
                  <path d="M 0 20 C 42 20, 48 70, 82 70" stroke="#34d399" strokeOpacity="0.14" strokeWidth="3.5" style={{ filter: "blur(3px)" }} />
                  <path d="M 0 70 L 82 70" stroke="#38bdf8" strokeOpacity="0.16" strokeWidth="3.5" style={{ filter: "blur(3px)" }} />
                  <path d="M 0 120 C 42 120, 48 70, 82 70" stroke="#60a5fa" strokeOpacity="0.14" strokeWidth="3.5" style={{ filter: "blur(3px)" }} />
                  <path d="M 158 70 L 240 70" stroke="#60a5fa" strokeOpacity="0.18" strokeWidth="3.5" style={{ filter: "blur(3px)" }} />

                  {/* Crisp Smooth Node-Style Wires (Zero Air Gaps!) */}
                  <path d="M 0 20 C 42 20, 48 70, 82 70" stroke="#34d399" strokeOpacity="0.46" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <path d="M 0 70 L 82 70" stroke="#38bdf8" strokeOpacity="0.52" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <path d="M 0 120 C 42 120, 48 70, 82 70" stroke="#60a5fa" strokeOpacity="0.46" strokeWidth="1.3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  <path d="M 158 70 L 240 70" stroke="#60a5fa" strokeOpacity="0.58" strokeWidth="1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />

                  {hardwareInView && (
                    <>
                      {/* Server 1 -> Syncing (Emerald Comet) */}
                      <circle r="4.2" fill="#34d399" opacity="0.45" style={{ filter: "blur(2px)" }}>
                        <animateMotion dur="2s" begin="0s" repeatCount="indefinite" path="M 0 20 C 42 20, 48 70, 82 70" />
                      </circle>
                      <circle r="2" fill="#ffffff" style={{ filter: "drop-shadow(0 0 4px #34d399)" }}>
                        <animateMotion dur="2s" begin="0s" repeatCount="indefinite" path="M 0 20 C 42 20, 48 70, 82 70" />
                      </circle>

                      {/* Server 2 -> Syncing (Sky Comet) */}
                      <circle r="4.2" fill="#38bdf8" opacity="0.45" style={{ filter: "blur(2px)" }}>
                        <animateMotion dur="2s" begin="0.65s" repeatCount="indefinite" path="M 0 70 L 82 70" />
                      </circle>
                      <circle r="2" fill="#ffffff" style={{ filter: "drop-shadow(0 0 4px #38bdf8)" }}>
                        <animateMotion dur="2s" begin="0.65s" repeatCount="indefinite" path="M 0 70 L 82 70" />
                      </circle>

                      {/* Server 3 -> Syncing (Blue Comet) */}
                      <circle r="4.2" fill="#60a5fa" opacity="0.45" style={{ filter: "blur(2px)" }}>
                        <animateMotion dur="2s" begin="1.3s" repeatCount="indefinite" path="M 0 120 C 42 120, 48 70, 82 70" />
                      </circle>
                      <circle r="2" fill="#ffffff" style={{ filter: "drop-shadow(0 0 4px #60a5fa)" }}>
                        <animateMotion dur="2s" begin="1.3s" repeatCount="indefinite" path="M 0 120 C 42 120, 48 70, 82 70" />
                      </circle>

                      {/* Syncing -> Laptop (Primary Outgoing Blue Comet) */}
                      <circle r="4.5" fill="#60a5fa" opacity="0.5" style={{ filter: "blur(2px)" }}>
                        <animateMotion dur="1.75s" begin="0.3s" repeatCount="indefinite" path="M 158 70 L 240 70" />
                      </circle>
                      <circle r="2.1" fill="#ffffff" style={{ filter: "drop-shadow(0 0 5px #60a5fa)" }}>
                        <animateMotion dur="1.75s" begin="0.3s" repeatCount="indefinite" path="M 158 70 L 240 70" />
                      </circle>

                      {/* Laptop -> Syncing (Subtle Return ACK Pulse for Two-Way Live Sync) */}
                      <circle r="1.7" fill="#93c5fd" opacity="0.85" style={{ filter: "drop-shadow(0 0 4px #60a5fa)" }}>
                        <animateMotion dur="2.6s" begin="1.1s" repeatCount="indefinite" path="M 240 70 L 158 70" />
                      </circle>
                    </>
                  )}
                </svg>

                <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--hairline-strong)] bg-[var(--stage-tile)] shadow-[0_10px_24px_-10px_rgba(15,23,42,0.28)] text-xs font-mono text-[var(--fg)] select-none">
                  <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />
                  {/* Left & Right Anchored Ports on Syncing Pill */}
                  <span className="hidden sm:block absolute -left-[4.5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[var(--stage-port-bg)] border-[1.8px] border-[#60a5fa] shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  <span className="hidden sm:block absolute -right-[4.5px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[var(--stage-port-bg)] border-[1.8px] border-[#60a5fa] shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--blue-bright)]" />
                  <span>Syncing...</span>
                </div>
              </div>

              {/* RIGHT: Ultra-Slim Obsidian 3D Laptop — Flush to Incoming Cable Port */}
              <div className="shrink-0 flex flex-col items-center relative z-10">
                <div style={{ perspective: "680px" }} className="relative flex flex-col items-center">
                  {/* Left-Edge Anchored Port Connector (Physically Attached to Laptop) */}
                  <span className="hidden sm:block absolute -left-[1px] top-1/2 -translate-y-1/2 w-[9px] h-[9px] rounded-full bg-[var(--stage-port-bg)] border-[1.8px] border-[#60a5fa] shadow-[0_0_8px_rgba(96,165,250,0.85)] z-20" />

                  {/* 3D Animated Ultra-Thin Lid Hinged at Bottom */}
                  <motion.div
                    initial={{ rotateX: -88, opacity: 0.55 }}
                    animate={{
                      rotateX: hardwareInView ? 0 : -88,
                      opacity: hardwareInView ? 1 : 0.55,
                    }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "bottom center" }}
                    className="w-36 h-[90px] rounded-t-[10px] rounded-b-[2px] border border-[var(--hairline-strong)] bg-[var(--stage-tile)] p-[3.5px] shadow-[0_14px_30px_-10px_rgba(15,23,42,0.3)] flex flex-col relative overflow-hidden"
                  >
                    {/* Minimal Micro Camera Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-[3.5px] rounded-b-full bg-[var(--stage-well)] border-x border-b border-[var(--hairline)] z-10" />

                    {/* Clean Adaptive Matte Screen — Centered Minimal Loading Ring Only */}
                    <motion.div
                      animate={{ opacity: hardwareInView ? 1 : 0 }}
                      transition={{ duration: 0.45, delay: 0.4 }}
                      className="flex-1 rounded-[6px] bg-[var(--stage-screen)] border border-[var(--hairline)] flex items-center justify-center"
                    >
                      <Loader2 className="w-4 h-4 animate-spin text-[var(--blue-bright)] stroke-[1.75]" />
                    </motion.div>
                  </motion.div>

                  {/* Ultra-Slim Precision Adaptive Base Lip */}
                  <div className="relative w-[154px] h-[5.5px] rounded-b-lg rounded-t-[1px] bg-[var(--stage-well)] border-t border-[var(--hairline-strong)] shadow-[0_8px_18px_-4px_rgba(15,23,42,0.28)] flex justify-center">
                    <div className="w-7 h-[2.5px] rounded-b-full bg-[var(--stage-bg)]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 1-COL CARD: Dynamic Brand-Adaptive AI (ChatGPT / Claude / Gemini) -> n8n -> Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.24, ease: UNIFIED_EASE }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{
              borderColor: activeAi.borderColor,
              boxShadow: activeAi.shadow,
            }}
            className="lg:col-span-4 relative rounded-2xl border bg-[var(--surface)] p-7 flex flex-col justify-between overflow-hidden transition-all duration-500"
          >
            {/* Subtle Harmonized Top Brand Glow */}
            <div
              className="pointer-events-none absolute inset-0 transition-all duration-500"
              style={{ background: activeAi.glowBg }}
            />

            <div className="relative mb-5">
              <h3 className="text-[18px] font-bold text-[var(--fg)] mb-2.5">الذكاء الاصطناعي وNXS</h3>
              <p className="text-[13.5px] text-[var(--fg-muted)] leading-[1.72]">
                ربط مباشر لأقوى نماذج الذكاء الاصطناعي عبر n8n مع قنوات تواصلك اليومية.
              </p>
            </div>

            {/* Borderless Transparent Official Brand Logos Flow Stage */}
            <div className="relative h-[176px] w-full flex items-center justify-between px-1 select-none">
              {/* Node-Style Luminous Comet Connecting Signal Lines */}
              <svg
                viewBox="0 0 300 176"
                className="pointer-events-none absolute inset-0 w-full h-full"
                fill="none"
                aria-hidden="true"
              >
                {/* Right (AI Models at x=254) -> Clean Port before n8n at x=186 */}
                {aiProviders.map((ai, idx) => {
                  const isCurrent = idx === activeAiIdx;
                  const pathD = `M 252 ${ai.yPos} C 222 ${ai.yPos}, 214 88, 186 88`;
                  return (
                    <g key={ai.id}>
                      {isCurrent && (
                        <path
                          d={pathD}
                          stroke={ai.color}
                          strokeOpacity="0.26"
                          strokeWidth="4"
                          style={{ filter: "blur(3px)" }}
                        />
                      )}
                      <path
                        d={pathD}
                        stroke={isCurrent ? ai.color : "rgba(148,163,184,0.16)"}
                        strokeOpacity={isCurrent ? "0.9" : "1"}
                        strokeWidth={isCurrent ? "1.6" : "1"}
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <circle
                        cx="252"
                        cy={ai.yPos}
                        r={isCurrent ? "2.8" : "2.1"}
                        fill="var(--stage-port-bg)"
                        stroke={isCurrent ? ai.color : "rgba(148,163,184,0.35)"}
                        strokeWidth="1.4"
                      />
                      {isCurrent && (
                        <>
                          <circle r="4.5" fill={ai.color} opacity="0.5" style={{ filter: "blur(2px)" }}>
                            <animateMotion dur="1.55s" repeatCount="indefinite" path={pathD} />
                          </circle>
                          <circle r="2" fill="#ffffff" style={{ filter: `drop-shadow(0 0 4px ${ai.color})` }}>
                            <animateMotion dur="1.55s" repeatCount="indefinite" path={pathD} />
                          </circle>
                        </>
                      )}
                    </g>
                  );
                })}

                {/* Anchored Port Dots Around n8n Hub */}
                <circle cx="186" cy="88" r="2.8" fill="var(--stage-port-bg)" stroke={activeAi.color} strokeWidth="1.4" />
                <circle cx="114" cy="88" r="2.8" fill="var(--stage-port-bg)" stroke={activeAi.color} strokeWidth="1.4" />

                {/* Clean Port after n8n at x=114 -> Left (WhatsApp / Telegram / Gmail at x=48) */}
                {channelOutputs.map((ch, idx) => {
                  const pathD = `M 114 88 C 86 88, 78 ${ch.yPos}, 48 ${ch.yPos}`;
                  return (
                    <g key={ch.id}>
                      <path
                        d={pathD}
                        stroke={activeAi.color}
                        strokeOpacity="0.14"
                        strokeWidth="3.5"
                        style={{ filter: "blur(3px)" }}
                      />
                      <path
                        d={pathD}
                        stroke={activeAi.color}
                        strokeOpacity="0.45"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <circle
                        cx="48"
                        cy={ch.yPos}
                        r="2.5"
                        fill="var(--stage-port-bg)"
                        stroke={activeAi.color}
                        strokeOpacity="0.7"
                        strokeWidth="1.35"
                      />
                      <circle r="4" fill={activeAi.color} opacity="0.45" style={{ filter: "blur(2px)" }}>
                        <animateMotion
                          dur="1.8s"
                          begin={`${idx * 0.45}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                      <circle r="1.85" fill="#ffffff" style={{ filter: `drop-shadow(0 0 4px ${activeAi.color})` }}>
                        <animateMotion
                          dur="1.8s"
                          begin={`${idx * 0.45}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    </g>
                  );
                })}
              </svg>

              {/* Right Column (RTL Start): Interactive Borderless AI Logos */}
              <div className="relative z-10 flex flex-col justify-between h-full py-2">
                {aiProviders.map((ai, idx) => {
                  const isCurrent = idx === activeAiIdx;
                  return (
                    <button
                      key={ai.id}
                      type="button"
                      onClick={() => setActiveAiIdx(idx)}
                      onMouseEnter={() => setActiveAiIdx(idx)}
                      title={ai.name}
                      aria-label={ai.name}
                      className={`p-1 transition-all duration-300 cursor-pointer ${
                        isCurrent ? "scale-120 opacity-100" : "opacity-55 hover:opacity-100 hover:scale-110"
                      }`}
                    >
                      <img
                        src={ai.logo}
                        alt={ai.name}
                        style={{
                          filter: isCurrent ? `drop-shadow(0 0 12px ${ai.color})` : "none",
                        }}
                        className="w-7 h-7 object-contain"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Center Hub: Official Borderless n8n Logo with Clean Breathing Space */}
              <div className="relative z-10 flex items-center justify-center px-2">
                <motion.img
                  src="/logos/ai/n8n.svg"
                  alt="n8n Automation"
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    filter: `drop-shadow(0 0 16px ${activeAi.color}aa)`,
                  }}
                  className="w-11 h-11 object-contain"
                />
              </div>

              {/* Left Column (RTL End): Official Multi-Color Borderless Channel Logos */}
              <div className="relative z-10 flex flex-col justify-between h-full py-2">
                {channelOutputs.map((ch) => (
                  <div
                    key={ch.id}
                    title={ch.name}
                    className="p-1 opacity-90 hover:opacity-100 hover:scale-110 transition-all duration-200"
                  >
                    <img
                      src={ch.logo}
                      alt={ch.name}
                      style={{ filter: `drop-shadow(0 0 8px ${ch.color}55)` }}
                      className="w-7 h-7 object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ROW 3: Clerk Frameworks-Style 1px Architectural Hover Matrix with Real Tech Logos */}
        <div className="grid md:grid-cols-3 border border-[var(--hairline)] rounded-2xl overflow-hidden bg-[var(--canvas)]">
          {[
            {
              title: "تطبيقات الجوال المخصصة",
              sub: "تطبيقات سريعة لفرق الميدان والعملاء على iOS وAndroid.",
              logos: [siFlutter, siApple, siAndroid],
            },
            {
              title: "المواقع والمنصات الرقمية",
              sub: "بوابات إلكترونية ولوحات إدارة مصممة خصيصًا حول احتياج منشأتك.",
              logos: [siNextdotjs, siReact, siNodedotjs],
            },
            {
              title: "المتاجر الإلكترونية المترابطة",
              sub: "متاجر متصلة لحظيًا بالمخزون وبوابات الدفع والشحن.",
              logos: [siShopify, siStripe, siCloudflare],
            },
          ].map((tile, idx) => (
            <a
              key={tile.title}
              href="#contact"
              className={`group relative p-7 flex flex-col justify-between overflow-hidden hover:bg-[var(--surface)] transition-colors ${
                idx < 2 ? "border-b md:border-b-0 md:border-l border-[var(--hairline)]" : ""
              }`}
            >
              <div className="pointer-events-none absolute inset-0 ray-dots opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 ray-stage-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Real Monochrome Official Tech Logos (Zero Box Behind Them!) */}
              <div className="relative flex items-center gap-4 mb-6 text-[var(--fg-muted)] group-hover:text-[var(--fg)] transition-colors">
                {tile.logos.map((logo) => (
                  <BrandSvg key={logo.title} icon={logo} className="w-5 h-5" />
                ))}
              </div>

              <div className="relative">
                <h4 className="text-base font-bold text-[var(--fg)] mb-1.5">{tile.title}</h4>
                <p className="text-xs text-[var(--fg-muted)] leading-relaxed">{tile.sub}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
