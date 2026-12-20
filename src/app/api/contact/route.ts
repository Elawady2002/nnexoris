import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  contact?: string;
  service?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name || "").trim();
    const contact = (body.contact || "").trim();
    const service = (body.service || "استشارة تقنية").trim();

    if (name.length < 2 || contact.length < 5) {
      return NextResponse.json(
        { ok: false, error: "يرجى إدخال الاسم ووسيلة تواصل صحيحة (جوال أو بريد إلكتروني)." },
        { status: 400 }
      );
    }

    const ticketId = `NXS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    return NextResponse.json({
      ok: true,
      ticketId,
      message: `تم استلام طلبك بنجاح برقم مرجعي ${ticketId}. سيتواصل معك مهندس حلول N NEXORIS خلال ساعتين عمل بخصوص "${service}".`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "تعذر إرسال الطلب حاليًا، حاول مرة أخرى." },
      { status: 500 }
    );
  }
}
