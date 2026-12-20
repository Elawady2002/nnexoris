"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import {
  Cpu,
  Fuel,
  Sparkles,
  Layers,
  PhoneCall,
  SunMoon,
  Search,
  CornerDownLeft,
} from "lucide-react";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onToggleTheme: () => void;
  onJump: (sectionId: string) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onToggleTheme,
  onJump,
}: CommandPaletteProps) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") {
        onOpenChange(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  if (!open) return null;

  const run = (action: () => void) => {
    action();
    onOpenChange(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-md pt-[14vh] px-4"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-[580px] rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] shadow-[0_30px_90px_-20px_rgba(20,60,163,0.45)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="أوامر N NEXORIS السريعة" className="w-full">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--hairline)]">
            <Search className="w-4 h-4 text-[var(--fg-muted)] shrink-0" />
            <Command.Input
              autoFocus
              placeholder="ابحث في حلول N NEXORIS أو شغّل أداة فورية..."
              className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] outline-none"
            />
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-[var(--hairline)] text-[var(--fg-subtle)]">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[320px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[var(--fg-muted)]">
              لا توجد نتائج مطابقة.
            </Command.Empty>

            <Command.Group
              heading="الأدوات والاختصارات"
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[var(--fg-subtle)]"
            >
              <Command.Item
                onSelect={() => run(() => onJump("fuel-ops"))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Fuel className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>حاسبة أتمتة محطات الوقود (Node.js API)</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>

              <Command.Item
                onSelect={() => run(() => onJump("nxs-ai"))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>التحدث مع مساعد NXS الذكي</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>

              <Command.Item
                onSelect={() => run(() => onJump("blueprint-grid"))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>استعراض البنية الهندسية (FIG_01 – FIG_04)</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>

              <Command.Item
                onSelect={() => run(() => onJump("showcase"))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Cpu className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>معاينة منظومة N NEXORIS OS التفاعلية</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>

              <Command.Item
                onSelect={() => run(() => onJump("contact"))}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>حجز جلسة اكتشاف مجانية</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>

              <Command.Item
                onSelect={() => run(onToggleTheme)}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer aria-selected:bg-[var(--blue-soft-bg)] aria-selected:text-[var(--fg)] text-[var(--fg-muted)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <SunMoon className="w-4 h-4 text-[var(--blue-bright)]" />
                  <span>تبديل المظهر (الداكن / الفاتح)</span>
                </span>
                <CornerDownLeft className="w-3.5 h-3.5 opacity-50" />
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--hairline)] text-[11px] font-mono text-[var(--fg-subtle)]">
            <span>N NEXORIS COMMAND HUB</span>
            <span>↑↓ للتنقل · Enter للتنفيذ</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
