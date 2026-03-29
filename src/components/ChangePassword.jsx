import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const theme = {
  bg: "linear-gradient(135deg, #E0F7FA, #F9FAFB)",
  card: "rgba(255, 255, 255, 0.85)",
  primary: "#1E93AB",
  secondary: "#E62727",
  border: "rgba(255,255,255,0.3)",
  text: "#111827",
  muted: "#6B7280",
};

function GlassCard({ children, style }) {
  return (
    <div
      style={{
        borderRadius: 24,
        padding: 40,
        background: theme.card,
        border: `1px solid ${theme.border}`,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        backdropFilter: "blur(12px)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function ChangePassword() {
  const location = useLocation();
  const resetToken = location.state?.otp;

  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const email = localStorage.getItem("otpEmail");

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    if (password !== confirm) {
      setError("❌ Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        "https://todo-pareesa.vercel.app/changeForgetPassword",
        { password, resetToken, confirmPassword: confirm },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setStatus("✅ Password updated successfully! Redirecting...");
        setTimeout(() => {
          localStorage.removeItem("otpEmail");
          navigate("/signin");
        }, 1500);
      } else {
        setError(response.data.message || "Failed to reset password");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: 20,
      }}
    >
      <GlassCard
        style={{
          width: "100%",
          maxWidth: 420,
          textAlign: "center",
          animation: "fadeIn 0.6s ease",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: theme.primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              color: "#fff",
              fontSize: 32,
              fontWeight: 700,
              boxShadow: "0 4px 12px rgba(30,147,171,0.3)",
            }}
          >
            🔒
          </div>
          <h1
            style={{
              fontSize: 26,
              fontWeight: 700,
              marginBottom: 6,
              color: theme.text,
            }}
          >
            Change Password
          </h1>
          <p style={{ fontSize: 15, color: theme.muted, lineHeight: 1.5 }}>
            Create a strong password to protect your account.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleChangePassword}
          style={{ display: "grid", gap: 18, textAlign: "left" }}
        >
          <InputField
            label="New Password"
            id="password"
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <InputField
            label="Confirm Password"
            id="confirm"
            type="password"
            placeholder="Re-enter new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />

          {/* Alerts */}
          {error && <div style={alertError}>{error}</div>}
          {status && <div style={alertSuccess}>{status}</div>}

          {/* CTA */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "14px",
              borderRadius: 12,
              background: loading ? "#9CA3AF" : theme.primary,
              color: "#fff",
              fontWeight: 600,
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              fontSize: 16,
              letterSpacing: 0.3,
              boxShadow: loading
                ? "none"
                : "0 4px 14px rgba(30,147,171,0.35)",
            }}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </GlassCard>
    </div>
  );
}

/* Reusable Input */
function InputField({ label, ...props }) {
  return (
    <div>
      <label
        htmlFor={props.id}
        style={{
          fontSize: 14,
          fontWeight: 500,
          marginBottom: 6,
          display: "block",
          color: "#374151",
        }}
      >
        {label}
      </label>
      <input
        {...props}
        required
        style={{
          width: "100%",
          padding: "12px 14px",
          borderRadius: 10,
          border: "1px solid #D1D5DB",
          fontSize: 15,
          outline: "none",
          transition: "all 0.25s ease",
        }}
        onFocus={(e) =>
          (e.target.style.border = `1px solid ${theme.primary}`)
        }
        onBlur={(e) =>
          (e.target.style.border = "1px solid #D1D5DB")
        }
      />
    </div>
  );
}

/* Alerts */
const alertError = {
  background: "rgba(230,39,39,0.1)",
  color: "#B91C1C",
  padding: "12px",
  borderRadius: 10,
  fontSize: 14,
  textAlign: "center",
  fontWeight: 500,
  border: "1px solid rgba(230,39,39,0.2)",
};

const alertSuccess = {
  background: "rgba(30,147,171,0.1)",
  color: "#047857",
  padding: "12px",
  borderRadius: 10,
  fontSize: 14,
  textAlign: "center",
  fontWeight: 500,
  border: "1px solid rgba(30,147,171,0.2)",
};
