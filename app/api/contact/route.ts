import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  email?: string;
  roleType?: string;
  topics?: string[];
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const roleType = body.roleType?.trim() || "General";
  const topics = Array.isArray(body.topics) ? body.topics.filter(Boolean) : [];
  const message = body.message?.trim() ?? "";

  if (!name) {
    return NextResponse.json({ error: "Please enter your name.", field: "name" }, { status: 400 });
  }
  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address.", field: "email" }, { status: 400 });
  }

  const inquiryId = `RTD-${Date.now().toString(36).toUpperCase()}`;
  const topicsText = topics.length ? topics.join(", ") : "General";
  const messageText = message || "No message provided.";
  const subject = `[Portfolio] ${roleType} from ${name}`;

  const summaryLines = [
    `Note ID: ${inquiryId}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Inquiry: ${roleType}`,
    `Stack / Focus: ${topicsText}`,
    `Message: ${messageText}`,
  ];

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; color: #1d211c; line-height: 1.55;">
      <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #315f45; margin: 0 0 8px;">
        Portfolio Note · ${escapeHtml(inquiryId)}
      </p>
      <h2 style="margin: 0 0 16px; font-size: 20px; font-weight: 600;">
        New message from ${escapeHtml(name)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da; color: #656e62; width: 130px;">Inquiry Type</td><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da;"><strong>${escapeHtml(roleType)}</strong></td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da; color: #656e62;">Stack / Focus</td><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da;">${escapeHtml(topicsText)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da; color: #656e62;">Sender Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da;"><a href="mailto:${escapeHtml(email)}" style="color: #315f45;">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da; color: #656e62; vertical-align: top;">Message</td><td style="padding: 8px 0; border-bottom: 1px solid #e6e4da; white-space: pre-wrap;">${escapeHtml(messageText)}</td></tr>
      </table>
      <p style="margin: 16px 0 0; font-size: 12px; color: #656e62;">
        Hit Reply to respond directly to ${escapeHtml(name)}.
      </p>
    </div>
  `.trim();

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, "");
  const toEmail = process.env.INQUIRY_TO_EMAIL?.trim() || smtpUser || "ritesh.davv@gmail.com";

  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || `Ritesh Portfolio <${smtpUser}>`;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        text: summaryLines.join("\n"),
        html,
      });

      return NextResponse.json({ ok: true, id: inquiryId, mode: "smtp" });
    } catch (err) {
      console.error("[contact] SMTP delivery failed:", err);
      return NextResponse.json(
        { error: "Unable to send message right now. Please try again." },
        { status: 502 },
      );
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Ritesh Portfolio <onboarding@resend.dev>";
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: summaryLines.join("\n"),
        html,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error("[contact] Resend delivery failed:", errText);
      return NextResponse.json(
        { error: "Unable to send message right now. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, id: inquiryId, mode: "resend" });
  }

  if (process.env.NODE_ENV === "production") {
    console.error("[contact] Neither SMTP_USER/SMTP_PASS nor RESEND_API_KEY is configured.");
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Please email ritesh.davv@gmail.com directly." },
      { status: 503 },
    );
  }

  console.info("[contact] Received note (dev fallback):\n" + summaryLines.join("\n"));
  return NextResponse.json({ ok: true, id: inquiryId, mode: "recorded" });
}
