// VerifyForgetPassword.jsx
import React, { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

/*
  VerifyForgetPassword — matches ForgetPassword / Admin visual system.
  - Reads email from location.state.email or localStorage 'otpEmail'
  - Calls POST https://todo-pareesa.vercel.app/verifyForgetPassword with { email, code }
  - On success navigates to /resetPassword with { email } (keeps same flow you used before)
  - Resend uses POST https://todo-pareesa.vercel.app/forgetPassword (same as original forget)
  Note: Endpoints follow the same naming as your existing forget API; adjust URLs if different.
*/

const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
  text: "#173e3f",
  muted: "#4b6a6b",
};

export default function OTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialEmail = (location.state && location.state.email) || localStorage.getItem("otpEmail") || "";
  const inputRefs = useRef([]);
  const [email, setEmail] = useState(initialEmail);
  const [digits, setDigits] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [cardMounted, setCardMounted] = useState(false);

  useEffect(() => { setCardMounted(true); }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // focus first input on mount
  useEffect(() => {
    setTimeout(() => {
      if (inputRefs.current[0]) inputRefs.current[0].focus();
    }, 80);
  }, []);

  const setDigit = (idx, val) => {
    if (!/^\d?$/.test(val)) return; // accept only single digit
    setDigits((d) => {
      const copy = [...d];
      copy[idx] = val;
      return copy;
    });
    // move focus
    if (val && idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      // move back and clear previous
      inputRefs.current[idx - 1]?.focus();
      setDigits((d) => {
        const copy = [...d];
        copy[idx - 1] = "";
        return copy;
      });
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    } else if (e.key === "ArrowRight" && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData("text").trim();
    const onlyDigits = text.replace(/\D/g, "").slice(0, 6).split("");
    if (onlyDigits.length === 0) return;
    const newDigits = Array(6).fill("");
    onlyDigits.forEach((ch, i) => (newDigits[i] = ch));
    setDigits(newDigits);
    // focus next empty or last
    const nextIndex = onlyDigits.length >= 6 ? 5 : onlyDigits.length;
    inputRefs.current[nextIndex]?.focus();
  };

  const code = digits.join("");
  const canVerify = code.length === 6;

  const verifyCode = async (e) => {
    e?.preventDefault?.();
    setError("");
    setStatus("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://todo-pareesa.vercel.app/verifyForgetPassword",
        { email, code },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data && response.data.success) {
        setStatus("✅ Code verified");
        localStorage.setItem("verifiedOtpEmail", email);
        setToast({ type: "success", message: "Code verified — redirecting..." });
        setTimeout(() => {
          // go to reset password step (keeps logic flow similar to your forget page)
          navigate("/resetPassword", { state: { email } });
        }, 900);
      } else {
        setError(response.data?.message || "Invalid code");
      }
    } catch (err) {
      console.error("Verify API error:", err);
      setError(err.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  const resendCode = async () => {
    if (!email) {
      setToast({ type: "error", message: "No email found to resend to" });
      return;
    }
    setResendLoading(true);
    setError("");
    setStatus("");
    try {
      // reuse forget endpoint to resend code
      const res = await axios.post(
        "https://todo-pareesa.vercel.app/forgetPassword",
        { email },
        { headers: { "Content-Type": "application/json" } }
      );
      if (res.data?.success) {
        setStatus("✅ New code sent");
        setToast({ type: "success", message: "New code sent" });
        // clear inputs
        setDigits(Array(6).fill(""));
        inputRefs.current[0]?.focus();
      } else {
        setError(res.data?.message || "Resend failed");
      }
    } catch (err) {
      console.error("Resend API error:", err);
      setError(err.response?.data?.message || "Resend failed");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh", color: COLORS.text, fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial" }}>
      <style>{`
        .wrap { max-width: 1100px; margin: 24px auto; padding: 0 16px; }
        .hero { border-radius: 14px; padding: 20px; display:flex; justify-content:space-between; align-items:center; gap:18px; background: linear-gradient(90deg, ${COLORS.teal}, ${COLORS.teal}); color: ${COLORS.cream}; box-shadow: 0 12px 40px rgba(30,147,171,0.12); }
        .card-enter { transform: translateY(6px); opacity: 0; animation: cardIn .28s forwards cubic-bezier(.2,.9,.2,1); }
        @keyframes cardIn { to { transform: translateY(0); opacity: 1 } }
        .focus-ring:focus { outline: 3px solid rgba(30,147,171,0.18); outline-offset: 3px; }
        .btn-primary { background: #E62727; color: ${COLORS.cream}; border: none; padding: 12px 14px; border-radius: 10px; font-weight:800; cursor:pointer; box-shadow: 0 12px 30px rgba(30,147,171,0.12); }
        .btn-ghost { background: #fff; border: 1px solid ${COLORS.lightGray}; padding: 10px 12px; border-radius: 10px; cursor:pointer; font-weight:700; }
        .otp-input { width:56px; height:56px; border-radius:8px; border:1px solid ${COLORS.lightGray}; font-size:20px; text-align:center; background:#fff; }
        @media (max-width: 640px) { .otp-input { width:44px; height:44px; font-size:18px } }
      `}</style>

      <div className="wrap">
        {/* Hero */}
        <section className="hero" aria-hidden>
          <div>
            <h1 style={{ margin: 0, fontSize: 22 }}>Verify code</h1>
            <p style={{ marginTop: 6, opacity: 0.95 }}>Enter the 6-digit code we sent to your email.</p>
            <div style={{ marginTop: 8, fontSize: 13, opacity: 0.9 }}>Email: <strong style={{ color: COLORS.text }}>{email || "—"}</strong></div>
          </div>

          
        </section>

        {/* Main */}
        <main style={{ marginTop: 20 }}>
          <div className={cardMounted ? "card-enter" : ""} style={{ maxWidth: 760 }}>
            <div style={{ position: "relative", padding: 1, borderRadius: 14 }}>
              <div aria-hidden style={{ position: "absolute", inset: 0, borderRadius: 14, background: `linear-gradient(120deg, ${COLORS.teal}, ${COLORS.red})`, filter: "blur(6px)", opacity: 0.06, zIndex: 0 }} />
              <div style={{ position: "relative", borderRadius: 12, padding: 20, background: COLORS.cream, border: `1px solid ${COLORS.lightGray}`, boxShadow: "0 18px 48px rgba(0,0,0,0.06)", zIndex: 1 }}>
                <form onSubmit={verifyCode} style={{ display: "grid", gap: 14 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>Verification code</label>
                    <div style={{ color: COLORS.muted, fontSize: 13, marginTop: 6 }}>
                      Paste or type the 6-digit code here.
                    </div>
                  </div>

                  {/* OTP inputs */}
                  <div style={{ display: "flex", gap: 10, alignItems: "center", justifyContent: "flex-start", flexWrap: "wrap" }} onPaste={handlePaste}>
                    {digits.map((d, i) => (
                      <input
                        key={i}
                        ref={(el) => (inputRefs.current[i] = el)}
                        className="otp-input focus-ring"
                        inputMode="numeric"
                        pattern="\d*"
                        maxLength={1}
                        value={d}
                        onChange={(e) => setDigit(i, e.target.value.replace(/\D/g, "").slice(0, 1))}
                        onKeyDown={(e) => handleKeyDown(e, i)}
                        aria-label={`Digit ${i + 1}`}
                      />
                    ))}
                  </div>

                  {/* inline messages */}
                  <div aria-live="assertive" style={{ minHeight: 28 }}>
                    {error && <div style={{ color: "#b62b2b", background: "rgba(230,39,39,0.04)", padding: "10px 12px", borderRadius: 8 }}>{error}</div>}
                    {status && <div style={{ color: COLORS.teal, background: "rgba(30,147,171,0.04)", padding: "8px 12px", borderRadius: 8 }}>{status}</div>}
                  </div>

                  <div style={{ display: "flex", gap: 12 }}>
                    <button
                      type="submit"
                      disabled={!canVerify || loading}
                      className="btn-primary focus-ring"
                      style={{ flex: 1, opacity: !canVerify || loading ? 0.85 : 1, cursor: !canVerify || loading ? "not-allowed" : "pointer" }}
                    >
                      {loading ? "Verifying..." : "Verify"}
                    </button>

                    <button
                      type="button"
                      onClick={resendCode}
                      disabled={resendLoading || !email}
                      className="btn-ghost focus-ring"
                      style={{ width: 140 }}
                    >
                      {resendLoading ? "Resending..." : "Resend code"}
                    </button>

                    <button
                      type="button"
                      onClick={() => { localStorage.removeItem("otpEmail"); navigate("/signin"); }}
                      className="btn-ghost focus-ring"
                      style={{ width: 120 }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* supporting panels */}
          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 260, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${COLORS.lightGray}` }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: COLORS.text }}>Need help?</div>
              <div style={{ marginTop: 8, color: COLORS.muted, fontSize: 13 }}>
                If you didn't receive the code, try resending or check spam/promotions folder.
              </div>
              <ul style={{ marginTop: 12, paddingLeft: 18, color: COLORS.muted }}>
                <li>Confirm the email above</li>
                <li>Request a new code if expired</li>
              </ul>
            </div>

            <div style={{ width: 240, padding: 14, borderRadius: 12, background: "#fff", border: `1px solid ${COLORS.lightGray}` }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: COLORS.text }}>Checklist</div>
              <ul style={{ marginTop: 8, paddingLeft: 18, color: COLORS.muted, fontSize: 13 }}>
                <li>Code valid ~15 minutes</li>
                <li>Use the latest code sent</li>
                <li>Contact support if issues persist</li>
              </ul>
            </div>
          </div>
        </main>
      </div>

      {/* toast */}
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
