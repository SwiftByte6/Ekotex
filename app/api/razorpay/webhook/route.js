import crypto from "crypto";
import {
  markOrderPaid,
  markOrderFailed,
  logPayment,
  sendPaymentConfirmationEmail
} from "@/lib/razorpay";
import { NextResponse } from "next/server";

export async function POST(req) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");

  if (signature !== expectedSignature) {
    console.error("❌ Invalid Razorpay signature");
    return new NextResponse("Invalid signature", { status: 400 });
  }

  const event = JSON.parse(rawBody);

  try {
    // ✅ PAYMENT SUCCESS
    if (event.event === "payment.captured") {
      const payment = event.payload.payment.entity;

      const orderId = payment.notes?.supabaseOrderId;

      if (!orderId) {
        console.error("❌ Missing supabaseOrderId in notes");
        return new NextResponse("Order mapping failed", { status: 400 });
      }

      await markOrderPaid(orderId, payment.order_id);

      await logPayment({
        orderId,
        razorpayPaymentId: payment.id,
        amount: payment.amount,
        status: "captured",
        email: payment.email
      });

      await sendPaymentConfirmationEmail({
        to: payment.email,
        productName: payment.notes?.productName,
        amount: payment.amount,
        currency: payment.currency,
        customerName: payment.notes?.customerName,
        phone: payment.contact,
        address: payment.notes?.address,
        state: payment.notes?.state
      });

      console.log("✅ Payment processed & email sent");
    }

    // ❌ PAYMENT FAILED
    if (event.event === "payment.failed") {
      const payment = event.payload.payment.entity;
      const orderId = payment.notes?.supabaseOrderId;

      if (orderId) {
        await markOrderFailed(orderId);
      }
    }

    return NextResponse.json({ status: "ok" });

  } catch (err) {
    console.error("🔥 WEBHOOK ERROR", err);
    return new NextResponse("Webhook error", { status: 500 });
  }
}
