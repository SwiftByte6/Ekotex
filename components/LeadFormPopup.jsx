"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

const PAIN_POINTS = [
  { line1: "Struggling with", highlight: "Hard Water?",     sub: "Scale buildup destroying your pipes & appliances" },
  { line1: "Dealing with",    highlight: "Hair Fall?",      sub: "Hard water strips moisture — your hair pays the price" },
  { line1: "Tired of",        highlight: "Dry & Itchy Skin?", sub: "Harsh minerals block your skin from breathing" },
  { line1: "Paying High",     highlight: "Energy Bills?",   sub: "Scale-coated heaters consume up to 30% more energy" },
];

const REAPPEAR_DELAY = 39000;

export default function LeadFormPopup() {
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [name, setName]           = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]         = useState("");
  const [isOpen, setIsOpen]       = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isSubmitted = localStorage.getItem("ekotex_lead_submitted");
      if (!isSubmitted) {
        setIsOpen(true);
      } else {
        setSubmitted(true);
      }
    }
  }, []);

  const reappearTimer = useRef(null);
  const line1Ref      = useRef(null);
  const highlightRef  = useRef(null);
  const subRef        = useRef(null);
  const currentIndex  = useRef(0);
  const tlRef         = useRef(null);
  const cycleTimeout  = useRef(null);

  /* ── Close → reappear after 39s ───────────────────────────── */
  const handleClose = useCallback(() => {
    if (submitted) return;
    setIsOpen(false);
    if (reappearTimer.current) clearTimeout(reappearTimer.current);
    reappearTimer.current = setTimeout(() => setIsOpen(true), REAPPEAR_DELAY);
  }, [submitted]);

  useEffect(() => {
    return () => {
      if (reappearTimer.current) clearTimeout(reappearTimer.current);
      if (cycleTimeout.current)  clearTimeout(cycleTimeout.current);
      if (tlRef.current)         tlRef.current.kill();
    };
  }, []);

  /* ── GSAP cycling ──────────────────────────────────────────── */
  useEffect(() => {
    if (!isOpen) {
      if (tlRef.current)        tlRef.current.kill();
      if (cycleTimeout.current) clearTimeout(cycleTimeout.current);
      return;
    }

    const runCycle = () => {
      const data = PAIN_POINTS[currentIndex.current];
      const els  = { line1: line1Ref.current, highlight: highlightRef.current, sub: subRef.current };
      if (!els.line1) return;

      els.line1.textContent     = data.line1;
      els.highlight.textContent = data.highlight;
      els.sub.textContent       = data.sub;

      if (tlRef.current) tlRef.current.kill();

      const tl = gsap.timeline({
        onComplete: () => {
          currentIndex.current = (currentIndex.current + 1) % PAIN_POINTS.length;
          cycleTimeout.current = setTimeout(runCycle, 300);
        },
      });

      tl.fromTo(els.line1,
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.28, ease: "power3.out" }
      )
      .fromTo(els.highlight,
        { x: -40, opacity: 0, skewX: -6 },
        { x: 0, opacity: 1, skewX: 0, duration: 0.3, ease: "power3.out" },
        "-=0.15"
      )
      .fromTo(els.sub,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.22, ease: "power2.out" },
        "-=0.12"
      )
      .to({}, { duration: 1.2 })
      .to([els.line1, els.highlight, els.sub], {
        y: -14, opacity: 0, stagger: 0.04, duration: 0.25, ease: "power2.in",
      });

      tlRef.current = tl;
    };

    cycleTimeout.current = setTimeout(runCycle, 350);
    return () => {
      if (cycleTimeout.current) clearTimeout(cycleTimeout.current);
      if (tlRef.current)        tlRef.current.kill();
    };
  }, [isOpen]);

  /* ── Submit ────────────────────────────────────────────────── */
  const handleSubmit = async () => {
    if (!phone) { setError("Phone number is required"); return; }
    setError("");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email || null, phone, name: name || null }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || "Submission failed");
        return;
      }
      setSubmitted(true);
      localStorage.setItem("ekotex_lead_submitted", "true");
      if (reappearTimer.current) clearTimeout(reappearTimer.current);
      setTimeout(() => setIsOpen(false), 2500);
    } catch (e) {
      setError(e.message || "Network error");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-[3px]"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4">
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative", display: "flex",
            width: "100%", maxWidth: "900px", maxHeight: "95vh",
            borderRadius: "20px", overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0,0,0,0.45)",
          }}
          className="flex-col md:flex-row"
        >

          {/* ── VIDEO PANEL ─────────────────────────────────── */}
          <div style={{ position: "relative", overflow: "hidden", flexShrink: 0 }}
            className="w-full md:w-1/2">
            <div style={{ position: "relative" }} className="h-[200px] sm:h-[240px] md:h-full">

              <video src="/PopVedio.mp4" autoPlay muted loop playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />

             

              {/* Brand badge */}
              <div style={{
                position: "absolute", top: "12px", left: "12px",
                background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.25)", borderRadius: "999px",
                padding: "5px 14px", color: "#fff", fontSize: "11px",
                fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
              }}>
                EKOTEX Water Solutions
              </div>

              {/* GSAP text */}
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column",
                justifyContent: "center", alignItems: "flex-start",
                padding: "50px 20px 20px",
              }} className="sm:px-8">

                <span ref={line1Ref} style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "clamp(14px,3vw,22px)", fontWeight: 400,
                  lineHeight: 1.2, display: "block", opacity: 0,
                  textShadow: "0 2px 12px rgba(0,0,0,0.5)", marginBottom: "2px",
                }} />

                <span ref={highlightRef} style={{
                  fontSize: "clamp(22px,5.5vw,42px)", fontWeight: 800,
                  lineHeight: 1.1, display: "block", opacity: 0,
                  letterSpacing: "-0.5px", marginBottom: "10px",
                  background: "linear-gradient(90deg,#ffffff,#7dd3fc)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }} />

                <span ref={subRef} style={{
                  color: "rgba(220,240,255,0.8)",
                  fontSize: "clamp(11px,2.2vw,14px)", fontWeight: 400,
                  lineHeight: 1.5, display: "block", opacity: 0,
                  maxWidth: "300px", textShadow: "0 1px 8px rgba(0,0,0,0.4)",
                }} />
              </div>

              {/* Wave */}
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60px" }}>
                <svg viewBox="0 0 400 60" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                  <path d="M0,30 C100,60 300,0 400,30 L400,60 L0,60 Z" fill="rgba(255,255,255,0.06)" />
                  <path d="M0,42 C120,15 280,55 400,42 L400,60 L0,60 Z" fill="rgba(255,255,255,0.04)" />
                </svg>
              </div>
            </div>
          </div>

          {/* ── FORM PANEL ──────────────────────────────────── */}
          <div style={{
            flex: 1, display: "flex", flexDirection: "column", justifyContent: "center",
            background: "linear-gradient(160deg,#f0f9ff 0%,#ffffff 50%,#f8faff 100%)",
            overflowY: "auto",
          }} className="px-5 py-6 sm:px-8 sm:py-10">

            {/* Close */}
            <button onClick={handleClose} aria-label="Close popup" style={{
              position: "absolute", top: "12px", right: "12px",
              width: "30px", height: "30px", borderRadius: "50%",
              background: "rgba(0,0,0,0.09)", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "14px", fontWeight: 700, color: "#555", zIndex: 20,
              transition: "background 0.2s, transform 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,0,0,0.18)"; e.currentTarget.style.transform = "scale(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(0,0,0,0.09)"; e.currentTarget.style.transform = "scale(1)"; }}
            >
              ✕
            </button>

            {!submitted ? (
              <>
                <div style={{ marginBottom: "20px" }}>
                  <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#2563eb", marginBottom: "6px" }}>
                    Free Water Analysis
                  </p>
                  <h2 style={{ fontSize: "clamp(20px,4vw,26px)", fontWeight: 800, color: "#0f172a", lineHeight: 1.2, margin: "0 0 6px" }}>
                    Get a Free Quote{" "}
                    <span style={{ color: "#2563eb" }}>in 60 Seconds</span>
                  </h2>
                  <p style={{ fontSize: "13px", color: "#64748b", margin: 0 }}>
                    Leave your details and we&apos;ll find the perfect solution for you.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "11px" }}>
                

                  <input id="lead-phone" type="tel" placeholder="Phone Number *"
                    value={phone} onChange={(e) => setPhone(e.target.value)}
                    style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />

                  <input id="lead-email" type="email" placeholder="Email (optional)"
                    value={email} onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />

                  {error && (
                    <p style={{ color: "#dc2626", fontSize: "13px", margin: 0 }}>{error}</p>
                  )}

                  <button id="lead-submit" onClick={handleSubmit} style={{
                    width: "100%", padding: "13px", borderRadius: "12px", border: "none",
                    background: "linear-gradient(135deg,#1d4ed8 0%,#2563eb 50%,#0ea5e9 100%)",
                    color: "#fff", fontWeight: 700, fontSize: "15px", cursor: "pointer",
                    marginTop: "2px", boxShadow: "0 6px 20px rgba(37,99,235,0.38)",
                    transition: "transform 0.15s, box-shadow 0.15s", letterSpacing: "0.02em",
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 10px 28px rgba(37,99,235,0.5)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(37,99,235,0.38)"; }}
                  >
                    Get My Free Quote
                  </button>
                </div>

                <div style={{ display: "flex", gap: "14px", marginTop: "16px", flexWrap: "wrap" }}>
                  {["100% Private", "Quick Reply", "No Spam"].map((b) => (
                    <span key={b} style={{ fontSize: "11px", color: "#64748b", fontWeight: 500 }}>{b}</span>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "12px", padding: "20px 0" }}>
                <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", margin: 0 }}>You&apos;re All Set!</h3>
                <p style={{ color: "#64748b", fontSize: "14px", maxWidth: "260px", margin: 0 }}>
                  Our water expert will call you within <strong>24 hours</strong> with your personalised solution.
                </p>
                <div style={{
                  marginTop: "8px", padding: "11px 22px", borderRadius: "50px",
                  background: "linear-gradient(135deg,#dcfce7,#bbf7d0)",
                  color: "#166534", fontWeight: 700, fontSize: "14px",
                }}>
                  Submitted Successfully
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

const inputStyle = {
  width: "100%", padding: "12px 14px", borderRadius: "10px",
  border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b",
  background: "#fff", outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s", boxSizing: "border-box", display: "block",
};

function focusStyle(e) {
  e.target.style.borderColor = "#2563eb";
  e.target.style.boxShadow   = "0 0 0 3px rgba(37,99,235,0.12)";
}
function blurStyle(e) {
  e.target.style.borderColor = "#e2e8f0";
  e.target.style.boxShadow   = "none";
}
