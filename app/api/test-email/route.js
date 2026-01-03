import { NextResponse } from "next/server";
import { sendPaymentConfirmationEmail } from "@/lib/orders";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, name } = body || {};

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    await sendPaymentConfirmationEmail({
      to: email,
      productName: "Test Payment",
      amount: 100, // ₹1.00 equivalent (in paise)
      currency: "INR",
      customerName: name || "Test User"
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("/api/test-email error", error);
    const message = error?.message || "Unable to send test email";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
