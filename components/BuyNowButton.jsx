"use client";

import { useEffect, useMemo, useState } from "react";

const RAZORPAY_ELIGIBLE = new Set(["G3", "G5", "G6"]);

export default function BuyNowButton({
  productId,
  productName,
  customerEmail,
  customerName,
  customerPhone,
  customerAddress,
  customerState,
  whatsappUrl,
  children
}) {
  const [loading, setLoading] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: customerName || "",
    email: customerEmail || "",
    phone: customerPhone || "",
    address: customerAddress || "",
    state: customerState || ""
  });

  const inquiryLink = useMemo(() => {
    return (
      whatsappUrl ||
      process.env.NEXT_PUBLIC_WHATSAPP_URL ||
      "https://wa.me/yourNumber?text=I%20want%20to%20know%20more%20about%20this%20product"
    );
  }, [whatsappUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openModalOrWhatsapp = () => {
    if (!RAZORPAY_ELIGIBLE.has(productId)) {
      openWhatsapp();
      return;
    }
    setShowModal(true);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!RAZORPAY_ELIGIBLE.has(productId)) return;
    if (window.Razorpay) {
      setScriptReady(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => setScriptReady(true);
    script.onerror = () => setScriptReady(false);
    document.body.appendChild(script);
  }, [productId]);

  const openWhatsapp = () => {
    if (typeof window === "undefined") return;
    window.open(inquiryLink, "_blank", "noopener,noreferrer");
  };

  const handleBuyNow = async () => {
    if (!form.name || !form.phone || !form.address || !form.state || !form.email) {
      alert("Please fill name, email, phone, address, and state to continue.");
      return;
    }

    if (!scriptReady) {
      alert("Payment gateway is loading. Please try again in a moment.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          email: form.email,
          customerName: form.name,
          phone: form.phone,
          address: form.address,
          state: form.state
        })
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || "Unable to start payment");
      }

      const data = await response.json();
      const rzp = new window.Razorpay({
        key: data.key,
        amount: data.amount,
        currency: data.currency,
        name: "Ekotex",
        description: productName || data.productName,
        order_id: data.orderId,
        prefill: {
          email: form.email,
          name: form.name,
          contact: form.phone
        },
        notes: {
          productId,
          productName: productName || data.productName,
          phone: form.phone,
          address: form.address,
          state: form.state
        }
      });

      rzp.on("payment.failed", () => {
        alert("Payment failed or cancelled. If you were charged, we will reconcile automatically.");
      });

      rzp.open();
      setShowModal(false);
    } catch (err) {
      console.error("BuyNowButton error", err);
      alert(err.message || "Unable to start payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={openModalOrWhatsapp}
        disabled={loading}
        className="bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-2 mt-4 rounded-2xl text-lg font-semibold transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Processing..." : children || "Buy Now"}
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Checkout details</h3>
                <p className="text-xs text-gray-500">We need these to process your order.</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full name"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="State"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={handleBuyNow}
              disabled={loading}
              className="w-full bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-3 rounded-2xl text-lg font-semibold transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : "Pay with Razorpay"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
