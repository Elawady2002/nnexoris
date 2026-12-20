"use client";

import { Fragment, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Moon,
  CheckCircle2,
  PlusCircle,
  Check,
  ChevronDown,
  ArrowDown,
  ShieldCheck,
  Mail,
  Sparkles,
  Building2,
  Rocket,
  Layers,
  Lock,
} from "lucide-react";

type BillingCycle = "yearly" | "monthly";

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
 * Raycast Signature Rosette Checkmark Badge (Adapted to N NEXORIS Electric Blue)
 */
function RosetteBadge({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2l2.3 1.7 2.8-.3 1.1 2.6 2.5 1.3-.3 2.8L22 12l-1.6 1.9.3 2.8-2.5 1.3-1.1 2.6-2.8-.3L12 22l-2.3-1.7-2.8.3-1.1-2.6-2.5-1.3.3-2.8L2 12l1.6-1.9-.3-2.8 2.5-1.3 1.1-2.6 2.8.3L12 2z"
        fill="var(--blue-bright)"
        fillOpacity="0.92"
      />
      <path
        d="M8.8 12.2l2.1 2.1 4.4-4.5"
        stroke="var(--canvas)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface ComparisonRow {
  label: string;
  trial: string;
  basic: string;
  pro: string;
  enterprise: string;
}

interface ComparisonGroup {
  title: string;
  rows: ComparisonRow[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    title: "التجربة والتهيئة",
    rows: [
      { label: "عدد المحطات", trial: "تجربة مبدئية", basic: "حتى 50 محطة", pro: "غير محدود", enterprise: "نطاق مخصص" },
      { label: "عدد المستخدمين", trial: "مدير واحد", basic: "حتى 10 مستخدمين", pro: "غير محدود", enterprise: "حسب الهيكل المؤسسي" },
      { label: "إنشاء حساب شركة واستكشاف الواجهة", trial: "✓", basic: "✓", pro: "✓", enterprise: "تهيئة مؤسسية" },
      { label: "التهيئة الأولية والترحيل", trial: "ذاتية", basic: "إرشادات تشغيل", pro: "مساعدة فنية", enterprise: "خطة تنفيذ كاملة" },
      { label: "الترقية بين الباقات", trial: "✓", basic: "✓", pro: "✓", enterprise: "وفق العقد" },
    ],
  },
  {
    title: "التشغيل والتحكم الميداني",
    rows: [
      { label: "لوحة التشغيل اللحظية لجميع المحطات", trial: "استعراض", basic: "✓", pro: "✓ متقدمة", enterprise: "مركز قيادة مؤسسي" },
      { label: "المضخات والخراطيم", trial: "استعراض", basic: "متابعة", pro: "تحكم وتحليل", enterprise: "ربط مخصص" },
      { label: "الخزانات وقراءات ATG اللحظية", trial: "استعراض", basic: "قراءات أساسية", pro: "تحليل وتنبيهات", enterprise: "تكامل مركزي" },
      { label: "إدارة وتوزيع أسعار الوقود ولوحات الأسعار", trial: "—", basic: "✓ أساسي", pro: "✓ توزيع مركزي", enterprise: "سياسات واعتمادات" },
      { label: "المناوبات والموظفون والعهد والتسويات", trial: "—", basic: "✓", pro: "✓ متقدم", enterprise: "حوكمة مؤسسية" },
      { label: "معايرة الخزانات وتحليل فروقات الوقود", trial: "—", basic: "تقارير أساسية", pro: "✓ تحليل متقدم", enterprise: "تحليلات تنفيذية" },
      { label: "المخزون والتوريدات وإدارة الموردين", trial: "—", basic: "مخزون أساسي", pro: "✓ متقدم ومتكامل", enterprise: "سلاسل توريد مخصصة" },
    ],
  },
  {
    title: "المبيعات والفوترة الإلكترونية ZATCA",
    rows: [
      { label: "فواتير POS والمبيعات والإرجاعات والخصومات", trial: "استعراض", basic: "✓", pro: "✓ متقدم", enterprise: "✓ متعدد الفروع" },
      { label: "ZATCA Phase 2 وEGS مستقلة لكل محطة", trial: "—", basic: "جاهزية بيانات", pro: "✓ ربط كامل", enterprise: "✓ متعدد الشركات" },
      { label: "إدارة Compliance وProduction CSID", trial: "—", basic: "—", pro: "✓ لكل EGS", enterprise: "✓ متعدد الشركات" },
      { label: "Reporting وClearance والفوترة المجمعة", trial: "—", basic: "—", pro: "✓", enterprise: "✓ أحجام مؤسسية" },
      { label: "التقارير المالية والضريبية ولوحات KPI", trial: "—", basic: "تشغيلية ومالية", pro: "✓ تفاعلية متقدمة", enterprise: "لوحات تنفيذية مخصصة" },
      { label: "استيراد وتصدير البيانات والفواتير الجماعية", trial: "—", basic: "تصدير", pro: "✓ استيراد وتصدير", enterprise: "تكامل آلي" },
    ],
  },
  {
    title: "الأجهزة والتكامل API",
    rows: [
      { label: "إدارة الأجهزة والاتصالات وتشخيص الأعطال", trial: "—", basic: "متابعة أساسية", pro: "مركز أجهزة متقدم", enterprise: "مراقبة استباقية" },
      { label: "البروتوكولات وموصلات الأجهزة الميدانية", trial: "—", basic: "قياسي", pro: "مكتبة بروتوكولات", enterprise: "تطوير مخصص" },
      { label: "الربط مع ERP والأنظمة المحاسبية (API)", trial: "—", basic: "—", pro: "واجهات قياسية", enterprise: "تكامل مخصص" },
      { label: "بيئة تكامل واختبار واختبارات القبول", trial: "—", basic: "—", pro: "اختبارات جاهزية", enterprise: "✓ بيئة مستقلة" },
    ],
  },
  {
    title: "الأمان والحوكمة والدعم",
    rows: [
      { label: "الصلاحيات المتقدمة وسجل التدقيق والأمن", trial: "مدير واحد", basic: "صلاحيات تشغيلية", pro: "تدقيق شامل", enterprise: "حوكمة وامتثال موسع" },
      { label: "عزل بيانات الشركات والمحطات", trial: "—", basic: "شركة واحدة", pro: "عزل EGS والمحطات", enterprise: "مجموعات شركات مستقلة" },
      { label: "الدخول الموحد SSO ومسارات الاعتماد", trial: "—", basic: "—", pro: "مسارات متقدمة", enterprise: "✓ حسب بيئة العميل" },
      { label: "النسخ الاحتياطي السحابي وحماية البيانات", trial: "—", basic: "سحابي", pro: "سحابي متقدم", enterprise: "سياسة احتفاظ مخصصة" },
      { label: "مركز الحوادث والتنبيهات والتصعيد", trial: "—", basic: "تنبيهات", pro: "متابعة وتشخيص", enterprise: "مركز عمليات وتصعيد" },
      { label: "تدريب الفرق ومدير النجاح والدعم الفني", trial: "ذاتي", basic: "دعم أساسي", pro: "دعم بأولوية", enterprise: "مدير نجاح وأولوية قصوى" },
    ],
  },
];

const FAQS = [
  {
    q: "هل أقدر أجرّب النظام قبل ما أختار باقة مدفوعة؟",
    a: "نعم بالتأكيد — باقة «جرّب NNEXORIS» مجانية تمامًا (0 ريال) وتتيح لك إنشاء حساب شركة، استكشاف الواجهة الموحدة، وتهيئة بيانات أولية قبل الترقية لأي باقة في أي وقت.",
  },
  {
    q: "وش الفرق الرئيسي بين الباقة الأساسية والاحترافية؟",
    a: "الباقة الأساسية تناسب حتى 50 محطة و10 مستخدمين وتجمع التشغيل والمبيعات والتقارير. أما الاحترافية فتمنحك محطات ومستخدمين غير محدودين، ربط كامل مع ZATCA Phase 2 وEGS مستقلة لكل محطة، معايرة الخزانات وتحليل فروقات الوقود، ودعم فني بأولوية.",
  },
  {
    q: "كم أوفّر عند اختيار الاشتراك السنوي؟",
    a: "الاشتراك السنوي يوفّر حتى 38% مقارنة بالدفع الشهري — في الباقة الأساسية توفّر 798 ريال سنويًا، وفي الباقة الاحترافية توفّر 3,601 ريال سنويًا.",
  },
  {
    q: "هل النظام يدعم الربط مع هيئة الزكاة والضريبة والجمارك (ZATCA Phase 2)؟",
    a: "نعم، الباقة الاحترافية والمؤسسات تدعم الربط الكامل مع ZATCA Phase 2 مع وحدات EGS مستقلة لكل محطة، وإدارة Compliance وProduction CSID، وعمليات Reporting وClearance والفوترة المجمعة.",
  },
  {
    q: "هل يمكن الربط مع أنظمة الـ ERP والمحاسبة الحالية مثل Odoo أو SAP؟",
    a: "نعم، نوفر واجهات API قياسية في الباقة الاحترافية، وتكامل مخصص بالكامل مع Odoo وSAP وZoho وموصلات أجهزة ميدانية مخصصة في باقة المؤسسات.",
  },
  {
    q: "عندي مجموعة شركات أو شبكة محطات كبيرة — كيف أبدأ؟",
    a: "باقة المؤسسات مصممة خصيصًا للشبكات ومجموعات الشركات بعزل كامل للبيانات، دخول موحد SSO، ومدير نجاح مخصص. تواصل مع فريقنا وسنرتب لك نطاق تشغيل وخطة تنفيذ كاملة.",
  },
];

function CellValue({ value }: { value: string }) {
  if (value === "—") {
    return (
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--hairline-strong)]" aria-label="غير مشمول" />
    );
  }
  if (value === "✓") {
    return (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
        <Check className="w-3 h-3 stroke-[2.8]" />
      </span>
    );
  }
  if (value.startsWith("✓ ")) {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-xs text-[var(--fg)] font-medium">
        <Check className="w-3.5 h-3.5 text-[var(--blue-bright)] stroke-[2.6] shrink-0" />
        <span>{value.slice(2)}</span>
      </span>
    );
  }
  return <span className="text-xs text-[var(--fg-muted)]">{value}</span>;
}

