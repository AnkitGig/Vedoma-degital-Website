import { NextResponse } from "next/server";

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

  // Optional webhook forwarding (e.g. Zapier, Make, Slack, or CRM)
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!upstream.ok) {
        console.error("Enquiry webhook failed:", upstream.status);
      }
    } catch (err) {
      console.error("Enquiry webhook error:", err);
    }
  } else {
    console.log("New VEDOMA DIGITAL enquiry (configure ENQUIRY_WEBHOOK_URL or email provider):", record);
  }

  return NextResponse.json({ ok: true });
}
