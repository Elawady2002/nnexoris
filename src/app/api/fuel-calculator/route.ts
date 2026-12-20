import { NextResponse } from "next/server";

interface CalculatorPayload {
  branches?: number;
  pumpsPerBranch?: number;
  tanksPerBranch?: number;
  includeErp?: boolean;
  includeAiAlerts?: boolean;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CalculatorPayload;

    const branches = Math.min(Math.max(Number(body.branches) || 1, 1), 100);
    const pumpsPerBranch = Math.min(Math.max(Number(body.pumpsPerBranch) || 4, 2), 24);
    const tanksPerBranch = Math.min(Math.max(Number(body.tanksPerBranch) || 3, 1), 12);
    const includeErp = Boolean(body.includeErp);
    const includeAiAlerts = Boolean(body.includeAiAlerts);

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
        ? "باقة المؤسسات والشبكات (Enterprise)"
        : branches >= 3
          ? "باقة النمو متعدد الفروع (Growth)"
          : "باقة التشغيل الأساسي (Starter)";

    const rolloutWeeks = branches >= 10 ? "4 – 6 أسابيع" : branches >= 3 ? "2 – 4 أسابيع" : "1 – 2 أسبوع";

    return NextResponse.json({
      ok: true,
      summary: {
        branches,
        totalPumps,
        totalTanks,
        monthlyEstimate,
        setupEstimate,
        estimatedMonthlySavings,
        volumeDiscountPct: Math.round(volumeDiscount * 100),
        recommendedTier,
        rolloutWeeks,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذر حساب التقدير، يرجى مراجعة المدخلات." },
      { status: 400 }
    );
  }
}
