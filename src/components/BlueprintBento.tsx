"use client";

import { ArrowUpLeft } from "lucide-react";
import {
  IsoControlTerminal,
  IsoOsStack,
  IsoTactileUI,
  IsoAutomationToggles,
} from "./IsometricIllustrations";

/**
 * Raycast / Base UI-Inspired Layered CAD Blueprint Grid (Zero Technical FIG Codes)
 */
export function BlueprintBento() {
  return (
    <section id="blueprint-grid" className="py-24 border-t border-[var(--hairline)]">
      <div className="max-w-[1140px] mx-auto px-6">
        {/* Section Intro */}
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl sm:text-5xl font-bold leading-[1.3] text-[var(--fg)] tracking-tight mb-5">
            نبني الأدوات الدقيقة. لأعمالك الحقيقية.
          </h2>
          <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
            من ربط الأجهزة والحساسات إلى بناء الأنظمة السحابية — كل طبقة مصممة بدقة هندسية لتعمل معًا بسلاسة.
          </p>
        </div>

        {/* Interlocking 1px Hairline Blueprint Grid */}
        <div className="border border-[var(--hairline)] bg-[var(--canvas)]">
          {/* Row 1: 2-col CAD Control Terminal + 1-col Text */}
          <div className="grid md:grid-cols-3 border-b border-[var(--hairline)]">
            <div className="md:col-span-2 relative ray-dots p-8 sm:p-12 flex items-center justify-center min-h-[300px] border-b md:border-b-0 md:border-l border-[var(--hairline)]">
              <IsoControlTerminal />
            </div>

            <a
              href="#fuel-ops"
              className="relative p-8 flex flex-col justify-between min-h-[240px] hover:bg-[var(--surface-hover)] transition-colors group"
            >
              <div className="flex justify-end">
                <ArrowUpLeft className="w-4 h-4 text-[var(--fg-subtle)] group-hover:text-[var(--blue-bright)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="mt-12">
                <h3 className="text-xl font-bold text-[var(--fg)] mb-2.5">
                  تشغيل موحّد عبر كل الفروع
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
                  اربط مضخات الوقود، حساسات الخزانات، ونقاط البيع في لوحة تحكم واحدة تعمل على الويب والجوال.
                </p>
              </div>
            </a>
          </div>

          {/* Row 2: 3D Radio/Checkbox CAD | Center Text | Dual 3D Toggle Switches CAD */}
          <div className="grid md:grid-cols-3 border-b border-[var(--hairline)]">
            <div className="relative ray-dots p-8 flex items-center justify-center min-h-[270px] border-b md:border-b-0 md:border-l border-[var(--hairline)]">
              <IsoTactileUI />
            </div>

            <a
              href="#contact"
              className="relative p-8 flex flex-col justify-between min-h-[240px] border-b md:border-b-0 md:border-l border-[var(--hairline)] hover:bg-[var(--surface-hover)] transition-colors group"
            >
              <div className="flex justify-end">
                <ArrowUpLeft className="w-4 h-4 text-[var(--fg-subtle)] group-hover:text-[var(--blue-bright)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="mt-10">
                <h3 className="text-xl font-bold text-[var(--fg)] mb-2.5">
                  واجهات وصلاحيات مدمجة
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
                  أنظمة مصممة على احتياج منشأتك بصلاحيات دقيقة (RBAC) وتجربة مستخدم سريعة تركز على الإنجاز.
                </p>
              </div>
            </a>

            <div className="relative ray-dots p-8 flex items-center justify-center min-h-[270px]">
              <IsoAutomationToggles />
            </div>
          </div>

          {/* Row 3: 1-col Text + 2-col 4-Slot Power/API Dock CAD */}
          <div className="grid md:grid-cols-3">
            <a
              href="#showcase"
              className="relative p-8 flex flex-col justify-between min-h-[240px] border-b md:border-b-0 md:border-l border-[var(--hairline)] hover:bg-[var(--surface-hover)] transition-colors group"
            >
              <div className="flex justify-end">
                <ArrowUpLeft className="w-4 h-4 text-[var(--fg-subtle)] group-hover:text-[var(--blue-bright)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div className="mt-12">
                <h3 className="text-xl font-bold text-[var(--fg)] mb-2.5">
                  تكامل فوري مع أنظمتك الحالية
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[var(--fg-muted)] leading-relaxed">
                  طبقات API جاهزة تربط أنظمة ERP والمحاسبة والأجهزة الميدانية بدون تعطيل التشغيل اليومي.
                </p>
              </div>
            </a>

            <div className="md:col-span-2 relative ray-dots p-8 sm:p-12 flex items-center justify-center min-h-[280px]">
              <IsoOsStack />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
