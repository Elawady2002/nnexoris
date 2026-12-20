"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  FileText,
  Layers,
  GitBranch,
  ArrowLeft,
} from "lucide-react";

const stages = [
  {
    id: "discover",
    label: "نفهم احتياجك",
    icon: Compass,
    busX: 875,
    path: "M 875 10 L 875 122",
    foundationIdx: 0,
  },
  {
    id: "design",
    label: "نصمم الحل",
    icon: FileText,
    busX: 625,
    path: "M 625 10 L 625 46 Q 625 66 645 66 L 855 66 Q 875 66 875 86 L 875 122",
    foundationIdx: 0,
  },
  {
    id: "build",
    label: "نبني ونربط",
    icon: Layers,
    busX: 375,
    path: "M 375 10 L 375 46 Q 375 66 395 66 L 855 66 Q 875 66 875 86 L 875 122",
    foundationIdx: 1,
  },
  {
    id: "launch",
    label: "نطلق ونتابع",
    icon: GitBranch,
    busX: 125,
    path: "M 125 10 L 125 46 Q 125 66 145 66 L 855 66 Q 875 66 875 86 L 875 122",
    foundationIdx: 2,
  },
];

const foundationColumns = [
  {
    badge: "أساس",
    title: "نبدأ من واقع التشغيل",
    desc: "نحلل أنظمتك الحالية ونقاط الاختناق ومسارات فريقك اليومية قبل كتابة سطر كود واحد، بنطاق وتكلفة واضحة.",
  },
  {
    badge: null,
    title: "تكامل مع ما تملكه",
    desc: "نربط أنظمة ERP ونقاط البيع ومضخات الوقود وحساسات الخزانات عبر APIs آمنة دون إجبارك على استبدال برامجك.",
  },
  {
    badge: null,
    title: "شريك بعد الإطلاق",
    desc: "أمان وصلاحيات RBAC من اليوم الأول، تدريب كامل لفريقك، ودعم وتوسّع مستمر مع نمو فروعك.",
  },
];

const sentences = [
  {
    id: "s1",
    phrase: "تربط مضخات وخزانات محطات الوقود.",
    detail: "قراءة لحظية لمستوى كل خزان وكل عملية تعبئة مع كشف فوري لأي فاقد أو انخفاض مخزون.",
    image: "/illustrations/story-fuel.webp",
    alt: "شخصية مهندس تشغيل يتحكم في مضخات وخزانات محطات الوقود",
  },
  {
    id: "s2",
    phrase: "توحّد أنظمة ERP ونقاط البيع تلقائيًا.",
    detail: "لا مزيد من الإدخال اليدوي المكرر — المبيعات والمخزون والقيود المحاسبية تتزامن لحظيًا عبر APIs.",
    image: "/illustrations/story-erp.webp",
    alt: "شخصية مدير عمليات يربط أنظمة ERP ونقاط البيع بتناغم",
  },
  {
    id: "s3",
    phrase: "تبني أنظمة وتطبيقات مخصصة على مقاس منشأتك.",
    detail: "بدل التنازل لقوالب جاهزة، نصمم برمجيات وتطبيقات جوال تخدم مسارات عملك الحقيقية بدقة.",
    image: "/illustrations/story-custom.webp",
    alt: "شخصية مصمم ومطور يبني تطبيقات ولوحات تحكم مخصصة",
  },
  {
    id: "s4",
    phrase: "تُشغّل مساعد NXS الذكي على مدار الساعة.",
    detail: "مساعد ذكي يجيب عن استفسارات فريقك وعملائك ويساعد الإدارة في اتخاذ قرارات أسرع.",
    image: "/illustrations/story-ai.webp",
    alt: "شخصية صاحب منشأة يعمل بهدوء بينما مساعد NXS الذكي يدير المهام",
  },
];

/**
 * Linear-Exact Shared Foundation & 4-Stage Curved Bus Architecture
 * Replaces the generic desktop dashboard with NEXORIS's real 4-stage delivery methodology.
 */
