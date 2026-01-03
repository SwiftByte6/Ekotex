import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// Product pricing configuration
const RAZORPAY_PRODUCTS = {
  G3: { name: "EKO-GREEN G3", amount: 2499900, currency: "INR" },
  G5: { name: "EKO-GREEN G5", amount: 4299900, currency: "INR" },
  G6: { name: "EKO-GREEN G6", amount: 7299900, currency: "INR" },
  G33: { name: "EKO-GREEN G33", amount: 5000000, currency: "INR" },
  G130: { name: "EKO-GREEN G130", amount: 7500000, currency: "INR" },
  G230: { name: "EKO-GREEN G230", amount: 10000000, currency: "INR" },
  G330: { name: "EKO-GREEN G330", amount: 15000000, currency: "INR" },
};

// Get product details by ID
export function getRazorpayProduct(productId) {
  return RAZORPAY_PRODUCTS[productId] || null;
}

// Create a pending order in Supabase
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
      customer_name: customerName,
      phone,
      address,
      state,
      email,
      status: "pending",
      created_at: new Date().toISOString()
    })
    .select()
    .single();

  if (error) {
    console.error("❌ Supabase Insert Error:", error);
    throw new Error("Failed to create order");
  }

  return data;
}

// Link Razorpay order ID to Supabase order
export async function linkRazorpayOrder(supabaseOrderId, razorpayOrderId) {
  const { error } = await supabaseAdmin
    .from("razorpay_orders")
    .update({ razorpay_order_id: razorpayOrderId })
    .eq("id", supabaseOrderId);

  if (error) {
    console.error("❌ Failed to link Razorpay order:", error);
    throw new Error("Failed to link order");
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
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("❌ RESEND_API_KEY missing");
      return;
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const recipients = [
      to,
      "rohitsoneji6@gmail.com",
      "ekotexelectrificient@gmail.com"
    ].filter(Boolean);

    const rupees = currency === "INR"
      ? `₹${(amount / 100).toFixed(2)}`
      : amount;

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: recipients,
      subject: "Payment Confirmed – Ekotex",
      html: `
        <h2>Payment Successful</h2>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Amount:</strong> ${rupees}</p>
        <hr/>
        <p><strong>Name:</strong> ${customerName || "-"}</p>
        <p><strong>Phone:</strong> ${phone || "-"}</p>
        <p><strong>Address:</strong> ${address || "-"}</p>
        <p><strong>State:</strong> ${state || "-"}</p>
      `
    });

    console.log("📧 Email sent to:", recipients);

  } catch (err) {
    console.error("❌ EMAIL FAILED", err);
  }
}

// Send order creation confirmation email
export async function sendOrderCreationEmail({
  to,
  productName,
  amount,
  currency,
  customerName,
  phone,
  address,
  state,
  orderId
}) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("❌ RESEND_API_KEY missing");
      return;
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const recipients = [
      to,
      "rohitsoneji6@gmail.com",
      "ekotexelectrificient@gmail.com"
    ].filter(Boolean);

    const rupees = currency === "INR"
      ? `₹${(amount / 100).toFixed(2)}`
      : amount;

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: recipients,
      subject: "Order Created – Ekotex",
      html: `
        <h2>Order Created Successfully</h2>
        <p>Thank you for your order! Please complete the payment to confirm your purchase.</p>
        <p><strong>Order ID:</strong> ${orderId}</p>
        <p><strong>Product:</strong> ${productName}</p>
        <p><strong>Amount:</strong> ${rupees}</p>
        <hr/>
        <h3>Customer Details:</h3>
        <p><strong>Name:</strong> ${customerName || "-"}</p>
        <p><strong>Phone:</strong> ${phone || "-"}</p>
        <p><strong>Email:</strong> ${to || "-"}</p>
        <p><strong>Address:</strong> ${address || "-"}</p>
        <p><strong>State:</strong> ${state || "-"}</p>
        <hr/>
        <p><small>You will receive another confirmation email once the payment is completed.</small></p>
      `
    });

    console.log("📧 Order creation email sent to:", recipients);

  } catch (err) {
    console.error("❌ ORDER EMAIL FAILED", err);
  }
}

// Mark order as paid
export async function markOrderPaid(supabaseOrderId, razorpayOrderId) {
  const { error } = await supabaseAdmin
    .from("razorpay_orders")
    .update({ 
      status: "paid",
      razorpay_order_id: razorpayOrderId
    })
    .eq("id", supabaseOrderId);

  if (error) {
    console.error("❌ Failed to mark order as paid:", error);
    throw new Error("Failed to update order status");
  }
}

// Mark order as failed
export async function markOrderFailed(supabaseOrderId) {
  const { error } = await supabaseAdmin
    .from("razorpay_orders")
    .update({ status: "failed" })
    .eq("id", supabaseOrderId);

  if (error) {
    console.error("❌ Failed to mark order as failed:", error);
    throw new Error("Failed to update order status");
  }
}

// Log payment in razorpay_payments table
export async function logPayment({
  orderId,
  razorpayPaymentId,
  amount,
  status,
  email
}) {
  const { error } = await supabaseAdmin
    .from("razorpay_payments")
    .insert({
      order_id: orderId,
      razorpay_payment_id: razorpayPaymentId,
      amount,
      status,
      email,
      created_at: new Date().toISOString()
    });

  if (error) {
    console.error("❌ Failed to log payment:", error);
    throw new Error("Failed to log payment");
  }
}
