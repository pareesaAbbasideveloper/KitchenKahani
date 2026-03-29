// ForgetPassword.jsx
import React, { useEffect, useRef, useState } from "react";
import { FaTimes, FaCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

/*
  UI styled to match AdminDashboard.jsx:
  Palette & components follow the same look (colors, spacing, modal/cards, toasts).
  Logic unchanged — handleForget uses your axios POST, localStorage and navigate exactly as before.
*/

const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
  text: "#173e3f",
  muted: "#4b6a6b",
};

export default function ForgetPassword() {
  const navigate = useNavigate();
  const emailRef = useRef(null);

  // --- original logic state (kept) ---
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  // --- enhanced UI state (presentational only) ---
  const [toast, setToast] = useState(null); // { type, message }
  const [emailValid, setEmailValid] = useState(false);
  const [cardMounted, setCardMounted] = useState(false);

  useEffect(() => setCardMounted(true), []);

  useEffect(() => {
    setEmailValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
  }, [email]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // ---------------------
  // KEEP handleForget LOGIC — unchanged
  // ---------------------
  const handleForget = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");
    setLoading(true);

    try {
      // API request (unchanged)
      const response = await axios.post(
        "https://todo-pareesa.vercel.app/forgetPassword",
        { email },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setStatus("✅ Verification code sent to your email");
        localStorage.setItem("otpEmail", email);

        // redirect after 1s (unchanged)
        setTimeout(() => {
          navigate("/verifyForgetPassword", { state: { email } });
        }, 1000);
      } else {
        setError(response.data.message || "Something went wrong");
      }
    } catch (err) {
      console.error("❌ ForgetPassword API Error:", err);
      setError(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };
  // ---------------------
  // end original logic
  // ---------------------

  useEffect(() => {
    if (status) setToast({ type: "success", message: status });
  }, [status]);

  useEffect(() => {
    if (error) setToast({ type: "error", message: error });
  }, [error]);

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh", color: COLORS.text, fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial" }}>
      <style>{`
        .wrap { max-width: 1100px; margin: 24px auto; padding: 0 16px; }
        .hero { border-radius: 14px; padding: 20px; display:flex; justify-content:space-between; align-items:center; gap:18px; background: linear-gradient(90deg, ${COLORS.teal}, ${COLORS.teal}); color: ${COLORS.cream}; box-shadow: 0 12px 40px rgba(30,147,171,0.12); }
        .center-grid { display:grid; gap:18px; justify-items:center; }
        .card-enter { transform: translateY(6px); opacity: 0; animation: cardIn .36s forwards cubic-bezier(.2,.9,.2,1); }
        @keyframes cardIn { to { transform: translateY(0); opacity: 1 } }
        .focus-ring:focus { outline: 3px solid rgba(30,147,171,0.18); outline-offset: 3px; }
        .btn-primary { background: #E62727; color: ${COLORS.cream}; border: none; padding: 12px 14px; border-radius: 10px; font-weight:800; cursor:pointer; box-shadow: 0 12px 30px rgba(30,147,171,0.12); }
        .btn-ghost { background: #fff; border: 1px solid ${COLORS.lightGray}; padding: 10px 12px; border-radius: 10px; cursor:pointer; font-weight:700; }
        .input { width:100%; padding: 12px 14px; border-radius:8px; border:1px solid ${COLORS.lightGray}; font-size:14px; background:#fff; }
        .status-pill { padding: 8px 10px; border-radius: 10px; font-weight:700; display:inline-flex; align-items:center; gap:8px; }
        @media (max-width: 840px) { .hero { flex-direction: column; align-items:flex-start } }
      `}</style>

      <div className="wrap">
       

        {/* Hero */}
        <section className="hero" aria-hidden>
          <div>
            <h1 style={{ margin: 0, fontSize: 22 }}>Forgot your password?</h1>
            <p style={{ marginTop: 6, opacity: 0.95 }}>Enter your registered email and we'll send a verification code.</p>
            <div style={{ marginTop: 8, fontSize: 13, opacity: 0.9 }}>Secure · Fast · Simple</div>
          </div>

        
        </section>

        {/* Main form area */}
        <main style={{ marginTop: 20 }}>
          <div style={{ display: "grid", gap: 16 }}>
            <div className={cardMounted ? "card-enter" : ""} style={{ maxWidth: 760 }}>
              {/* Gradient frame like Admin's cards */}
              <div style={{ position: "relative", padding: 1, borderRadius: 14 }}>
                <div aria-hidden style={{ position: "absolute", inset: 0, borderRadius: 14, background: `linear-gradient(120deg, ${COLORS.teal}, ${COLORS.red})`, filter: "blur(6px)", opacity: 0.06, zIndex: 0 }} />
                <div style={{ position: "relative", borderRadius: 12, padding: 20, background: COLORS.cream, border: `1px solid ${COLORS.lightGray}`, boxShadow: "0 18px 48px rgba(0,0,0,0.06)", zIndex: 1 }}>
                  <form onSubmit={handleForget} style={{ display: "grid", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <div>
                        <label htmlFor="email" style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>Email address</label>
                        <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 4 }}>Use the email you registered with.</div>
                      </div>

                      <div style={{ fontSize: 13, color: COLORS.muted }}>
                        {email ? (emailValid ? "Looks good" : "Invalid") : ""}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <input
                        ref={emailRef}
                        id="email"
                        className="input focus-ring"
                        type="email"
                        placeholder="you@domain.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        aria-invalid={email !== "" && !emailValid}
                        style={{ flex: 1 }}
                      />

                      <div style={{ width: 48, display: "flex", justifyContent: "center", alignItems: "center" }}>
                        {email === "" ? null : emailValid ? (
                          <div style={{ width: 36, height: 36, borderRadius: 8, background: COLORS.teal, display: "grid", placeItems: "center", color: COLORS.cream, fontWeight: 800 }} aria-hidden><FaCheck /></div>
                        ) : (
                          <div style={{ width: 36, height: 36, borderRadius: 8, background: "#ffd6d6", display: "grid", placeItems: "center", color: "#900", fontWeight: 800 }} aria-hidden>!</div>
                        )}
                      </div>
                    </div>

                    {/* error/status inline (kept visible & ARIA friendly) */}
                    <div aria-live="assertive" style={{ minHeight: 30 }}>
                      {error && <div style={{ color: "#b62b2b", background: "rgba(230,39,39,0.04)", padding: "10px 12px", borderRadius: 8 }}>{error}</div>}
                      {status && <div style={{ color: COLORS.teal, background: "rgba(30,147,171,0.04)", padding: "8px 12px", borderRadius: 8 }}>{status}</div>}
                    </div>

                    <div style={{ display: "flex", gap: 12 }}>
                      <button
                        type="submit"
                        disabled={loading || !emailValid}
                        className="btn-primary focus-ring"
                        style={{ flex: 1, opacity: loading || !emailValid ? 0.85 : 1, cursor: loading || !emailValid ? "not-allowed" : "pointer" }}
                      >
                        {loading ? "Sending..." : "Send Code"}
                      </button>

                      <button
                        type="button"
                        onClick={() => { setEmail(""); setError(""); setStatus(""); emailRef.current?.focus(); }}
                        className="btn-ghost focus-ring"
                        style={{ width: 120 }}
                      >
                        Reset
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* supporting info panels — styled like Admin's right panels */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 260, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${COLORS.lightGray}` }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: COLORS.text }}>Why we need your email</div>
                <div style={{ marginTop: 8, color: COLORS.muted, fontSize: 13 }}>
                  We send a time-limited verification code to the registered email so only account owners can reset passwords.
                </div>
                <ul style={{ marginTop: 12, paddingLeft: 18, color: COLORS.muted }}>
                  <li>Code valid for a short time</li>
                  <li>Check spam/promotions folder</li>
                </ul>
              </div>

              <div style={{ width: 240, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${COLORS.lightGray}` }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: COLORS.text }}>Checklist</div>
                <ul style={{ marginTop: 8, paddingLeft: 18, color: COLORS.muted, fontSize: 13 }}>
                  <li>Use your registered email</li>
                  <li>Open code within 15 minutes</li>
                  <li>Contact support if issues persist</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* non-blocking toast (same style as Admin) */}
      {toast && (
        <div style={{
          position: "fixed",
          right: 20,
          bottom: 22,
          background: toast.type === "success" ? COLORS.teal : COLORS.red,
          color: COLORS.cream,
          padding: "10px 14px",
          borderRadius: 10,
          boxShadow: "0 12px 36px rgba(0,0,0,0.14)",
          zIndex: 2000,
          fontWeight: 700
        }}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
