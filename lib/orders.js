import { Resend } from "resend";
import { supabaseAdmin } from "./supabaseAdmin";

// Amounts are in the smallest currency unit (paise for INR). Adjust as needed.
export const RAZORPAY_PRODUCTS = {
  // Amounts include GST and are in paise (INR smallest unit)
  G3: { name: "EKO-GREEN G3", amount: 2499900, currency: "INR" }, // ₹24,999.00
  G5: { name: "EKO-GREEN G5", amount: 4299900, currency: "INR" }, // ₹42,999.00
  G6: { name: "EKO-GREEN G6", amount: 7299900, currency: "INR" }  // ₹72,999.00
};

export function getRazorpayProduct(productId) {
  return RAZORPAY_PRODUCTS[productId];
}

export function isRazorpayEligible(productId) {
  return Boolean(getRazorpayProduct(productId));
}

export async function createPendingOrder({
  productId,
  productName,
  amount,
  currency,
  customerName,
  phone,
  address,
  state,
  email
}) {
  const { data, error } = await supabaseAdmin
    .from("razorpay_orders")
    .insert({
      product_id: productId,
      product_name: productName,
      amount,
      currency,
      status: "pending",
      customer_name: customerName || null,
      phone: phone || null,
      address: address || null,
      state: state || null,
      email: email || null
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Supabase insert order failed: ${error.message}`);
  }

  return data;
}

export async function linkRazorpayOrder(orderId, razorpayOrderId) {
  const { error } = await supabaseAdmin
    .from("razorpay_orders")
    .update({ razorpay_order_id: razorpayOrderId })
    .eq("id", orderId);

  if (error) {
    throw new Error(`Supabase update order failed: ${error.message}`);
  }
}

export async function markOrderStatus(orderId, status, razorpayOrderId) {
  const updatePayload = { status };
  if (razorpayOrderId) {
    updatePayload.razorpay_order_id = razorpayOrderId;
  }

  const { error } = await supabaseAdmin
    .from("razorpay_orders")
    .update(updatePayload)
    .eq("id", orderId);

  if (error) {
    throw new Error(`Supabase update status failed: ${error.message}`);
  }
}

export async function markOrderPaid(orderId, razorpayOrderId) {
  await markOrderStatus(orderId, "paid", razorpayOrderId);
}

export async function markOrderFailed(orderId) {
  await markOrderStatus(orderId, "failed");
}

export async function logPayment({ orderId, razorpayPaymentId, amount, status, email }) {
  const { error } = await supabaseAdmin
    .from("razorpay_payments")
    .insert({
      order_id: orderId,
      razorpay_payment_id: razorpayPaymentId,
      amount,
      status,
      email
    });

  if (error) {
    throw new Error(`Supabase payment insert failed: ${error.message}`);
  }
}

export async function sendPaymentConfirmationEmail({
  to,
  productName,
  amount,
  currency,
  customerName,
  phone,
  address,
  state
}) {
  const adminEmails = [
    "rohitsoneji6@gmail.com",
    "ekotexofficial@gmial.com",
    "ekotexelectrificient@gmail.com"
  ];

  const recipients = [to, ...adminEmails].filter(Boolean);
  if (!recipients.length) return;
  if (!process.env.RESEND_API_KEY) {
    console.error("sendPaymentConfirmationEmail: RESEND_API_KEY missing");
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const rupeeAmount = currency === "INR" ? (amount / 100).toFixed(2) : amount;

   // Debug log for outbound email
   console.log("sendPaymentConfirmationEmail: sending", {
     recipients,
     productName,
     amount,
     currency,
     customerName,
     phone,
     address,
     state
   });

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "payments@ekotex.example",
      to: recipients,
      subject: "Payment confirmed",
      html: [
        `<p>Hi,</p>`,
        `<p>We received a payment for ${productName || "your order"}.</p>`,
        `<p>Amount: ${rupeeAmount} ${currency || "INR"}</p>`,
        `<p><strong>Customer details</strong><br/>`,
        `${customerName ? `Name: ${customerName}<br/>` : ""}`,
        `${phone ? `Phone: ${phone}<br/>` : ""}`,
        `${address ? `Address: ${address}<br/>` : ""}`,
        `${state ? `State: ${state}<br/>` : ""}`,
        `</p>`
      ].join("")
    });
    console.log("sendPaymentConfirmationEmail: sent", { recipients });
  } catch (err) {
    console.error("sendPaymentConfirmationEmail: failed", err);
    throw err;
  }
}
