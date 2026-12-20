import { NextResponse } from "next/server";

interface ChatPayload {
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatPayload;
    const raw = (body.message || "").trim();
    const q = raw.toLowerCase();

    if (!raw) {
      return NextResponse.json(
        { ok: false, error: "يرجى كتابة سؤالك أولًا." },
        { status: 400 }
      );
    }

    let reply =
      "أهلًا بك في N NEXORIS! نبني الأنظمة المخصصة، نربط ERP وPOS عبر APIs، ونؤتمت العمليات التشغيلية ومشاريع محطات الوقود في السعودية. أخبرني بنوع منشأتك لأقترح لك البنية الأنسب.";
    let steps = ["تحليل استفسار العميل", "تحديد الحلول المترابطة"];
    let suggestedActions = ["أتمتة محطات الوقود", "ربط أنظمة ERP وPOS", "كم تستغرق مدة التنفيذ؟"];

    if (q.includes("وقود") || q.includes("محط") || q.includes("خزان") || q.includes("مضخ") || q.includes("fuel")) {
      steps = ["فحص بروتوكول المضخات والحساسات", "مطابقة باقة Fuel Station Ops"];
      reply =
        "منظومة N NEXORIS لمحطات الوقود تربط المضخات وحساسات الخزانات (ATG) ونقاط البيع بلوحة مركزية لحظية. ستحصل على تنبيهات انخفاض المخزون تلقائيًا، إغلاق يومي آلي، وتقارير مقارنة بين جميع الفروع بدون فاقد.";
      suggestedActions = ["احسب تكلفة محطتي", "ربط المحطات مع ERP", "احجز جلسة اكتشاف"];
    } else if (q.includes("erp") || q.includes("pos") || q.includes("ربط") || q.includes("تكامل") || q.includes("api")) {
      steps = ["قراءة نقاط التكامل المتاحة", "تصميم طبقة API والمزامنة"];
      reply =
        "نربط أنظمتك الحالية (مثل Odoo، SAP، Zoho، ونقاط البيع) عبر طبقة تكامل API آمنة دون الحاجة لاستبدال برامجك. كل عملية بيع أو حركة مخزون تنعكس لحظيًا في المحاسبة والتقارير التنفيذية.";
      suggestedActions = ["كم تستغرق مدة التنفيذ؟", "هل توجد صلاحيات وأمان؟", "احجز جلسة اكتشاف"];
    } else if (q.includes("وقت") || q.includes("مدة") || q.includes("تستغرق") || q.includes("كم") || q.includes("سعر") || q.includes("تكلفة")) {
      steps = ["مراجعة مراحل التنفيذ الأربع", "تقدير النطاق الزمني"];
      reply =
        "نعمل عبر 4 مراحل واضحة: (1) جلسة اكتشاف خلال يومي عمل، (2) تصميم البنية والنطاق بتكلفة ثابتة وواضحة، (3) التطوير والربط والاختبار خلال 2 إلى 4 أسابيع للمشاريع القياسية، ثم (4) الإطلاق والمتابعة المستمرة.";
      suggestedActions = ["أتمتة محطات الوقود", "ربط أنظمة ERP وPOS", "احجز جلسة اكتشاف"];
    } else if (q.includes("أمان") || q.includes("سعود") || q.includes("هيئة") || q.includes("صلاحيات") || q.includes("cst")) {
      steps = ["التحقق من معايير الامتثال السعودية", "تجهيز مصفوفة الصلاحيات"];
      reply =
        "شركة N NEXORIS جهة سعودية موثّقة بسجل تجاري ومسجّلة لدى هيئة الاتصالات والفضاء والتقنية (CST). نصمم كل نظام بصلاحيات دقيقة (RBAC)، تشفير كامل للبيانات، وسجل تدقيق (Audit Log) لكل إجراء.";
      suggestedActions = ["أتمتة محطات الوقود", "ربط أنظمة ERP وPOS", "احجز جلسة اكتشاف"];
    }

    return NextResponse.json({
      ok: true,
      reply,
      steps,
      suggestedActions,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "حدث خطأ أثناء معالجة الرسالة." },
      { status: 500 }
    );
  }
}
