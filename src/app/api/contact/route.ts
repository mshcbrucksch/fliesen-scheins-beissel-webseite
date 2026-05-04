import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Basic validation
    if (!data.email) {
      return NextResponse.json({ error: "E-Mail ist erforderlich" }, { status: 400 });
    }

    if (!data.datenschutz) {
      return NextResponse.json({ error: "Datenschutz-Einwilligung erforderlich" }, { status: 400 });
    }

    // TODO: Implement email sending via nodemailer, SendGrid, etc.
    // Log only non-personal data
    console.log("Kontaktformular-Eingang:", {
      type: data.type || "kontakt",
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, message: "Ihre Anfrage wurde entgegengenommen. Wir melden uns bei Ihnen." });
  } catch {
    return NextResponse.json({ error: "Interner Serverfehler" }, { status: 500 });
  }
}
