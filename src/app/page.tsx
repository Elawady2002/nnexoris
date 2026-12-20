"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  ArrowUpLeft,
  CheckCircle2,
  Check,
  Phone,
  Mail,
  Loader2,
  ChevronDown,
} from "lucide-react";
import { ClerkSolutionsBento } from "@/components/ClerkSolutionsBento";
import {
  InteractiveCommandShowcase,
  InteractiveSentenceSwitcher,
} from "@/components/InteractiveShowcase";
import { InteractivePrismBackground } from "@/components/InteractivePrismBackground";
import { NxsBuddyOrb } from "@/components/NxsBuddyOrb";

const CommandPalette = dynamic(
  () => import("@/components/CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const FeaturedVisualSolutions = dynamic(
  () => import("@/components/FeaturedVisualSolutions").then((m) => m.FeaturedVisualSolutions),
  { ssr: false }
);
const BlueprintBento = dynamic(
  () => import("@/components/BlueprintBento").then((m) => m.BlueprintBento)
);
const FuelCalculatorSection = dynamic(
  () => import("@/components/FuelAndNxsInteractive").then((m) => m.FuelCalculatorSection)
);
const NxsAiSection = dynamic(
  () => import("@/components/FuelAndNxsInteractive").then((m) => m.NxsAiSection)
);

const realPartners = [
  { name: "البحيرة العربية", file: "/partners/partner-1.png", whitebox: false },
  { name: "بيترو بي", file: "/partners/partner-2.png", whitebox: false },
  { name: "هتاف الشمال", file: "/partners/partner-3.png", whitebox: false },
  { name: "تكنو ترايد", file: "/partners/partner-4.png", whitebox: false },
  { name: "MediaHouseEdge", file: "/partners/partner-5.jpeg", whitebox: true },
  { name: "Waveshare", file: "/partners/partner-6.png", whitebox: false },
];

const officialTrustLogos = [
  { name: "تقنية سعودية", file: "/trust/saudi-technology.svg" },
  { name: "هيئة الاتصالات والفضاء والتقنية", file: "/trust/cst.svg" },
  { name: "متصل", file: "/trust/motsl.svg" },
  { name: "المركز السعودي للأعمال", file: "/trust/saudi-business-center.svg" },
  { name: "رؤية السعودية 2030", file: "/trust/vision-2030.svg" },
];

const countryCodes = [
  { iso: "sa", code: "+966", name: "السعودية", sample: "مثال: 551234567" },
  { iso: "ae", code: "+971", name: "الإمارات", sample: "مثال: 501234567" },
  { iso: "eg", code: "+20", name: "مصر", sample: "مثال: 1012345678" },
  { iso: "kw", code: "+965", name: "الكويت", sample: "مثال: 51234567" },
  { iso: "qa", code: "+974", name: "قطر", sample: "مثال: 50123456" },
  { iso: "bh", code: "+973", name: "البحرين", sample: "مثال: 36123456" },
  { iso: "om", code: "+968", name: "عُمان", sample: "مثال: 92123456" },
  { iso: "jo", code: "+962", name: "الأردن", sample: "مثال: 791234567" },
];

export default function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [cmdOpen, setCmdOpen] = useState(false);

  // Lead form state
  const [name, setName] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countryCodes[0]);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement | null>(null);
  const [contact, setContact] = useState("");
  const [service, setService] = useState("أتمتة محطات الوقود");
  const [submitting, setSubmitting] = useState(false);
  const [leadResponse, setLeadResponse] = useState<{
    ok: boolean;
    message?: string;
    error?: string;
  } | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("nnexoris-theme") as "dark" | "light" | null;
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("nnexoris-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(e.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setLeadResponse(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contact: `${selectedCountry.code} ${contact}`.trim(), service }),
      });
      const data = await res.json();
      setLeadResponse(data);
      if (data.ok) {
        setName("");
        setContact("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--fg)] transition-colors duration-300">
      {/* Command Palette (⌘K) */}
      <CommandPalette
        open={cmdOpen}
        onOpenChange={setCmdOpen}
        onToggleTheme={toggleTheme}
        onJump={jumpTo}
      />

      {/* Raycast Floating Glassmorphic Navbar (Exact screenshot structure) */}
      <div className="fixed top-4 inset-x-0 z-40 px-4">
        <header className="max-w-[1140px] mx-auto rounded-2xl border border-[var(--hairline)] bg-[var(--nav-bg)] backdrop-blur-xl px-4 sm:px-5 h-14 flex items-center justify-between gap-4 shadow-[0_14px_45px_-15px_rgba(0,0,0,0.6)]">
          {/* NEXORIS Brand Lockup — Logo on Right, Text on Left, Optically Centered */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 shrink-0 leading-none"
          >
            <img
              src="/brand/favicon-192.png"
              alt="NEXORIS"
              className="w-6 h-6 object-contain trust-svg-adaptive -translate-y-[1.5px]"
            />
            <span
              dir="ltr"
              className="font-sans text-[15px] font-bold tracking-[0.16em] leading-none text-[var(--fg)] translate-y-[1px]"
            >
              NEXORIS
            </span>
          </a>

          {/* Pure Arabic Nav Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="التنقل الرئيسي">
            <a
              href="#store"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              الحلول
            </a>
            <a
              href="#showcase"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              المنظومة
            </a>
            <a
              href="#blueprint-grid"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              البنية الهندسية
            </a>
            <a
              href="#fuel-ops"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              محطات الوقود
            </a>
            <Link
              href="/pricing"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              الباقات
            </Link>
            <a
              href="#nxs-ai"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              <span>مساعد NXS</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
                جديد
              </span>
            </a>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "light"}
              aria-label={theme === "dark" ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--hairline)] bg-[var(--surface)]/80 text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--hairline-strong)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center h-9 px-4 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity shadow-[0_0_26px_-4px_rgba(255,255,255,0.45)]"
            >
              ابدأ مشروعك
            </a>
          </div>
        </header>
      </div>

      <main>
        {/* HERO SECTION — Real-time Interactive Volumetric Blue Prism Canvas */}
        <section className="relative min-h-[92vh] flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden">
          <InteractivePrismBackground theme={theme} />

          <div className="relative z-10 max-w-[820px] mx-auto px-6 text-center flex flex-col items-center">
            {/* Bold Display Headline (Thmanyah Sans Black) */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.22] text-[var(--fg)] drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)] mb-7"
            >
              تقنية تربط أعمالك.
              <br />
              وتدفعها للأمام.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-base sm:text-xl text-[var(--fg)]/80 max-w-xl mx-auto leading-relaxed mb-9"
            >
              نبني الأنظمة، نربط البيانات، ونؤتمت العمليات التشغيلية ومحطات الوقود في المملكة العربية السعودية.
            </motion.p>

            {/* Primary Pill CTA */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="flex flex-col items-center mb-12"
            >
              <a
                href="#contact"
                style={{ boxShadow: "var(--shadow-cta)" }}
                className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] font-bold text-sm hover:scale-[1.02] active:scale-[0.99] transition-all"
              >
                <span>ناقش مشروعك معنا</span>
              </a>
            </motion.div>

            {/* Bottom Floating Announcement Card (Adaptive Dark + Light Glass) */}
            <motion.a
              href="#nxs-ai"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              style={{ boxShadow: "var(--shadow-form)" }}
              className="group relative flex items-center gap-4 px-4 py-3 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/92 backdrop-blur-xl text-right hover:border-[var(--blue-soft-border)] transition-all overflow-hidden"
            >
              {/* Animated glowing blue bottom beam */}
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#60a5fa] to-transparent edge-beam" />
              <NxsBuddyOrb size={42} />
              <div className="pl-2">
                <div className="text-sm font-bold text-[var(--fg)] flex items-center gap-1.5">
                  <span>تعرّف على مساعد NXS الذكي</span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <span>دع الذكاء الاصطناعي يشرح لك الحل الأنسب لمنشأتك</span>
                  <ArrowUpLeft className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.a>
          </div>
        </section>

        {/* Official Saudi Government Trust Bar (Real SVGs pulled from nnexoris.com) */}
        <section className="py-10 border-y border-[var(--hairline)] bg-[var(--surface)]/60">
          <div className="max-w-[1140px] mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-8">
              {officialTrustLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="flex items-center justify-center opacity-75 hover:opacity-100 transition-opacity"
                  title={logo.name}
                >
                  <img
                    src={logo.file}
                    alt={logo.name}
                    className="h-9 sm:h-11 w-auto max-w-[130px] object-contain trust-svg-adaptive"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Command & 5-Icon Dock Showcase (Exact Raycast Desktop Style) */}
        <InteractiveCommandShowcase />

        {/* 2 Signature Animated Visual Cards (AUTOMATION + ENTERPRISE SOFTWARE in Raycast Craft) */}
        <FeaturedVisualSolutions />

        {/* CLERK-STYLE ARCHITECTURAL SOLUTIONS BENTO (Tactile Dark Visual Scenes) */}
        <ClerkSolutionsBento />

        {/* Raycast Architectural Blueprint Bento Grid (FIG_01 - FIG_04) */}
        <BlueprintBento />

        {/* Fuel Station 3D Showcase + Live Node.js Calculator */}
        <FuelCalculatorSection />

        {/* Interactive Sentence Highlight Switcher */}
        <InteractiveSentenceSwitcher />

        {/* Live NXS AI Agent Section (Node.js API) */}
        <NxsAiSection />

        {/* REAL PARTNER LOGOS — Borderless Monochrome Scrolling Marquee (Matches Vision 2030 style) */}
        <section id="partners" className="py-24 border-t border-[var(--hairline)]">
          <div className="max-w-[1120px] mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold leading-[1.35] text-[var(--fg)] mb-5">
                ثقة نبني عليها. ونتائج تُقاس بالأرقام.
              </h2>
              <p className="text-base text-[var(--fg-muted)] leading-relaxed">
                شركاء النجاح الذين يعتمدون على منظومة NEXORIS في تشغيل أعمالهم
              </p>
            </div>

            {/* Borderless Monochrome Infinite Scrolling Partner Logos */}
            <div className="overflow-hidden py-6 marquee-fade-mask">
              <div className="flex items-center gap-16 w-max animate-marquee">
                {[...realPartners, ...realPartners, ...realPartners].map((partner, idx) => (
                  <div
                    key={`${partner.name}-${idx}`}
                    className="shrink-0 flex items-center justify-center h-14 px-2"
                    title={partner.name}
                  >
                    <img
                      src={partner.file}
                      alt={partner.name}
                      className={`h-11 sm:h-12 w-auto max-w-[150px] object-contain transition-opacity duration-300 ${
                        partner.whitebox ? "partner-logo-whitebox-mono" : "partner-logo-mono"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Inline Lead Conversion Section */}
        <section id="contact" className="relative py-24 border-t border-[var(--hairline)]">
          <div className="relative max-w-[1120px] mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--fg)] leading-[1.28] mb-6">
                خطوتك القادمة.
                <br />
                منظومة أكثر ترابطًا.
              </h2>
              <p className="text-[var(--fg-muted)] mb-7 leading-relaxed">
                حدثنا عن مشروعك أو الأنظمة التي تريد ربطها، وسيتواصل معك مهندس حلول خلال ساعتين عمل لتحديد نطاق واضح وخطة تنفيذ عملية.
              </p>

              <div className="space-y-3 text-sm text-[var(--fg-muted)]">
                <a
                  href="tel:+966551521319"
                  className="flex items-center gap-2.5 hover:text-[var(--fg)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span dir="ltr">+966 55 152 1319</span>
                </a>
                <a
                  href="mailto:info@nnexoris.com"
                  className="flex items-center gap-2.5 hover:text-[var(--fg)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>info@nnexoris.com</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleLeadSubmit}
                style={{ boxShadow: "var(--shadow-form)" }}
                className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/95 backdrop-blur-xl p-6 sm:p-8 space-y-4"
              >
                <div className="mb-1">
                  <h3 className="text-lg font-bold text-[var(--fg)]">احجز جلسة اكتشاف مجانية</h3>
                </div>

                <div>
                  <label htmlFor="lead-name" className="block text-xs text-[var(--fg-muted)] mb-1.5">
                    الاسم أو اسم المنشأة
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: مجموعة النخبة للطاقة"
                    className="w-full h-11 px-3.5 rounded-xl border border-[var(--hairline)] bg-[var(--canvas)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] outline-none focus:border-[var(--blue-bright)] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="lead-contact" className="block text-xs text-[var(--fg-muted)] mb-1.5">
                    رقم الجوال (واتساب أو اتصال)
                  </label>
                  <div
                    ref={countryDropdownRef}
                    className="relative flex items-stretch rounded-xl border border-[var(--hairline)] bg-[var(--canvas)] focus-within:border-[var(--blue-bright)] transition-colors"
                  >
                    {/* Custom Raycast-Style Country Code Selector on the RIGHT (RTL Start) */}
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen((v) => !v)}
                      aria-expanded={countryDropdownOpen}
                      aria-label="اختيار كود الدولة"
                      dir="ltr"
                      className="inline-flex items-center gap-2 h-11 px-3.5 border-l border-[var(--hairline)] text-xs font-mono text-[var(--fg)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer shrink-0 rounded-r-xl"
                    >
                      <img
                        src={`/flags/${selectedCountry.iso}.svg`}
                        alt={selectedCountry.name}
                        className="w-5 h-3.5 rounded-[3px] object-cover border border-white/10"
                      />
                      <span>{selectedCountry.code}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[var(--fg-muted)] transition-transform ${
                          countryDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <input
                      id="lead-contact"
                      type="tel"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={selectedCountry.sample}
                      className="flex-1 h-11 px-4 bg-transparent text-sm text-right text-[var(--fg)] placeholder:text-[var(--fg-subtle)] outline-none"
                    />

                    <AnimatePresence>
                      {countryDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.98 }}
                          transition={{ duration: 0.16 }}
                          className="absolute right-0 top-[calc(100%+6px)] z-30 w-56 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)]/98 backdrop-blur-2xl p-1.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]"
                        >
                          {countryCodes.map((c) => {
                            const isSelected = c.iso === selectedCountry.iso;
                            return (
                              <button
                                key={c.iso}
                                type="button"
                                onClick={() => {
                                  setSelectedCountry(c);
                                  setCountryDropdownOpen(false);
                                }}
                                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[var(--blue-soft-bg)] text-[var(--fg)]"
                                    : "text-[var(--fg-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <img
                                    src={`/flags/${c.iso}.svg`}
                                    alt={c.name}
                                    className="w-5 h-3.5 rounded-[3px] object-cover border border-white/10 shrink-0"
                                  />
                                  <span className="font-medium">{c.name}</span>
                                </span>
                                <span className="flex items-center gap-1.5 font-mono text-[11px]" dir="ltr">
                                  <span>{c.code}</span>
                                  {isSelected && <Check className="w-3.5 h-3.5 text-[var(--blue-bright)]" />}
                                </span>
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-service" className="block text-xs text-[var(--fg-muted)] mb-1.5">
                    الحل المطلوب
                  </label>
                  <div className="relative">
                    <select
                      id="lead-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-11 appearance-none pr-4 pl-10 rounded-xl border border-[var(--hairline)] bg-[var(--canvas)] text-sm text-[var(--fg)] outline-none focus:border-[var(--blue-bright)] transition-colors cursor-pointer"
                    >
                      <option value="أتمتة محطات الوقود" className="bg-[#0c0d10] text-white">أتمتة محطات الوقود</option>
                      <option value="تكامل الأنظمة وERP" className="bg-[#0c0d10] text-white">تكامل الأنظمة وERP</option>
                      <option value="تطوير نظام مخصص" className="bg-[#0c0d10] text-white">تطوير نظام أو تطبيق مخصص</option>
                      <option value="أتمتة العمليات والذكاء الاصطناعي" className="bg-[#0c0d10] text-white">أتمتة العمليات والذكاء الاصطناعي</option>
                    </select>
                    <ChevronDown className="pointer-events-none w-4 h-4 text-[var(--fg-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] font-bold text-sm hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري الإرسال...</span>
                    </>
                  ) : (
                    <span>إرسال الطلب ←</span>
                  )}
                </button>

                {leadResponse && (
                  <div
                    className={`p-3.5 rounded-xl text-xs leading-relaxed flex items-start gap-2 ${
                      leadResponse.ok
                        ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                        : "bg-red-500/10 border border-red-500/30 text-red-400"
                    }`}
                  >
                    {leadResponse.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                    <span>{leadResponse.ok ? leadResponse.message : leadResponse.error}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Raycast Horizon Prism Transition — Dark Obsidian Blades in Dark Mode / Clean Crisp Divider in Light Mode */}
      {theme === "dark" && (
        <div className="relative h-32 sm:h-40 w-full overflow-hidden bg-[var(--canvas)] pointer-events-none">
          <div
            className="absolute inset-x-0 bottom-0 h-56 flex items-end justify-center"
            style={{
              maskImage: "radial-gradient(55% 90% at 50% 100%, black 35%, transparent 82%)",
              WebkitMaskImage: "radial-gradient(55% 90% at 50% 100%, black 35%, transparent 82%)",
            }}
          >
            <img
              src="/art/hero-beams-blue.jpg"
              alt=""
              aria-hidden="true"
              className="w-[680px] max-w-full h-full object-cover object-center opacity-85"
            />
          </div>
        </div>
      )}

      {/* Raycast-Exact 5-Column Minimal Footer with Downward Horizon Reflection Glow */}
      <footer className="relative border-t border-[var(--hairline-strong)] bg-[var(--canvas)] pt-16 pb-12 overflow-hidden">
        {/* Soft downward blue reflection cast from the horizon blades */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-44"
          style={{
            background:
              theme === "dark"
                ? "radial-gradient(48% 85% at 50% 0%, rgba(37, 99, 235, 0.16), transparent 78%)"
                : "radial-gradient(48% 85% at 50% 0%, rgba(37, 99, 235, 0.08), transparent 78%)",
          }}
        />

        <div className="relative max-w-[1140px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pb-14 border-b border-[var(--hairline)]">
            <div>
              <h4 className="text-xs font-semibold text-[var(--fg)] mb-4">الحلول</h4>
              <ul className="space-y-2.5 text-xs text-[var(--fg-muted)]">
                <li><a href="#store" className="hover:text-[var(--fg)] transition-colors">أتمتة العمليات</a></li>
                <li><a href="#fuel-ops" className="hover:text-[var(--fg)] transition-colors">أتمتة محطات الوقود</a></li>
                <li><a href="#store" className="hover:text-[var(--fg)] transition-colors">تكامل الأنظمة وERP</a></li>
                <li><a href="#store" className="hover:text-[var(--fg)] transition-colors">تطوير البرمجيات</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[var(--fg)] mb-4">التقنيات</h4>
              <ul className="space-y-2.5 text-xs text-[var(--fg-muted)]">
                <li><a href="#nxs-ai" className="hover:text-[var(--fg)] transition-colors">الذكاء الاصطناعي</a></li>
                <li><a href="#blueprint-grid" className="hover:text-[var(--fg)] transition-colors">إنترنت الأشياء IoT</a></li>
                <li><a href="#store" className="hover:text-[var(--fg)] transition-colors">الحلول السحابية</a></li>
                <li><a href="#showcase" className="hover:text-[var(--fg)] transition-colors">لوحات القيادة BI</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[var(--fg)] mb-4">المنتجات</h4>
              <ul className="space-y-2.5 text-xs text-[var(--fg-muted)]">
                <li><a href="#nxs-ai" className="hover:text-[var(--fg)] transition-colors">مساعد NXS الذكي</a></li>
                <li><a href="#fuel-ops" className="hover:text-[var(--fg)] transition-colors">حاسبة تكلفة المحطة</a></li>
                <li><a href="#showcase" className="hover:text-[var(--fg)] transition-colors">منظومة N NEXORIS OS</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[var(--fg)] mb-4">الشركة</h4>
              <ul className="space-y-2.5 text-xs text-[var(--fg-muted)]">
                <li><a href="#partners" className="hover:text-[var(--fg)] transition-colors">شركاء النجاح</a></li>
                <li><a href="#blueprint-grid" className="hover:text-[var(--fg)] transition-colors">البنية الهندسية</a></li>
                <li><a href="#contact" className="hover:text-[var(--fg)] transition-colors">تواصل معنا</a></li>
                <li><span>سجل تجاري سعودي موثّق</span></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="inline-flex items-center gap-2 mb-4 leading-none">
                <img
                  src="/brand/favicon-192.png"
                  alt="NEXORIS"
                  className="w-5 h-5 object-contain trust-svg-adaptive -translate-y-[1px]"
                />
                <span
                  dir="ltr"
                  className="font-sans text-xs font-bold tracking-[0.16em] leading-none text-[var(--fg)] translate-y-[1px]"
                >
                  NEXORIS
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-[var(--fg-muted)]">
                <li><a href="mailto:info@nnexoris.com" className="hover:text-[var(--fg)] transition-colors">info@nnexoris.com</a></li>
                <li><a href="tel:+966551521319" className="hover:text-[var(--fg)] transition-colors" dir="ltr">+966 55 152 1319</a></li>
                <li><span>مسجّلة لدى CST · رؤية 2030</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--fg-subtle)]">
            <span>© 2026 شركة N NEXORIS (نيكسوريس) لتقنية المعلومات — جميع الحقوق محفوظة.</span>
            <span className="font-mono">SAUDI ARABIA · VISION 2030</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
