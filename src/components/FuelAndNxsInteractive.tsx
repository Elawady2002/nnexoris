"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence, useSpring, useTransform } from "framer-motion";
import { Send, Loader2, ArrowUpLeft } from "lucide-react";
import { NxsBuddyOrb } from "./NxsBuddyOrb";

interface CalcResult {
  branches: number;
  totalPumps: number;
  totalTanks: number;
  monthlyEstimate: number;
  setupEstimate: number;
  estimatedMonthlySavings: number;
  volumeDiscountPct: number;
  recommendedTier: string;
  rolloutWeeks: string;
}

/**
 * Official Saudi Riyal (SAR) Currency Symbol SVG
 */
function SaudiRiyalIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1124.14 1256.39"
      fill="currentColor"
      className={`inline-block shrink-0 ${className}`}
      aria-label="ريال سعودي"
    >
      <path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z" />
      <path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z" />
    </svg>
  );
}

/**
 * Silky-Smooth Spring Rolling Counter (Zero Snapping / Zero Lag)
 */
function AnimatedNumber({
  value,
  prefix = "",
}: {
  value: number;
  prefix?: string;
}) {
  const spring = useSpring(value, {
    stiffness: 380,
    damping: 36,
    mass: 0.4,
    restDelta: 1,
    restSpeed: 10,
  });
  const display = useTransform(spring, (latest) => `${prefix}${Math.round(latest).toLocaleString("en-US")}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span className="tabular-nums">{display}</motion.span>;
}

/**
 * Instant Real-Time Formula (Mirrors /api/fuel-calculator for 0ms smoothness)
 */
function computeInstantEstimate(
  branches: number,
  pumpsPerBranch: number,
  tanksPerBranch: number,
  includeErp: boolean,
  includeAiAlerts: boolean
): CalcResult {
  const totalPumps = branches * pumpsPerBranch;
  const totalTanks = branches * tanksPerBranch;

  const baseMonthly = branches * 1450 + totalPumps * 95 + totalTanks * 120;
  const erpAddon = includeErp ? 1200 + branches * 250 : 0;
  const aiAddon = includeAiAlerts ? 850 + branches * 150 : 0;
  const volumeDiscount = branches >= 10 ? 0.15 : branches >= 5 ? 0.08 : 0;

  const monthlyEstimate = Math.round((baseMonthly + erpAddon + aiAddon) * (1 - volumeDiscount));
  const setupEstimate = Math.round(branches * 3800 + (includeErp ? 4500 : 0));
  const estimatedMonthlySavings = Math.round(branches * 4200 + totalPumps * 280);

  const recommendedTier =
    branches >= 8
      ? "باقة المؤسسات والشبكات"
      : branches >= 3
        ? "باقة النمو متعدد الفروع"
        : "باقة التشغيل الأساسي";

  const rolloutWeeks = branches >= 10 ? "4 – 6 أسابيع" : branches >= 3 ? "2 – 4 أسابيع" : "1 – 2 أسبوع";

  return {
    branches,
    totalPumps,
    totalTanks,
    monthlyEstimate,
    setupEstimate,
    estimatedMonthlySavings,
    volumeDiscountPct: Math.round(volumeDiscount * 100),
    recommendedTier,
    rolloutWeeks,
  };
}

function RaySlider({
  label,
  value,
  unit,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  onChange: (val: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-[var(--fg-muted)]">{label}</span>
        <span className="text-sm font-bold text-[var(--fg)] tabular-nums">
          {value} <span className="text-xs font-normal text-[var(--fg-muted)]">{unit}</span>
        </span>
      </div>

      {/* Custom Ultra-Slim Raycast Slider Track */}
      <div className="relative h-6 flex items-center">
        <div className="w-full h-[3px] rounded-full bg-[var(--hairline-strong)] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#3b82f6] transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#3b82f6] shadow-[0_1px_4px_rgba(0,0,0,0.5)] transition-[right] duration-75"
          style={{ right: `calc(${pct}% - 7px)` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}

/**
 * Clean Matte Apple / Linear Spring Toggle Switch (Zero Excess Glow)
 */
function ProToggleSwitch({ active }: { active: boolean }) {
  return (
    <div
      dir="ltr"
      className={`relative w-9 h-5 rounded-full p-[2px] transition-colors duration-200 shrink-0 ${
        active
          ? "bg-[#2563eb]"
          : "bg-[var(--hairline-strong)] border border-[var(--hairline)]"
      }`}
    >
      <motion.span
        animate={{ x: active ? 16 : 0 }}
        transition={{ type: "spring", stiffness: 540, damping: 34 }}
        className="block w-4 h-4 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}

export function FuelCalculatorSection() {
  const [branches, setBranches] = useState(3);
  const [pumpsPerBranch, setPumpsPerBranch] = useState(6);
  const [tanksPerBranch, setTanksPerBranch] = useState(3);
  const [includeErp, setIncludeErp] = useState(true);
  const [includeAiAlerts, setIncludeAiAlerts] = useState(true);

  const result = useMemo(
    () =>
      computeInstantEstimate(
        branches,
        pumpsPerBranch,
        tanksPerBranch,
        includeErp,
        includeAiAlerts
      ),
    [branches, pumpsPerBranch, tanksPerBranch, includeErp, includeAiAlerts]
  );

  // Silent background sync with Node.js API route
  useEffect(() => {
    const timer = setTimeout(() => {
      void fetch("/api/fuel-calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          branches,
          pumpsPerBranch,
          tanksPerBranch,
          includeErp,
          includeAiAlerts,
        }),
      }).catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [branches, pumpsPerBranch, tanksPerBranch, includeErp, includeAiAlerts]);

  return (
    <section id="fuel-ops" className="py-24 border-t border-[var(--hairline)]">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold leading-[1.3] text-[var(--fg)] tracking-tight mb-5">
            محطات متعددة. رؤية تشغيلية واحدة.
          </h2>
          <p className="text-[var(--fg-muted)] text-base leading-relaxed">
            قدّر تكلفة أتمتة شبكة محطاتك والوفر التشغيلي الشهري المتوقع في ثوانٍ.
          </p>
        </div>

        {/* Single Unified Raycast/Linear 1px Architectural Panel */}
        <div className="relative rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-36 ray-stage-light" />

          <div className="relative grid lg:grid-cols-12">
            {/* Right Pane (Controls) */}
            <div className="lg:col-span-6 p-7 sm:p-9 border-b lg:border-b-0 lg:border-l border-[var(--hairline)] flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <RaySlider
                  label="عدد الفروع / المحطات"
                  value={branches}
                  unit="فروع"
                  min={1}
                  max={25}
                  onChange={setBranches}
                />
                <RaySlider
                  label="عدد المضخات لكل فرع"
                  value={pumpsPerBranch}
                  unit="مضخات"
                  min={2}
                  max={16}
                  onChange={setPumpsPerBranch}
                />
                <RaySlider
                  label="عدد الخزانات لكل فرع"
                  value={tanksPerBranch}
                  unit="خزانات"
                  min={1}
                  max={8}
                  onChange={setTanksPerBranch}
                />
              </div>

              {/* Precision Spring Toggle Switches */}
              <div className="grid sm:grid-cols-2 gap-3 pt-5 border-t border-[var(--hairline)]">
                {[
                  { label: "ربط ERP والمحاسبة", active: includeErp, toggle: () => setIncludeErp((v) => !v) },
                  { label: "تنبيهات AI للخزانات", active: includeAiAlerts, toggle: () => setIncludeAiAlerts((v) => !v) },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={opt.toggle}
                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-xs sm:text-[13px] font-medium transition-all duration-250 cursor-pointer ${
                      opt.active
                        ? "border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--fg)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                        : "border-[var(--hairline)] bg-[var(--canvas)]/60 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--hairline-strong)]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ProToggleSwitch active={opt.active} />
                  </button>
                ))}
              </div>
            </div>

            {/* Left Pane (Architectural Pricing & ROI Summary with Smooth Rolling Counters) */}
            <div className="lg:col-span-6 p-7 sm:p-9 ray-dots flex flex-col justify-between">
              <div>
                {/* Smooth Animated Tier Badge */}
                <div className="flex items-center justify-between gap-2 mb-6 min-h-[28px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={result.recommendedTier}
                      initial={{ opacity: 0, y: 6, filter: "blur(3px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -6, filter: "blur(3px)" }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-xs font-semibold text-[var(--blue-bright)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--blue-bright)]" />
                      {result.recommendedTier}
                    </motion.span>
                  </AnimatePresence>

                  {result.volumeDiscountPct > 0 && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-[11px] font-semibold text-emerald-400"
                    >
                      خصم حجم {result.volumeDiscountPct}%
                    </motion.span>
                  )}
                </div>

                {/* KPI Monetary Cards — Unified Thmanyah Font + Official Saudi Riyal SVG */}
                <div className="grid grid-cols-2 gap-4 mb-7">
                  <div className="p-4 rounded-xl border border-[var(--hairline)] bg-[var(--canvas)]/90">
                    <div className="text-xs text-[var(--fg-muted)] mb-2">الاشتراك الشهري التقديري</div>
                    <div className="inline-flex items-baseline gap-1.5 text-2xl sm:text-[28px] font-bold text-[var(--fg)] tracking-tight" dir="ltr">
                      <SaudiRiyalIcon className="w-4 h-4 text-[var(--fg-muted)] self-center" />
                      <AnimatedNumber value={result.monthlyEstimate} />
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-[var(--hairline)] bg-[var(--canvas)]/90">
                    <div className="text-xs text-[var(--fg-muted)] mb-2">الوفر التشغيلي المتوقع</div>
                    <div className="inline-flex items-baseline gap-1.5 text-2xl sm:text-[28px] font-bold text-emerald-400 tracking-tight" dir="ltr">
                      <SaudiRiyalIcon className="w-4 h-4 text-emerald-400/75 self-center" />
                      <AnimatedNumber value={result.estimatedMonthlySavings} prefix="+" />
                    </div>
                  </div>
                </div>

                {/* Spec Breakdown — Unified Font + Smooth Numbers + Official SAR Symbol */}
                <div className="divide-y divide-[var(--hairline)] text-sm">
                  <div className="flex justify-between items-center py-3">
                    <span className="text-[var(--fg-muted)]">إجمالي الأجهزة المربوطة</span>
                    <span className="font-semibold text-[var(--fg)] tabular-nums">
                      <AnimatedNumber value={result.totalPumps} /> مضخة · <AnimatedNumber value={result.totalTanks} /> خزان
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-[var(--fg-muted)]">تكلفة التأسيس والربط الأولي</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--fg)] tabular-nums" dir="ltr">
                      <SaudiRiyalIcon className="w-3.5 h-3.5 text-[var(--fg-muted)]" />
                      <AnimatedNumber value={result.setupEstimate} />
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-[var(--fg-muted)]">مدة الإطلاق المتوقعة</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={result.rolloutWeeks}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="text-[var(--blue-bright)] font-semibold"
                      >
                        {result.rolloutWeeks}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] font-bold text-sm hover:opacity-90 transition-opacity"
              >
                <span>احجز جلسة عرض مخصصة</span>
                <ArrowUpLeft className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Minimalist Iconic NXS AI Section — Large Interactive Eye-Tracking Blue Orb Centerpiece
 */
export function NxsAiSection() {
  const [reply, setReply] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const sendQuestion = async (text: string) => {
    const clean = text.trim();
    if (!clean || sending) return;

    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/nxs-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = await res.json();
      if (data.ok) {
        setReply(data.reply);
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="nxs-ai" className="relative py-28 border-t border-[var(--hairline)] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45% 45% at 50% 35%, rgba(59, 130, 246, 0.16), transparent 72%)",
        }}
      />

      <div className="relative max-w-[760px] mx-auto px-6 flex flex-col items-center text-center">
        {/* Large Iconic Interactive Eye-Tracking NXS Buddy Orb */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-8"
        >
          <NxsBuddyOrb size={136} />
        </motion.div>

        <h2 className="text-3xl sm:text-5xl font-bold leading-[1.3] text-[var(--fg)] tracking-tight mb-5">
          اسأل NXS. واكتشف ما يناسب منشأتك.
        </h2>
        <p className="text-[var(--fg-muted)] text-base max-w-lg mb-8">
          مساعد نيكسوريس الذكي متاح على مدار الساعة لشرح حلول الأتمتة وربط الفروع ومحطات الوقود.
        </p>

        {/* Sleek Raycast Glassmorphic Prompt Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendQuestion(input);
          }}
          className="relative w-full max-w-[580px] flex items-center gap-2 p-2 pr-4 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 backdrop-blur-xl shadow-[0_24px_70px_-20px_rgba(37,99,235,0.4)] mb-4 overflow-hidden focus-within:border-[var(--blue-soft-border)] transition-colors"
        >
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#60a5fa] to-transparent edge-beam" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل عن أتمتة المحطات، ربط ERP، أو مدة التنفيذ..."
            className="flex-1 bg-transparent py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] outline-none"
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs font-bold hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer shrink-0"
            aria-label="إرسال السؤال"
          >
            {sending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <>
                <span>اسأل</span>
                <Send className="w-3 h-3" />
              </>
            )}
          </button>
        </form>

        {/* Clean RTL Quick Prompt Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {[
            "كيف تعمل أتمتة محطات الوقود؟",
            "ربط Odoo مع نقاط البيع",
            "كم تستغرق مدة التنفيذ؟",
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendQuestion(q)}
              className="text-xs px-3.5 py-1.5 rounded-full border border-[var(--hairline)] bg-[var(--surface)]/70 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--blue-soft-border)] transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Clean Floating Answer Card (Appears only when asked) */}
        <AnimatePresence>
          {reply && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="w-full max-w-[540px] rounded-2xl border border-[var(--blue-soft-border)] bg-[var(--surface)] p-5 text-sm text-[var(--fg)] leading-relaxed text-right shadow-xl"
            >
              {reply}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
