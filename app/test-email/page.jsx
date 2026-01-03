"use client";

import { useState } from "react";

export default function TestEmailPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState(null);

  const sendTest = async () => {
    setStatus("Sending...");
    try {
      const res = await fetch("/api/test-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStatus("Sent");
    } catch (err) {
      setStatus(err.message || "Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-width-md max-w-md rounded-2xl bg-white shadow p-6 space-y-4">
        <h1 className="text-xl font-semibold text-gray-900">Test Payment Email</h1>
        <p className="text-sm text-gray-600">Sends via Resend using the payment confirmation template.</p>
        <div className="space-y-3">
          <input
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Recipient email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            placeholder="Name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            onClick={sendTest}
            disabled={!email || status === "Sending..."}
            className="w-full bg-gradient-to-l from-cyan-400 to-blue-600 text-white px-4 py-2 rounded-2xl text-lg font-semibold transition-transform duration-200 ease-in-out hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "Sending..." ? "Sending..." : "Send Test Email"}
          </button>
          {status && <div className="text-sm text-gray-700">Status: {status}</div>}
        </div>
      </div>
    </div>
  );
}
