import { NextResponse } from "next/server";
import { z } from "zod";
import { PORTFOLIO } from "@/data/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(180),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          mode: "validation_error",
          message: "Please check all form fields and try again.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || PORTFOLIO.links.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (!resendKey) {
      return NextResponse.json({
        ok: false,
        mode: "unconfigured",
        message:
          "Direct server email delivery is not configured yet (missing RESEND_API_KEY). You can send this message immediately via your email client.",
      });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("Resend API error:", res.status, errText);
      return NextResponse.json(
        {
          ok: false,
          mode: "provider_error",
          message:
            "Email provider rejected the request. Please try again or use your email client.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sent",
      message: "Your message has been sent directly to Arunkumar M.",
    });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        ok: false,
        mode: "server_error",
        message: "Unexpected error while sending your message.",
      },
      { status: 500 }
    );
  }
}
