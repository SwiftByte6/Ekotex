import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getRazorpayProduct } from "@/lib/razorpay";

export async function POST(req) {
  try {
    const { code, productId } = await req.json();

    if (!code || !productId) {
      return NextResponse.json(
        { error: "Coupon code and product ID are required" },
        { status: 400 }
      );
    }

    // Get product details
    const product = getRazorpayProduct(productId);
    if (!product) {
      return NextResponse.json(
        { error: "Invalid product" },
        { status: 400 }
      );
    }

    // Fetch coupon from database
    const { data: coupon, error } = await supabaseAdmin
      .from("coupons")
      .select("*")
      .eq("code", code.toUpperCase())
      .single();

    if (error || !coupon) {
      return NextResponse.json(
        { error: "Invalid coupon code" },
        { status: 404 }
      );
    }

    // Validate coupon
    if (!coupon.is_active) {
      return NextResponse.json(
        { error: "This coupon is no longer active" },
        { status: 400 }
      );
    }

    // Check expiry date
    if (coupon.expiry_date) {
      const expiryDate = new Date(coupon.expiry_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (expiryDate < today) {
        return NextResponse.json(
          { error: "This coupon has expired" },
          { status: 400 }
        );
      }
    }

    // Check usage limit
    if (coupon.usage_limit && coupon.usage_count >= coupon.usage_limit) {
      return NextResponse.json(
        { error: "This coupon has reached its usage limit" },
        { status: 400 }
      );
    }

    const originalAmount = product.amount;

    // Check minimum order amount
    if (coupon.min_order_amount && originalAmount < coupon.min_order_amount * 100) {
      return NextResponse.json(
        { error: `Minimum order amount of ₹${coupon.min_order_amount} required` },
        { status: 400 }
      );
    }

    // Calculate discount
    let discountAmount = 0;
    if (coupon.discount_type === "percentage") {
      discountAmount = Math.floor((originalAmount * coupon.discount_value) / 100);
      
      // Apply max discount cap if exists
      if (coupon.max_discount && discountAmount > coupon.max_discount * 100) {
        discountAmount = coupon.max_discount * 100;
      }
    } else {
      // Fixed discount
      discountAmount = coupon.discount_value * 100;
    }

    // Ensure discount doesn't exceed original amount
    if (discountAmount > originalAmount) {
      discountAmount = originalAmount;
    }

    const finalAmount = originalAmount - discountAmount;

    return NextResponse.json({
      success: true,
      coupon: {
        ...coupon,
        originalAmount,
        discountAmount,
        finalAmount
      }
    });

  } catch (error) {
    console.error("Coupon validation error:", error);
    return NextResponse.json(
      { error: "Failed to validate coupon" },
      { status: 500 }
    );
  }
}
