"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function SubscribePopup() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Check localStorage for subscription
    if (typeof window !== "undefined" && localStorage.getItem("ekotex_subscribed")) {
      setAlreadySubscribed(true);
      setSubmitted(true);
    }
  }, []);

  const handleSubscribe = async () => {
    if (!phone) {
      setError("Please enter your WhatsApp number");
      return;
    }

    // Check if already subscribed in Supabase
    const { data, error: fetchError } = await supabase
      .from("whatsapp_subscribers")
      .select("phone_number")
      .eq("phone_number", phone);

    if (fetchError) {
      setError(fetchError.message);
      return;
    }
    if (data && data.length > 0) {
      setAlreadySubscribed(true);
      setSubmitted(true);
      if (typeof window !== "undefined") localStorage.setItem("ekotex_subscribed", "true");
      return;
    }

    const { error: insertError } = await supabase
      .from("whatsapp_subscribers")
      .insert([{ phone_number: phone }]);

    if (insertError) {
      setError(insertError.message);
    } else {
      setSubmitted(true);
      if (typeof window !== "undefined") localStorage.setItem("ekotex_subscribed", "true");
    }
  };

  return (
    <div className="fixed bottom-5 right-5 bg-white shadow-2xl rounded-3xl p-5 w-80 z-[9999] overflow-hidden">
      <div className="absolute inset-0 bg-blue-400 opacity-20 pointer-events-none rounded-3xl" />
      <div className="relative">
        {!submitted ? (
          <>
            <h2 className="text-xl font-extrabold mb-2 text-blue-700 opacity-80 tracking-wide">Subscribe to Ekotex</h2>
            <p className="text-sm mb-3 text-blue-900 opacity-70">Enter your WhatsApp number to get updates.</p>
            <input
              type="text"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-blue-300 w-full p-2 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
            {error && <p className="text-red-600 text-sm mb-2 font-semibold">{error}</p>}
            <button
              onClick={handleSubscribe}
              className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg w-full font-bold shadow-md hover:opacity-90 transition"
            >
              Subscribe
            </button>
          </>
        ) : alreadySubscribed ? (
          <p className="text-blue-700 font-bold text-lg opacity-80">🔔 Already Subscribed! You'll get updates on WhatsApp.</p>
        ) : (
          <p className="text-green-700 font-bold text-lg opacity-80">✅ Subscribed! You'll get updates on WhatsApp.</p>
        )}
      </div>
    </div>
  );
}
