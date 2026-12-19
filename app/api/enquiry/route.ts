import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Body = { name?: string; email?: string; phone?: string; service?: string; message?: string; company?: string };

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot – bots fill this hidden field
  if (body.company) return NextResponse.json({ ok: true });

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();

  if (name.length < 2) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ ok: false, error: "Please enter a valid email." }, { status: 422 });
  if (message.length < 10)
    return NextResponse.json({ ok: false, error: "Please tell us a little more about your project." }, { status: 422 });

  // TODO: send the enquiry somewhere – e.g. Resend, Nodemailer, Google Sheets, a CRM or a WhatsApp API.
  console.log("New enquiry:", { name, email, phone: body.phone, service: body.service, message });

  return NextResponse.json({ ok: true });
}
