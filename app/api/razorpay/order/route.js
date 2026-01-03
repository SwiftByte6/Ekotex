import Razorpay from "razorpay";
import { 
  createPendingOrder, 
  linkRazorpayOrder, 
  getRazorpayProduct,
  sendOrderCreationEmail 
} from "@/lib/razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json();
    const { productId, customerName, phone, address, state, email } = body;

    const product = getRazorpayProduct(productId);
    if (!product) {
      return NextResponse.json({ error: "Invalid product" }, { status: 400 });
    }

    // 1️⃣ Create pending order in Supabase
    const order = await createPendingOrder({
      productId,
      productName: product.name,
      amount: product.amount,
      currency: product.currency,
      customerName,
      phone,
      address,
      state,
      email
    });

    // 2️⃣ Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: product.amount,
      currency: product.currency,
      receipt: order.id,
      notes: {
        supabaseOrderId: order.id,
        customerName,
        phone,
        address,
        state,
        email,
        productName: product.name
      }
    });

    // 3️⃣ Link Razorpay order → Supabase
    await linkRazorpayOrder(order.id, razorpayOrder.id);

    // 4️⃣ Send order creation email
    await sendOrderCreationEmail({
      to: email,
      productName: product.name,
      amount: product.amount,
      currency: product.currency,
      customerName,
      phone,
      address,
      state,
      orderId: razorpayOrder.id
    });

    return NextResponse.json({
      orderId: razorpayOrder.id,
      amount: product.amount,
      currency: product.currency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      productName: product.name
    });

  } catch (err) {
    console.error("CREATE ORDER ERROR", err);
    return NextResponse.json({ error: "Order creation failed" }, { status: 500 });
  }
}
