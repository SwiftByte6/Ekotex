import Razorpay from "razorpay";
import { 
  createPendingOrder, 
  linkRazorpayOrder, 
  getRazorpayProduct,
  sendOrderCreationEmail 
} from "@/lib/razorpay";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { productId, customerName, phone, address, state, email, couponCode } = body;

    const product = getRazorpayProduct(productId);
    if (!product) {
      return NextResponse.json({ error: "Invalid product" }, { status: 400 });
    }

    let finalAmount = product.amount;
    let discount = 0;
    let couponData = null;

    // Apply coupon if provided
    if (couponCode) {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
        const couponResponse = await fetch(
          `${baseUrl}/api/validate-coupon`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: couponCode, productId })
          }
        );

        if (couponResponse.ok) {
          const couponResult = await couponResponse.json();
          couponData = couponResult.coupon;
          finalAmount = couponData.finalAmount;
          discount = couponData.discountAmount;
        } else {
          console.warn("Coupon validation failed:", await couponResponse.json());
        }
      } catch (couponErr) {
        console.warn("Coupon validation error:", couponErr.message);
        // Continue without coupon if validation fails
      }
    }

    // 1️⃣ Create pending order in Supabase
    const order = await createPendingOrder({
      productId,
      productName: product.name,
      amount: finalAmount,
      currency: product.currency,
      customerName,
      phone,
      address,
      state,
      email
    });

    // 2️⃣ Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: finalAmount,
      currency: product.currency,
      receipt: order.id,
      notes: {
        supabaseOrderId: order.id,
        customerName,
        phone,
        address,
        state,
        email,
        productName: product.name,
        couponCode: couponCode || null,
        discount: discount || 0,
        originalAmount: product.amount
      }
    });

    // 3️⃣ Link Razorpay order → Supabase
    await linkRazorpayOrder(order.id, razorpayOrder.id);

    // 4️⃣ Increment coupon usage count if applied
    if (couponCode && couponData) {
      await supabaseAdmin
        .from("coupons")
        .update({ usage_count: couponData.usage_count + 1 })
        .eq("code", couponCode.toUpperCase());
    }

    // 5️⃣ Send order creation email
    await sendOrderCreationEmail({
      to: email,
      productName: product.name,
      amount: finalAmount,
      currency: product.currency,
      customerName,
      phone,
      address,
      state,
      orderId: razorpayOrder.id
    });

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: finalAmount,
      currency: product.currency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      productName: product.name,
      discount: discount,
      originalAmount: product.amount
    });

  } catch (err) {
    console.error("CREATE ORDER ERROR:", {
      message: err.message,
      stack: err.stack,
      code: err.code
    });
    return NextResponse.json({ 
      error: "Order creation failed",
      details: process.env.NODE_ENV === "development" ? err.message : "Server error"
    }, { status: 500 });
  }
}