export function InteractiveCommandShowcase() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = stages[activeStageIdx];

  return (
    <section id="showcase" className="py-24 sm:py-28">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Linear-Exact Two-Tone Editorial Heading */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-2xl sm:text-4xl font-bold leading-[1.35] text-[var(--fg)] mb-1">
            ابنِ على أساس تقني موحّد.
          </h2>
          <p className="text-2xl sm:text-4xl font-semibold leading-[1.35] text-[var(--fg-muted)]">
            منهجية واضحة من 4 مراحل — من التحليل إلى التشغيل.
          </p>
        </div>

        {/* 4 Minimal Hairline Stage Boxes Connected Horizontally by Subtle Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-7 relative">
          {stages.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeStageIdx;
            return (
              <div key={stage.id} className="relative flex items-center">
                <button
                  type="button"
                  onMouseEnter={() => setActiveStageIdx(idx)}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`w-full h-16 px-5 rounded-xl border flex items-center gap-3 text-right transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-[var(--blue-soft-border)] bg-[var(--surface)] text-[var(--fg)] shadow-[0_0_28px_-10px_rgba(96,165,250,0.45)]"
                      : "border-[var(--hairline)] bg-[var(--canvas)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--hairline-strong)]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? "text-[var(--blue-bright)]" : "text-[var(--fg-subtle)]"
                    }`}
                  />
                  <span className="text-sm font-semibold">{stage.label}</span>
                </button>

                {/* Thin RTL Connector Arrow Between Boxes (Desktop) */}
                {idx < stages.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center absolute -left-[22px] top-1/2 -translate-y-1/2 text-[var(--fg-subtle)] pointer-events-none">
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Exact Linear Curved 1px Orthogonal Bus Tree SVG (Desktop) */}
        <div className="hidden lg:block w-full h-[132px] relative select-none" aria-hidden="true">
          <svg
            viewBox="0 0 1000 132"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            {/* Base 1px Hairline Paths from All 4 Stages */}
            {stages.map((st, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <g key={st.id}>
                  <path
                    d={st.path}
                    stroke={isActive ? "rgba(96, 165, 250, 0.72)" : "var(--hairline-strong)"}
                    strokeWidth={isActive ? "1.4" : "1"}
                    className="transition-colors duration-300"
                  />
                  {/* Tiny upward arrow under each stage box */}
                  <path
                    d={`M ${st.busX - 3.5} 15 L ${st.busX} 9 L ${st.busX + 3.5} 15`}
                    fill={isActive ? "#60a5fa" : "var(--fg-subtle)"}
                  />
                </g>
              );
            })}

            {/* Downward arrowhead pointing into the 3-column foundation below */}
            <path d="M 871.5 117 L 875 124 L 878.5 117" fill="#60a5fa" />

            {/* Subtle Traveling Light Pulse on Active Stage Path */}
            <circle r="2.6" fill="#60a5fa">
              <animateMotion
                key={activeStage.id}
                dur="1.8s"
                repeatCount="indefinite"
                path={activeStage.path}
              />
            </circle>
          </svg>
        </div>

        {/* 3-Column Shared Foundation Grid Underneath (Exact Linear 1px Hairline Cards) */}
        <div className="mt-6 lg:mt-0 grid md:grid-cols-3 border border-[var(--hairline)] rounded-2xl overflow-hidden bg-[var(--surface)]/65">
          {foundationColumns.map((col, idx) => {
            const isHighlighted = activeStage.foundationIdx === idx;
            return (
              <div
                key={col.title}
                className={`p-7 sm:p-8 transition-colors duration-300 ${
                  idx < 2 ? "border-b md:border-b-0 md:border-l border-[var(--hairline)]" : ""
                } ${isHighlighted ? "bg-[var(--surface)]" : ""}`}
              >
                <div className="h-7 mb-4 flex items-center">
                  {col.badge ? (
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md border border-[var(--blue-soft-border)] bg-[var(--blue-soft-bg)] text-[var(--blue-bright)]">
                      {col.badge}
                    </span>
                  ) : (
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isHighlighted ? "bg-[var(--blue-bright)] shadow-[0_0_10px_#60a5fa]" : "bg-[var(--hairline-strong)]"
                      }`}
                    />
                  )}
                </div>

                <h3 className="text-lg font-bold text-[var(--fg)] mb-3">{col.title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{col.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Typewriter Erase-and-Retype Hook:
 * Rapidly erases the previous Arabic sentence, then types the new sentence character-by-character.
 */
function useTypewriterPhrase(target: string) {
  const [displayed, setDisplayed] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    currentRef.current = displayed;
  }, [displayed]);

  useEffect(() => {
    if (currentRef.current === target) return;

    let cancelled = false;
    let phase: "erasing" | "typing" = currentRef.current.length > 0 ? "erasing" : "typing";
    let text = currentRef.current;

    const tick = () => {
      if (cancelled) return;

      if (phase === "erasing") {
        // Erase 2 chars per tick so switching feels crisp and responsive on scroll
        text = text.slice(0, Math.max(0, text.length - 2));
        setDisplayed(text);
        if (text.length === 0) {
          phase = "typing";
          timer = window.setTimeout(tick, 65);
        } else {
          timer = window.setTimeout(tick, 14);
        }
      } else {
        const nextLen = text.length + 1;
        text = target.slice(0, nextLen);
        setDisplayed(text);
        if (nextLen < target.length) {
          timer = window.setTimeout(tick, 22);
        }
      }
    };

    let timer = window.setTimeout(tick, 16);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [target]);

  return displayed;
}

/**
 * True Step-by-Step Scroll-Locked Storytelling Section:
 * Locks smoothly in viewport while stepping 1-by-1 through all 4 sentences
 * (Typewriter Erase/Retype + Borderless Transparent Character Illustrations),
 * then releases cleanly downward into NXS AI once step 4 completes.
 */
export function InteractiveSentenceSwitcher() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const lastStepTimeRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    const COOLDOWN_MS = 650;
    let isLocked = false;

    const handleWheel = (e: WheelEvent) => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const goingDown = e.deltaY > 6;
      const goingUp = e.deltaY < -6;
      if (!goingDown && !goingUp) return;

      // Determine whether the story section should hold the viewport
      const atSectionTop = Math.abs(rect.top) <= 12;
      const enteringDown = goingDown && rect.top <= 85 && rect.top >= -140 && activeIdxRef.current < sentences.length - 1;
      const enteringUp = goingUp && rect.top >= -85 && rect.top <= 140 && activeIdxRef.current > 0;
      const shouldLock = isLocked
        ? (goingDown && activeIdxRef.current < sentences.length - 1) ||
          (goingUp && activeIdxRef.current > 0)
        : enteringDown || enteringUp;

      if (!shouldLock) {
        isLocked = false;
        return;
      }

      // Freeze page completely — zero vertical bounce or jitter
      e.preventDefault();
      e.stopPropagation();

      if (!isLocked) {
        isLocked = true;
        if (!atSectionTop) {
          // Single instant lock snap on entry (never smooth-scrolling repeatedly during wheel)
          window.scrollTo({ top: Math.round(window.scrollY + rect.top), behavior: "instant" as ScrollBehavior });
        }
        // Reset cooldown right on lock entry so first scroll gesture immediately triggers or waits cleanly
        const now = Date.now();
        if (now - lastStepTimeRef.current >= COOLDOWN_MS) {
          lastStepTimeRef.current = now;
          if (goingDown && activeIdxRef.current < sentences.length - 1) {
            setActiveIdx((prev) => Math.min(sentences.length - 1, prev + 1));
          } else if (goingUp && activeIdxRef.current > 0) {
            setActiveIdx((prev) => Math.max(0, prev - 1));
          }
        }
        return;
      }

      const now = Date.now();
      if (now - lastStepTimeRef.current < COOLDOWN_MS) return;

      lastStepTimeRef.current = now;
      if (goingDown && activeIdxRef.current < sentences.length - 1) {
        setActiveIdx((prev) => Math.min(sentences.length - 1, prev + 1));
      } else if (goingUp && activeIdxRef.current > 0) {
        setActiveIdx((prev) => Math.max(0, prev - 1));
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const el = sectionRef.current;
      if (!el || touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - currentY;
      if (Math.abs(deltaY) < 28) return;

      const rect = el.getBoundingClientRect();
      const goingDown = deltaY > 0;
      const goingUp = deltaY < 0;

      const isInZone =
        (goingDown && rect.top <= 70 && rect.top >= -200 && activeIdxRef.current < sentences.length - 1) ||
        (goingUp && rect.top >= -70 && rect.top <= 200 && activeIdxRef.current > 0);

      if (!isInZone) return;

      e.preventDefault();
      const now = Date.now();
      if (now - lastStepTimeRef.current < COOLDOWN_MS) return;
      lastStepTimeRef.current = now;
      touchStartYRef.current = currentY;

      if (goingDown) {
        setActiveIdx((prev) => Math.min(sentences.length - 1, prev + 1));
      } else {
        setActiveIdx((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  const active = sentences[activeIdx];
  const typedPhrase = useTypewriterPhrase(active.phrase);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center border-t border-[var(--hairline)] py-20 overflow-x-clip"
    >
      <div className="w-full max-w-[1140px] mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Right Column (RTL): Single Typewriter Headline + Description (Zero Dots/Clutter) */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="min-h-[120px] sm:min-h-[150px] flex items-start">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.35] text-[var(--fg)]">
              <span>{typedPhrase}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[3px] h-[0.88em] bg-[#3b82f6] rounded-full mr-1.5 align-middle"
              />
            </h2>
          </div>

          <div className="min-h-[72px] mt-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg text-[var(--fg-muted)] leading-relaxed max-w-xl"
              >
                {active.detail}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Left Column (RTL): Pure Borderless Transparent Character Illustration (Zero Container / Zero Background) */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div className="relative h-[340px] sm:h-[440px] w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.alt}
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -16 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain select-none pointer-events-none drop-shadow-[0_22px_36px_rgba(0,0,0,0.35)]"
                draggable={false}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
