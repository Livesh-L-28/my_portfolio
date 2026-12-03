import { NextRequest, NextResponse } from "next/server";
import { PROFILE_LINKS } from "@/lib/links";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const inquiryType =
      typeof body?.inquiryType === "string" ? body.inquiryType.trim() : "General Inquiry";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return NextResponse.json({
        sent: false,
        mode: "mailto_fallback",
      });
    }

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [PROFILE_LINKS.email],
        reply_to: email,
        subject: `[${inquiryType}] Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${inquiryType}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json({
        sent: false,
        mode: "mailto_fallback",
      });
    }

    return NextResponse.json({
      sent: true,
      mode: "server",
    });
  } catch {
    return NextResponse.json({
      sent: false,
      mode: "mailto_fallback",
    });
  }
}
