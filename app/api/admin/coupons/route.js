import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { getAdminFromCookies } from "@/lib/adminAuth";

export async function POST(req) {
  try {
    // Verify admin authentication
    const admin = await getAdminFromCookies();
    
    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const {
      code,
      discountType,
      discountValue,
      minOrderAmount,
      maxDiscount,
      expiryDate,
      usageLimit,
      isActive
    } = await req.json();

    // Validation
    if (!code || !discountType || !discountValue) {
      return NextResponse.json(
        { error: "Code, discount type, and value are required" },
        { status: 400 }
      );
    }

    // Check if coupon code already exists
    const { data: existing } = await supabaseAdmin
      .from("coupons")
      .select("code")
      .eq("code", code.toUpperCase())
      .single();

    if (existing) {
      return NextResponse.json(
        { error: "Coupon code already exists" },
        { status: 400 }
      );
    }

    // Create coupon
    const { data, error } = await supabaseAdmin
      .from("coupons")
      .insert({
        code: code.toUpperCase(),
        discount_type: discountType,
        discount_value: parseFloat(discountValue),
        min_order_amount: minOrderAmount ? parseFloat(minOrderAmount) : null,
        max_discount: maxDiscount ? parseFloat(maxDiscount) : null,
        expiry_date: expiryDate || null,
        usage_limit: usageLimit ? parseInt(usageLimit) : null,
        usage_count: 0,
        is_active: isActive,
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error("Failed to create coupon:", error);
      return NextResponse.json(
        { error: "Failed to create coupon" },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true,
      coupon: data 
    });

  } catch (error) {
    console.error("Coupon creation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Verify admin authentication
    const admin = await getAdminFromCookies();
    
    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { data: coupons, error } = await supabaseAdmin
      .from("coupons")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Failed to fetch coupons:", error);
      return NextResponse.json(
        { error: "Failed to fetch coupons" },
        { status: 500 }
      );
    }

    return NextResponse.json({ coupons: coupons || [] });

  } catch (error) {
    console.error("Coupons API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