export default function PricingPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [billing, setBilling] = useState<BillingCycle>("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--fg)] transition-colors duration-300">
      {/* Shared Raycast Floating Glassmorphic Navbar */}
      <div className="fixed top-4 inset-x-0 z-40 px-4">
        <header className="max-w-[1140px] mx-auto rounded-2xl border border-[var(--hairline)] bg-[var(--nav-bg)] backdrop-blur-xl px-4 sm:px-5 h-14 flex items-center justify-between gap-4 shadow-[0_14px_45px_-15px_rgba(0,0,0,0.45)]">
          {/* NEXORIS Brand Lockup */}
          <Link href="/" className="inline-flex items-center gap-2.5 shrink-0 leading-none">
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
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="التنقل الرئيسي">
            <Link
              href="/#store"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              الحلول
            </Link>
            <Link
              href="/#showcase"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              المنظومة
            </Link>
            <Link
              href="/#blueprint-grid"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              البنية الهندسية
            </Link>
            <Link
              href="/#fuel-ops"
              className="px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              محطات الوقود
            </Link>
            <Link
              href="/pricing"
              className="px-3 py-1.5 rounded-lg text-sm font-semibold text-[var(--fg)] bg-[var(--blue-soft-bg)] border border-[var(--blue-soft-border)] transition-colors"
            >
              الباقات
            </Link>
            <Link
              href="/#nxs-ai"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              <span>مساعد NXS</span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
                جديد
              </span>
            </Link>
          </nav>

          {/* Controls */}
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

            <Link
              href="/#contact"
              className="inline-flex items-center justify-center h-9 px-4 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity"
            >
              ابدأ مشروعك
            </Link>
          </div>
        </header>
      </div>

      {/* Atmospheric Diagonal Electric-Blue Raycast Top Backdrop (Adaptive Dark + Light) */}
      <div className="relative overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
          {theme === "dark" ? (
            <div
              className="w-full h-full opacity-55"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 0%, rgba(37,99,235,0.28), transparent 72%), linear-gradient(128deg, transparent 28%, rgba(37,99,235,0.16) 42%, rgba(96,165,250,0.22) 48%, transparent 56%, rgba(37,99,235,0.14) 66%, transparent 78%)",
              }}
            />
          ) : (
            <div
              className="w-full h-full"
              style={{
                background:
                  "radial-gradient(65% 55% at 50% 0%, rgba(37,99,235,0.06), transparent 70%)",
              }}
            />
          )}
        </div>

        <main className="relative z-10 max-w-[1160px] mx-auto px-6">
          {/* Hero Header & Raycast Pill Billing Toggle */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.28] text-[var(--fg)] mb-5"
            >
              حياك الله، وش ودك تشغّل؟
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed mb-9"
            >
              سواء عندك محطة أو شبكة كاملة، اختر اللي يناسب شغلك وخلّ الباقي علينا. وتقدر تبدّل بين الشهري والسنوي بكل سهولة.
            </motion.p>

            {/* Exact Raycast Centered Pill Billing Switcher */}
            <div
              role="tablist"
              aria-label="دورة الفوترة"
              className="inline-flex items-center p-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 backdrop-blur-xl shadow-sm"
            >
              <button
                type="button"
                role="tab"
                aria-selected={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                className={`relative px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  billing === "monthly" ? "text-[var(--fg)]" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {billing === "monthly" && (
                  <motion.span
                    layoutId="billing-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] shadow-sm"
                  />
                )}
                <span className="relative z-10">شهري</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={billing === "yearly"}
                onClick={() => setBilling("yearly")}
                className={`relative inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  billing === "yearly" ? "text-[var(--fg)]" : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {billing === "yearly" && (
                  <motion.span
                    layoutId="billing-pill-bg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--surface-elevated)] border border-[var(--hairline-strong)] shadow-sm"
                  />
                )}
                <span className="relative z-10">سنوي</span>
                <span className="relative z-10 px-2 py-0.5 rounded-full bg-[var(--cta-bg)] text-[var(--cta-fg)] text-[10.5px] font-bold">
                  وفّر حتى 38%
                </span>
              </button>
            </div>
          </div>

          {/* 3-COLUMN RAYCAST PRICING CARDS (Center Card Elevated Higher + Blue Rosette Badge) */}
          <div className="grid lg:grid-cols-3 gap-5 items-stretch lg:items-end mb-10">
            {/* CARD 1 (RTL Right): جرّب NNEXORIS */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-7 flex flex-col justify-between h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--fg-muted)]">
                    تجريبي · ودك تجرّب؟
                  </span>
                  <Rocket className="w-4 h-4 text-[var(--fg-subtle)]" />
                </div>

                <h2 className="text-2xl font-bold text-[var(--fg)] mb-2">جرّب NNEXORIS</h2>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed mb-7 min-h-[42px]">
                  خذ لك جولة وتعرّف على النظام قبل اختيار باقتك.
                </p>

                {/* Price */}
                <div className="mb-7 pb-6 border-b border-[var(--hairline)]">
                  <div className="flex items-baseline gap-2">
                    <span className="inline-flex items-center gap-1.5 text-4xl font-black text-[var(--fg)] tabular-nums" dir="ltr">
                      <SaudiRiyalIcon className="w-5 h-5 text-[var(--fg-muted)]" />
                      0
                    </span>
                    <span className="text-xs text-[var(--fg-muted)]">مرة وحدة للتجربة</span>
                  </div>
                  <div className="h-5 mt-1.5 text-[11px] text-[var(--fg-subtle)]">
                    بدون بطاقة ائتمان · تفعيل فوري
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 text-[13px] text-[var(--fg)] mb-8">
                  {[
                    "إنشاء حساب شركة",
                    "استكشاف الواجهة الموحدة",
                    "تهيئة أولية للبيانات",
                    "ترقية سهلة لأي خطة في أي وقت",
                    "لوحة تشغيل تجريبية للمضخات والخزانات",
                    "استعراض نقاط البيع POS والمبيعات",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--fg-subtle)] shrink-0 mt-0.5" />
                      <span className="text-[var(--fg-muted)]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/#contact"
                className="shrink-0 w-full h-11 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] text-[var(--fg)] text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                يلا نبدأ التجربة
              </Link>
            </motion.div>

            {/* CARD 2 (CENTER — ELEVATED RAYCAST HERO CARD): الاحترافية */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              style={{ boxShadow: "var(--shadow-elevated)" }}
              className="relative lg:-mt-6 rounded-2xl border border-[var(--blue-soft-border)] bg-[var(--surface)] p-7 sm:p-8 flex flex-col justify-between h-full overflow-hidden"
            >
              {/* Top subtle electric blue stage glow */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-44"
                style={{
                  background:
                    "radial-gradient(75% 85% at 50% 0%, var(--blue-soft-bg), transparent 78%)",
                }}
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--blue-bright)] to-transparent" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
                    <Sparkles className="w-3 h-3" />
                    الأكثر قيمة · تشغيل على أصوله
                  </span>
                  <RosetteBadge className="w-7 h-7" />
                </div>

                <h2 className="text-2xl font-bold text-[var(--fg)] mb-2">الاحترافية</h2>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed mb-7 min-h-[42px]">
                  تشغيل متقدم وربط كامل وفوترة إلكترونية مضبوطة.
                </p>

                {/* Animated Price Switch */}
                <div className="mb-7 pb-6 border-b border-[var(--hairline)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={billing}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span
                          className="inline-flex items-center gap-1.5 text-4xl font-black text-[var(--fg)] tabular-nums"
                          dir="ltr"
                        >
                          <SaudiRiyalIcon className="w-5 h-5 text-[var(--blue-bright)]" />
                          {billing === "yearly" ? "5,999" : "800"}
                        </span>
                        <span className="text-xs text-[var(--fg-muted)]">
                          {billing === "yearly" ? "سنويًا" : "شهريًا"}
                        </span>
                        {billing === "yearly" && (
                          <span className="text-xs text-[var(--fg-subtle)] line-through tabular-nums mr-1" dir="ltr">
                            9,600
                          </span>
                        )}
                      </div>
                      <div className="h-5 mt-1.5 text-[11.5px] font-semibold">
                        {billing === "yearly" ? (
                          <span className="text-emerald-500">توفّر 3,601 ريال سعودي سنويًا</span>
                        ) : (
                          <span className="text-[var(--fg-muted)]">تُفوتر شهريًا · بدّل للسنوي ووفّر 38%</span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Inheritance Header + Features */}
                <ul className="space-y-3 text-[13px] mb-8">
                  <li className="flex items-center gap-2.5 font-semibold text-[var(--fg)]">
                    <PlusCircle className="w-4 h-4 text-[var(--blue-bright)] shrink-0" />
                    <span>كل اللي في الأساسية وزيادة</span>
                  </li>
                  {[
                    { text: "محطات ووحدات تشغيل غير محدودة", badge: "غير محدود" },
                    { text: "ZATCA Phase 2 وEGS مستقلة لكل محطة", badge: "معتمد" },
                    { text: "مراقبة ATG وتحليل المخزون اللحظي" },
                    { text: "توزيع أسعار الوقود مركزيًا مع سجل الاعتماد" },
                    { text: "Reporting وClearance والفواتير المجمعة" },
                    { text: "معايرة الخزانات وتحليل فروقات الوقود" },
                    { text: "إدارة الأجهزة والبروتوكولات وتشخيص الأعطال" },
                    { text: "لوحات تحليل تفاعلية وصلاحيات وتدقيق شامل" },
                    { text: "دعم فني بأولوية واستجابة أسرع" },
                  ].map((item) => (
                    <li key={item.text} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--blue-bright)] shrink-0 mt-0.5" />
                      <span className="text-[var(--fg)]/90 flex-1">
                        {item.text}
                        {item.badge && (
                          <span className="mr-1.5 inline-block text-[10px] font-semibold px-1.5 py-0.2 rounded-full border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
                            {item.badge}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/#contact"
                style={{ boxShadow: "var(--shadow-cta)" }}
                className="shrink-0 relative z-10 w-full h-11 rounded-xl bg-[var(--cta-bg)] text-[var(--cta-fg)] hover:opacity-90 text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity"
              >
                <RosetteBadge className="w-4 h-4" />
                <span>أبي الاحترافية</span>
              </Link>
            </motion.div>

            {/* CARD 3 (RTL Left): الأساسية */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="relative rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] p-7 flex flex-col justify-between h-full shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] text-[var(--fg-muted)]">
                    بداية مرتبة
                  </span>
                  <Layers className="w-4 h-4 text-[var(--fg-subtle)]" />
                </div>

                <h2 className="text-2xl font-bold text-[var(--fg)] mb-2">الأساسية</h2>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed mb-7 min-h-[42px]">
                  تشغيل المحطات والمبيعات والتقارير في مكان واحد.
                </p>

                {/* Animated Price Switch */}
                <div className="mb-7 pb-6 border-b border-[var(--hairline)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={billing}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22 }}
                    >
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span
                          className="inline-flex items-center gap-1.5 text-4xl font-black text-[var(--fg)] tabular-nums"
                          dir="ltr"
                        >
                          <SaudiRiyalIcon className="w-5 h-5 text-[var(--fg-muted)]" />
                          {billing === "yearly" ? "3,990" : "399"}
                        </span>
                        <span className="text-xs text-[var(--fg-muted)]">
                          {billing === "yearly" ? "سنويًا" : "شهريًا"}
                        </span>
                        {billing === "yearly" && (
                          <span className="text-xs text-[var(--fg-subtle)] line-through tabular-nums mr-1" dir="ltr">
                            4,788
                          </span>
                        )}
                      </div>
                      <div className="h-5 mt-1.5 text-[11.5px] font-semibold">
                        {billing === "yearly" ? (
                          <span className="text-emerald-500">توفّر 798 ريال سعودي سنويًا</span>
                        ) : (
                          <span className="text-[var(--fg-muted)]">تُفوتر شهريًا · بدّل للسنوي ووفّر</span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Features */}
                <ul className="space-y-3 text-[13px] mb-8">
                  {[
                    "حتى 50 محطة ضمن حساب الشركة",
                    "حتى 10 مستخدمين بصلاحيات منفصلة",
                    "لوحة تشغيل لحظية للمحطات والمضخات",
                    "إدارة المناوبات والموظفين والعهد",
                    "المبيعات وPOS والفواتير والإرجاعات",
                    "إدارة أسعار الوقود ولوحات الأسعار",
                    "تقارير المبيعات والضريبة والمخزون الأساسي",
                    "تنبيهات الأعطال ونسخ احتياطي سحابي",
                    "دعم فني عبر القنوات الأساسية",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--blue-bright)]/80 shrink-0 mt-0.5" />
                      <span className="text-[var(--fg-muted)]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/#contact"
                className="shrink-0 w-full h-11 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] text-[var(--fg)] text-sm font-bold inline-flex items-center justify-center transition-colors"
              >
                هذي تناسبني
              </Link>
            </motion.div>
          </div>

          {/* Centered Anchor Link: Compare all features ↓ (Raycast Exact) */}
          <div className="text-center mb-14">
            <a
              href="#compare"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
            >
              <span>قارن جميع المميزات</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* FULL-WIDTH 2-PANE ENTERPRISE CALLOUT CARD (Exact Raycast for Enterprise Layout) */}
          <section className="mb-24">
            <div className="rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] overflow-hidden shadow-[0_24px_65px_-28px_rgba(15,23,42,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="grid lg:grid-cols-12">
                {/* Right Pane (RTL): Enterprise Governance & Integration Controls */}
                <div className="lg:col-span-8 p-7 sm:p-9 border-b lg:border-b-0 lg:border-l border-[var(--hairline)]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)] flex items-center justify-center">
                        <Building2 className="w-4.5 h-4.5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-[var(--fg)]">المؤسسات — شبكتك كبيرة؟</h3>
                        <p className="text-xs text-[var(--fg-muted)]">
                          حل مخصص للشبكات ومجموعات الشركات والحوكمة المتقدمة.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--fg-muted)]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[var(--blue-bright)]" />
                        ZATCA متعدد الشركات
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full border border-[var(--hairline)] bg-[var(--surface-elevated)] text-[var(--fg-muted)]">
                        <Lock className="w-3.5 h-3.5 text-[var(--blue-bright)]" />
                        عزل كامل للبيانات
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--fg)] mb-6 mt-5">
                    <PlusCircle className="w-4 h-4 text-[var(--blue-bright)]" />
                    <span>كل اللي في الاحترافية وأكثر</span>
                  </div>

                  {/* Two Sub-Columns (Exact Raycast Enterprise Structure) */}
                  <div className="grid sm:grid-cols-2 gap-6 text-[13px]">
                    <div>
                      <h4 className="text-xs font-bold text-[var(--fg)] mb-3">الحوكمة والأمان المؤسسي</h4>
                      <ul className="space-y-2.5 text-[var(--fg-muted)]">
                        {[
                          "إدارة مجموعات شركات وشبكات محطات كبيرة",
                          "دخول موحد SSO وسياسات أمن مؤسسية",
                          "عزل كامل للبيانات والاعتمادات بين الشركات",
                          "حوكمة صلاحيات ومسارات اعتماد مخصصة",
                          "سجل تدقيق وأمن وامتثال موسع",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--blue-bright)] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[var(--fg)] mb-3">التكامل والتشغيل الميداني</h4>
                      <ul className="space-y-2.5 text-[var(--fg-muted)]">
                        {[
                          "تكامل API مع ERP والمحاسبة والطرف الثالث",
                          "تطوير موصلات وبروتوكولات حسب الأجهزة",
                          "بيئة تكامل واختبار قبل النشر وترحيل كامل",
                          "تدريب فرق الإدارة والتشغيل ومركز قيادة تنفيذي",
                          "مدير نجاح مخصص وأولوية قصوى للحالات الحرجة",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--blue-bright)] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Left Pane (RTL): Custom Pricing CTA */}
                <div className="lg:col-span-4 p-7 sm:p-9 ray-dots flex flex-col items-center justify-center text-center">
                  <div className="text-2xl font-black text-[var(--fg)] mb-2">نفصّله على احتياجك</div>
                  <p className="text-xs text-[var(--fg-muted)] mb-6 max-w-[220px] leading-relaxed">
                    بحسب شبكتك وطريقة تشغيلك — كلّمنا ونرتّب لك النطاق المناسب.
                  </p>
                  <Link
                    href="/#contact"
                    className="w-full max-w-[240px] h-11 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] text-[var(--fg)] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[var(--blue-bright)]" />
                    <span>تواصل مع خدمة العملاء</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* FULL FEATURE COMPARISON TABLE (Raycast Exact Grid + Real N NEXORIS Matrix) */}
          <section id="compare" className="mb-24 scroll-mt-24">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.3] text-[var(--fg)] mb-4">
                وش الفرق بين الباقات؟
              </h2>
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                جمعنا لك كل خدمة موجودة في الباقات داخل المقارنة، عشان تشوف وش يجيك بالضبط. وإذا بخاطرك شيء خاص، قل لنا وش ودك وفريقنا يضبطه لك.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface)] overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-right">
                <thead>
                  <tr className="border-b border-[var(--hairline-strong)] bg-[var(--surface-elevated)]/65">
                    <th className="py-4 px-5 text-xs font-bold text-[var(--fg-muted)] w-[34%]">القدرة والخدمة</th>
                    <th className="py-4 px-4 text-xs font-bold text-[var(--fg)] text-center w-[16%]">التجربة</th>
                    <th className="py-4 px-4 text-xs font-bold text-[var(--fg)] text-center w-[16%]">الأساسية</th>
                    <th className="py-4 px-4 text-xs font-bold text-[var(--blue-bright)] text-center w-[17%] bg-[var(--blue-soft-bg)]/45">
                      <span className="inline-flex items-center justify-center gap-1.5">
                        <RosetteBadge className="w-4 h-4" />
                        <span>الاحترافية</span>
                      </span>
                    </th>
                    <th className="py-4 px-4 text-xs font-bold text-[var(--fg)] text-center w-[17%]">المؤسسات</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_GROUPS.map((group) => (
                    <Fragment key={group.title}>
                      <tr className="border-y border-[var(--hairline)] bg-[var(--canvas)]/60">
                        <td colSpan={5} className="py-3 px-5 text-xs font-bold text-[var(--fg)] tracking-wide">
                          {group.title}
                        </td>
                      </tr>
                      {group.rows.map((row) => (
                        <tr
                          key={row.label}
                          className="border-b border-[var(--hairline)] hover:bg-[var(--surface-hover)] transition-colors"
                        >
                          <td className="py-3.5 px-5 text-xs sm:text-[13px] text-[var(--fg)] font-medium">
                            {row.label}
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <CellValue value={row.trial} />
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <CellValue value={row.basic} />
                          </td>
                          <td className="py-3.5 px-4 text-center bg-[var(--blue-soft-bg)]/25">
                            <CellValue value={row.pro} />
                          </td>
                          <td className="py-3.5 px-4 text-center">
                            <CellValue value={row.enterprise} />
                          </td>
                        </tr>
                      ))}
                    </Fragment>
                  ))}

                  {/* Bottom Summary & CTA Row (Raycast Exact) */}
                  <tr className="bg-[var(--surface-elevated)]/45">
                    <td className="py-5 px-5 text-xs font-bold text-[var(--fg-muted)]">
                      اختر باقتك المناسبة
                    </td>
                    <td className="py-5 px-3 text-center">
                      <Link
                        href="/#contact"
                        className="inline-flex items-center justify-center h-9 px-3.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-bold text-[var(--fg)] transition-colors"
                      >
                        ابدأ التجربة
                      </Link>
                    </td>
                    <td className="py-5 px-3 text-center">
                      <Link
                        href="/#contact"
                        className="inline-flex items-center justify-center h-9 px-3.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-bold text-[var(--fg)] transition-colors"
                      >
                        اختر الأساسية
                      </Link>
                    </td>
                    <td className="py-5 px-3 text-center bg-[var(--blue-soft-bg)]/35">
                      <Link
                        href="/#contact"
                        className="inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[var(--cta-bg)] text-[var(--cta-fg)] hover:opacity-90 text-xs font-bold transition-opacity"
                      >
                        اختر الاحترافية
                      </Link>
                    </td>
                    <td className="py-5 px-3 text-center">
                      <Link
                        href="/#contact"
                        className="inline-flex items-center justify-center h-9 px-3.5 rounded-lg border border-[var(--hairline-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-bold text-[var(--fg)] transition-colors"
                      >
                        تواصل معنا
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* REAL NNEXORIS TRUST STRIP */}
          <section className="mb-24">
            <div className="grid md:grid-cols-3 border border-[var(--hairline)] rounded-2xl overflow-hidden bg-[var(--surface)]">
              {[
                { title: "كل شغلك بمكان واحد", desc: "مضخاتك وخزاناتك وأسعارك ومبيعاتك قدامك لحظيًا." },
                { title: "فوترة مضبوطة", desc: "ربط ZATCA Phase 2 مع وحدات EGS مستقلة لكل محطة." },
                { title: "أمان تعتمد عليه", desc: "صلاحيات واضحة وتدقيق وفصل كامل لبيانات الشركات." },
              ].map((item, idx) => (
                <div
                  key={item.title}
                  className={`p-7 ${idx < 2 ? "border-b md:border-b-0 md:border-l border-[var(--hairline)]" : ""}`}
                >
                  <div className="w-2 h-2 rounded-full bg-[var(--blue-bright)] mb-4" />
                  <h3 className="text-base font-bold text-[var(--fg)] mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* RAYCAST-STYLE FAQ ACCORDION */}
          <section className="max-w-[780px] mx-auto mb-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-[var(--fg)] mb-3">الأسئلة الشائعة</h2>
              <p className="text-sm text-[var(--fg-muted)]">
                عندك استفسار؟ جمعنا لك إجابات أوضح الأسئلة عن الباقات والتشغيل.
              </p>
            </div>

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-right py-1.5 cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-bold text-[var(--fg)] group-hover:text-[var(--blue-bright)] transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--fg-muted)] shrink-0 transition-transform duration-250 ${
                          isOpen ? "rotate-180 text-[var(--blue-bright)]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2.5 pb-1 text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      {/* Horizon Prism Divider — Obsidian Blades in Dark Mode / Clean Hairline in Light Mode */}
      {theme === "dark" && (
        <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[var(--canvas)] pointer-events-none">
          <div
            className="absolute inset-x-0 bottom-0 h-52 flex items-end justify-center"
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

      <footer className="relative border-t border-[var(--hairline-strong)] bg-[var(--canvas)] py-10">
        <div className="max-w-[1140px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--fg-muted)]">
          <div className="inline-flex items-center gap-2">
            <img
              src="/brand/favicon-192.png"
              alt="NEXORIS"
              className="w-5 h-5 object-contain trust-svg-adaptive"
            />
            <span>© 2026 شركة N NEXORIS (نيكسوريس) لتقنية المعلومات — جميع الحقوق محفوظة.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[var(--fg)] transition-colors">الرئيسية</Link>
            <Link href="/#contact" className="hover:text-[var(--fg)] transition-colors">تواصل معنا</Link>
            <span className="font-mono text-[var(--fg-subtle)]">SAUDI ARABIA · VISION 2030</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
