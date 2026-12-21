import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

export const runtime = "nodejs";

type Body = {
  name?: string;
  email?: string;
  companyName?: string;
  website?: string;
  country?: string;
  service?: string;
  budget?: string;
  message?: string;
  enquiryType?: string;
  loadedAt?: number;
  hp_field?: string;
};

function sanitize(value: unknown, maxLen = 500): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot spam protection
  if (body.hp_field) {
    return NextResponse.json({ ok: true });
  }

  // Basic timing check against instant bot submissions (< 1.2s)
  if (typeof body.loadedAt === "number" && Date.now() - body.loadedAt < 1200) {
    return NextResponse.json({ ok: false, error: "Please take a moment before submitting." }, { status: 429 });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 160);
  const companyName = sanitize(body.companyName, 140);
  const website = sanitize(body.website, 200);
  const country = sanitize(body.country, 80);
  const service = sanitize(body.service, 120);
  const budget = sanitize(body.budget, 100);
  const message = sanitize(body.message, 2000);
  const enquiryType = sanitize(body.enquiryType, 60) || "General Enquiry";

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid business email." }, { status: 422 });
  }
  if (!service) {
    return NextResponse.json({ ok: false, error: "Please select a required service." }, { status: 422 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share at least a sentence about your project or goals." },
      { status: 422 }
    );
  }
  if (website && !/^https?:\/\/.+/i.test(website)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid website URL starting with http:// or https://." },
      { status: 422 }
    );
  }

  const record = {
    enquiryType,
    name,
    email,
    companyName,
    website,
    country,
    service,
    budget,
    message,
    receivedAt: new Date().toISOString(),
  };

  let delivered = false;

  // 1. Optional direct email delivery via Resend REST API (no extra npm package needed)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.ENQUIRY_TO_EMAIL || SITE.email;
    const fromEmail = process.env.RESEND_FROM_EMAIL || "VEDOMA DIGITAL <onboarding@resend.dev>";
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[${enquiryType}] ${service} – ${name}${companyName ? ` (${companyName})` : ""}`,
          text: [
            `Type: ${enquiryType}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${companyName || "-"}`,
            `Website: ${website || "-"}`,
            `Country: ${country || "-"}`,
            `Service: ${service}`,
            `Budget: ${budget || "-"}`,
            `Received: ${record.receivedAt}`,
            "",
            "Message:",
            message,
          ].join("\n"),
        }),
      });
      if (emailRes.ok) {
        delivered = true;
      } else {
        console.error("Resend email failed:", emailRes.status, await emailRes.text());
      }
    } catch (err) {
      console.error("Resend email error:", err);
    }
  }

  // 2. Optional webhook forwarding (Zapier, Make, Slack, or CRM)
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (upstream.ok) {
        delivered = true;
      } else {
        console.error("Enquiry webhook failed:", upstream.status);
      }
    } catch (err) {
      console.error("Enquiry webhook error:", err);
    }
  }

  if (!delivered) {
    console.log("New VEDOMA DIGITAL enquiry (configure RESEND_API_KEY or ENQUIRY_WEBHOOK_URL):", record);
  }

  return NextResponse.json({ ok: true });
}
