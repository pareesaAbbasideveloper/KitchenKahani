import React, { useEffect, useRef, useState } from "react";
import {
  FaPlusCircle,
  FaEye,
  FaEyeSlash,
  FaTrash,
  FaEdit,
  FaCopy,
} from "react-icons/fa";
import Topbar from "../../components/Topbar";
import axios from "axios";
import { useMemo } from "react";

/*
 Palette: #E62727 (red), #F3F2EC (cream), #DCDCDC (lightGray), #1E93AB (teal)
*/

const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
};

export default function AdminDashboard() {
  const [communities, setCommunities] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [loading, setLoading] = useState(true); // Main loading state
  const [saving, setSaving] = useState(false); // For save operations

  // form
  const [communityName, setCommunityName] = useState("");
  const [supervisorName, setSupervisorName] = useState("");
  const [supervisorEmail, setSupervisorEmail] = useState("");
  const [supervisorPassword, setSupervisorPassword] = useState("");
  const [modalShowPassword, setModalShowPassword] = useState(false);

  // UI
  const [revealPasswordFor, setRevealPasswordFor] = useState(null);
  const [toast, setToast] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const firstInputRef = useRef(null);

  // Loading Modal Component
  const LoadingModal = ({ text }) => (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: COLORS.cream,
          padding: "30px 40px",
          borderRadius: 16,
          boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            border: `4px solid ${COLORS.lightGray}`,
            borderTop: `4px solid ${COLORS.teal}`,
            borderRadius: "50%",
            width: 50,
            height: 50,
            margin: "0 auto 16px",
            animation: "spin 1s linear infinite",
          }}
        />
        <p style={{ margin: 0, color: COLORS.teal, fontWeight: 600 }}>{text}</p>
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    </div>
  );

  // Fetch communities from backend
  const fetchCommunities = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get(
        "https://community-backend-rouge.vercel.app/getAllCommunities",
        { headers: { "Content-Type": "application/json" } }
      );

      setCommunities(data.communities || []);
      setToast({ type: "success", message: "Communities loaded successfully" });
    } catch (error) {
      console.error("Fetch communities error:", error);
      const msg = error?.response?.data?.message || error?.message || "Failed to load communities";
      setError(msg);
      setToast({ type: "error", message: msg });
    } finally {
      setLoading(false);
    }
  };

  // call fetch on mount
  useEffect(() => {
    fetchCommunities();
  }, []);

  // toast auto dismiss
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (showModal) setTimeout(() => firstInputRef.current?.focus(), 80);
  }, [showModal]);

  // helpers
  const validateForm = () => {
    const errors = {};
    if (!communityName.trim()) errors.communityName = "Community name is required";
    if (!supervisorName.trim()) errors.supervisorName = "Supervisor name is required";
    if (!supervisorEmail.trim()) errors.supervisorEmail = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supervisorEmail))
      errors.supervisorEmail = "Invalid email address";
    if (!supervisorPassword.trim())
      errors.supervisorPassword = "Password is required";
    else if (supervisorPassword.length < 6)
      errors.supervisorPassword = "Password must be at least 6 characters";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isFormFilled = () =>
    communityName.trim() &&
    supervisorName.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(supervisorEmail) &&
    supervisorPassword.trim() &&
    supervisorPassword.length >= 6;

  const passwordScore = (pw) => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const openAddModal = () => {
    resetForm();
    setEditingId(null);
    setModalShowPassword(false);
    setShowModal(true);
  };

  const handleSaveCommunity = async () => {
    if (!validateForm()) {
      setToast({ type: "error", message: "Please fix form errors" });
      return;
    }

    const payload = {
      communityName: communityName.trim(),
      supervisorName: supervisorName.trim(),
      supervisorEmail: supervisorEmail.trim(),
      supervisorPassword: supervisorPassword,
    };

    setSaving(true);
    setError("");

    try {
      if (editingId) {
        // Update existing community
        const { data } = await axios.put(
          `https://community-backend-rouge.vercel.app/communities/${editingId}`,
          payload,
          { headers: { "Content-Type": "application/json" } }
        );

        setToast({ type: "success", message: "Community updated successfully" });
      } else {
        // Create new community
        const { data } = await axios.post(
          "https://community-backend-rouge.vercel.app/createCommunity",
          payload,
          { headers: { "Content-Type": "application/json" } }
        );

        setToast({ type: "success", message: "Community created successfully" });
      }

      await fetchCommunities(); // reload list
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Save community error:", error);
      const msg = error?.response?.data?.message || error?.message || "Failed to save community";
      setToast({ type: "error", message: msg });
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (id) => {
    const community = communities.find((x) => x.id === id || x._id === id);
    if (!community) {
      setToast({ type: "error", message: "Community not found" });
      return;
    }

    setEditingId(community._id || community.id);
    setCommunityName(community.name || community.communityName || "");
    setSupervisorName(community.supervisorId?.name || community.supervisorName || "");
    setSupervisorEmail(community.supervisorId?.email || community.supervisorEmail || "");
    setSupervisorPassword(community.supervisorId?.password || "");
    setModalShowPassword(false);
    setShowModal(true);
  };

  const queueDelete = (id) => setConfirmDelete(id);

  const cancelDelete = () => setConfirmDelete(null);

  const performDelete = async (id = confirmDelete) => {
    if (!id) return;
    
    setDeletingId(id);
    setError("");

    try {
      await axios.delete(
        `https://community-backend-rouge.vercel.app/communities/${id}`,
        { headers: { "Content-Type": "application/json" } }
      );

      setCommunities(prev => prev.filter((c) => c._id !== id && c.id !== id));
      setToast({ type: "success", message: "Community deleted successfully" });
      setConfirmDelete(null);
    } catch (error) {
      console.error("Delete community error:", error);
      const msg = error?.response?.data?.message || error?.message || "Failed to delete community";
      setError(msg);
      setToast({ type: "error", message: msg });
    } finally {
      setDeletingId(null);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setCommunityName("");
    setSupervisorName("");
    setSupervisorEmail("");
    setSupervisorPassword("");
    setFormErrors({});
    setError("");
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text || "");
      setToast({ type: "success", message: "Copied to clipboard" });
    } catch {
      setToast({ type: "error", message: "Failed to copy" });
    }
  };

  const totalCommunities = communities.length;
  const uniqueSupervisors = new Set(communities.map((c) => c.supervisorEmail)).size;

  const sortedCommunities = useMemo(() => {
    const getTimestamp = (community) => {
      if (community.createdAt) {
        const timestamp = Date.parse(community.createdAt);
        if (!isNaN(timestamp)) return timestamp;
      }
      if (community.updatedAt) {
        const timestamp = Date.parse(community.updatedAt);
        if (!isNaN(timestamp)) return timestamp;
      }
      return 0;
    };

    return [...communities].sort((a, b) => getTimestamp(b) - getTimestamp(a));
  }, [communities]);

  const handleRetry = () => {
    setError("");
    fetchCommunities();
  };

  return (
    <div
      style={{
        background: COLORS.cream,
        minHeight: "100vh",
        color: "#173e3f",
        fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial",
      }}
    >
      <Topbar supervisorName="Admin Dashboard" communityName="" />

      {/* Loading Modal */}
      {loading && <LoadingModal text="Loading communities..." />}

      {/* Error Modal */}
      {error && (
        <div style={overlay}>
          <div style={loaderBox}>
            <p style={{ color: COLORS.red, fontWeight: 600, marginBottom: 16, textAlign: "center" }}>
              {error}
            </p>
            <button style={btnStyle} onClick={handleRetry}>
              Retry
            </button>
          </div>
        </div>
      )}

      <div className="dashboard-wrap" style={{ maxWidth: "1100px", margin: "24px auto", padding: "0 16px" }}>
        {/* hero section */}
        <section
          style={{
            borderRadius: 14,
            padding: "20px",
            display: "flex",
            justifyContent: "space-between",
            gap: "18px",
            alignItems: "center",
            background: `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.teal})`,
            color: COLORS.cream,
            boxShadow: "0 12px 40px rgba(30,147,171,0.12)",
            marginBottom: "24px",
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: "22px", fontWeight: "700" }}>Community Management</h1>
            <p style={{ margin: "8px 0 0 0", opacity: 0.95 }}>
              Create and manage communities with supervisor assignments.
            </p>
          </div>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div
              style={{
                background: COLORS.cream,
                color: COLORS.teal,
                padding: "8px 12px",
                borderRadius: 8,
                textAlign: "center",
                minWidth: "88px",
              }}
            >
              <div style={{ fontSize: "16px", fontWeight: 800 }}>{totalCommunities}</div>
              <div style={{ fontSize: "12px" }}>Communities</div>
            </div>

            <button
              onClick={openAddModal}
              style={{
                display: "inline-flex",
                gap: "8px",
                alignItems: "center",
                padding: "10px 14px",
                background: COLORS.red,
                color: COLORS.cream,
                border: "none",
                borderRadius: 10,
                cursor: "pointer",
                fontWeight: 800,
                transition: "all 0.2s ease",
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <FaPlusCircle /> Add Community
            </button>
          </div>
        </section>

        {/* communities list */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h2 style={{ margin: 0, color: COLORS.red, fontSize: "20px", fontWeight: "600" }}>Communities</h2>
            <div style={{ color: "#444", fontSize: "14px" }}>
              {totalCommunities === 0 ? "No communities" : `${totalCommunities} communities`}
            </div>
          </div>

          {communities.length === 0 && !loading ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
              <p style={{ fontSize: "16px", marginBottom: "16px" }}>No communities found</p>
              <button onClick={openAddModal} style={btnStyle}>
                <FaPlusCircle style={{ marginRight: "8px" }} /> Create Your First Community
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {sortedCommunities.map((community) => (
                <div
                  key={community._id || community.id}
                  style={communityCard}
                  onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                    <div style={avatarStyle}>
                      {(community.name || community.communityName || "C")
                        .split(" ")
                        .map((s) => s[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>
                    
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "16px", fontWeight: "700", color: "#163f3f", marginBottom: "4px" }}>
                        {community.name || community.communityName || "Unnamed Community"}
                      </div>
                      <div style={{ fontSize: "14px", color: "#375c5d" }}>
                        <strong>{community.supervisorId?.name || community.supervisorName || "No supervisor"}</strong>
                        <span style={{ marginLeft: "8px", color: "#4b6a6b" }}>
                          {community.supervisorId?.email || community.supervisorEmail || "No email"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <button
                      onClick={() => handleEdit(community._id || community.id)}
                      title="Edit"
                      style={editBtnStyle}
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => queueDelete(community._id || community.id)}
                      title="Delete"
                      disabled={deletingId === (community._id || community.id)}
                      style={{
                        ...deleteBtnStyle,
                        background: deletingId === (community._id || community.id) ? "#c94a4a" : COLORS.red,
                        cursor: deletingId === (community._id || community.id) ? "not-allowed" : "pointer",
                      }}
                    >
                      {deletingId === (community._id || community.id) ? "..." : <FaTrash />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Community Modal */}
      {showModal && (
        <div style={overlay}>
          <div style={modalContent}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h2 style={{ margin: 0, color: COLORS.teal, fontSize: "20px" }}>
                {editingId ? "Edit Community" : "Add Community"}
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                style={closeBtnStyle}
              >
                ✕
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: "600" }}>Community Name</label>
                <input
                  ref={firstInputRef}
                  value={communityName}
                  onChange={(e) => setCommunityName(e.target.value)}
                  placeholder="GDG Community"
                  style={inputStyle}
                />
                {formErrors.communityName && (
                  <div style={{ color: COLORS.red, fontSize: "12px", marginTop: "4px" }}>{formErrors.communityName}</div>
                )}
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: "600" }}>Supervisor Name</label>
                <input
                  value={supervisorName}
                  onChange={(e) => setSupervisorName(e.target.value)}
                  placeholder="Full Name"
                  style={inputStyle}
                />
                {formErrors.supervisorName && (
                  <div style={{ color: COLORS.red, fontSize: "12px", marginTop: "4px" }}>{formErrors.supervisorName}</div>
                )}
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: "600" }}>Supervisor Email</label>
                <input
                  value={supervisorEmail}
                  onChange={(e) => setSupervisorEmail(e.target.value)}
                  placeholder="email@example.com"
                  style={inputStyle}
                />
                {formErrors.supervisorEmail && (
                  <div style={{ color: COLORS.red, fontSize: "12px", marginTop: "4px" }}>{formErrors.supervisorEmail}</div>
                )}
              </div>

              <div>
                <label style={{ display: "block", marginBottom: "4px", fontWeight: "600" }}>Password</label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    value={supervisorPassword}
                    onChange={(e) => setSupervisorPassword(e.target.value)}
                    placeholder="Secure password"
                    style={{ ...inputStyle, flex: 1 }}
                    type={modalShowPassword ? "text" : "password"}
                  />
                  <button
                    onClick={() => setModalShowPassword(!modalShowPassword)}
                    style={passwordToggleBtn}
                  >
                    {modalShowPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {formErrors.supervisorPassword && (
                  <div style={{ color: COLORS.red, fontSize: "12px", marginTop: "4px" }}>
                    {formErrors.supervisorPassword}
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <div style={{ width: "100px", height: "6px", background: "#f0f0f0", borderRadius: "3px", overflow: "hidden" }}>
                  <div
                    style={{
                      height: "100%",
                      width: `${(passwordScore(supervisorPassword) / 4) * 100}%`,
                      background: 
                        passwordScore(supervisorPassword) <= 1 ? "#ff6b6b" :
                        passwordScore(supervisorPassword) === 2 ? "#ffd93d" :
                        passwordScore(supervisorPassword) === 3 ? "#6bcf7f" : "#4ecdc4",
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
                <span style={{ fontSize: "14px", color: "#666" }}>
                  {["Very weak", "Weak", "Good", "Strong", "Very strong"][passwordScore(supervisorPassword)]}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={handleSaveCommunity}
                disabled={saving || !isFormFilled()}
                style={{
                  ...saveBtnStyle,
                  background: saving || !isFormFilled() ? COLORS.lightGray : COLORS.teal,
                  cursor: saving || !isFormFilled() ? "not-allowed" : "pointer",
                }}
              >
                {saving ? "Saving..." : editingId ? "Update Community" : "Create Community"}
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                style={cancelBtnStyle}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div style={overlay}>
          <div style={deleteModalContent}>
            <h3 style={{ margin: "0 0 12px 0", color: COLORS.red }}>Delete Community?</h3>
            <p style={{ margin: "0 0 20px 0", color: "#666" }}>
              This action cannot be undone. The community and all associated data will be permanently removed.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={cancelDelete} style={cancelBtnStyle}>
                Cancel
              </button>
              <button
                onClick={() => performDelete()}
                disabled={deletingId === confirmDelete}
                style={{
                  ...deleteBtnStyle,
                  cursor: deletingId === confirmDelete ? "not-allowed" : "pointer",
                }}
              >
                {deletingId === confirmDelete ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            background: toast.type === "success" ? COLORS.teal : COLORS.red,
            color: COLORS.cream,
            padding: "12px 16px",
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            zIndex: 1000,
            fontWeight: "600",
            animation: "slideIn 0.3s ease",
          }}
        >
          {toast.message}
        </div>
      )}

      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

/* ---------- Styles ---------- */

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const loaderBox = {
  background: "#fff",
  padding: "24px 32px",
  borderRadius: 12,
  textAlign: "center",
  boxShadow: "0px 6px 18px rgba(0,0,0,0.2)",
  minWidth: "300px",
};

const btnStyle = {
  padding: "12px 18px",
  background: "linear-gradient(90deg, #E62727, #1E93AB)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 15,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
};

const communityCard = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px",
  background: "#fff",
  borderRadius: "12px",
  border: `1px solid #E2E8F0`,
  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  transition: "all 0.3s ease",
};

const avatarStyle = {
  width: "48px",
  height: "48px",
  borderRadius: "8px",
  background: "linear-gradient(135deg, #1E93AB, #1E93AB)",
  color: "#F3F2EC",
  fontWeight: "800",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const editBtnStyle = {
  padding: "8px 12px",
  borderRadius: "6px",
  background: "#fff",
  border: `1px solid #DCDCDC`,
  cursor: "pointer",
  color: "#1E93AB",
};

const deleteBtnStyle = {
  padding: "8px 12px",
  borderRadius: "6px",
  background: "#E62727",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const modalContent = {
  background: "#fff",
  padding: "24px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "600px",
  maxHeight: "90vh",
  overflowY: "auto",
  boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
};

const deleteModalContent = {
  background: "#fff",
  padding: "24px",
  borderRadius: "12px",
  width: "90%",
  maxWidth: "400px",
  boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid #D1D5DB",
  background: "#fff",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box",
};

const passwordToggleBtn = {
  padding: "10px 12px",
  borderRadius: "6px",
  border: `1px solid #D1D5DB`,
  background: "#fff",
  cursor: "pointer",
  color: "#666",
};

const saveBtnStyle = {
  padding: "12px 24px",
  background: "#1E93AB",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
  flex: 1,
};

const cancelBtnStyle = {
  padding: "12px 24px",
  background: "#F3F2EC",
  color: "#666",
  border: `1px solid #DCDCDC`,
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "14px",
};

const closeBtnStyle = {
  background: "transparent",
  border: "none",
  cursor: "pointer",
  fontWeight: "700",
  fontSize: "18px",
  color: "#666",
};