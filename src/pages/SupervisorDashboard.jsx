import React, { useState, useEffect } from "react";
import Topbar from "../components/Topbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaPlusCircle } from "react-icons/fa";

export default function SupervisorDashboard() {
  const navigate = useNavigate();

  const [tenures, setTenures] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newTenure, setNewTenure] = useState("");
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true); // overlay loader
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Color palette
  const COLORS = {
    red: "#E62727",
    cream: "#F3F2EC",
    lightGray: "#DCDCDC",
    teal: "#1E93AB",
  };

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

  // fetch user
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin", { replace: true });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
      console.log("A",res.data)
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch user data. Please try again.");
      console.error(err);
    }
  };

  // fetch tenures
  const fetchTenureData = async () => {
    if (!user?.community?._id) {
      setTenures([]);
      setLoading(false);
      return;
    }

    setError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/communities/${user.community._id}/tenures`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTenures(res.data?.tenures || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch tenures. Please try again.");
      setTenures([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (user) {
      fetchTenureData();
    }
  }, [user]);

  // handle add tenure
  const handleAddTenure = async () => {
    if (!newTenure.trim()) {
      setError("Please enter a tenure name");
      return;
    }

    if (!user?.community?._id) {
      setError("Community information not available");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://community-backend-rouge.vercel.app/createTenure",
        { tenureName: newTenure, communityId: user.community._id },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      await fetchTenureData();
      setNewTenure("");
      setShowModal(false);
    } catch (err) {
      setError("Error adding tenure. Please try again.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    fetchUserData();
  };

  return (
    <div style={{ background: "#F3F2EC", minHeight: "100vh" }}>
   <Topbar
            supervisorName={`Supervisor : ${user?.name || ""}`}
          communityName={user?.community?.name || ""}
        />

      <div style={{ padding: "32px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "20px", color: COLORS.red, fontSize: "28px", fontWeight: "700" }}>
          Tenures
        </h2>

        {loading ? (
          <div style={skeletonGrid}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={skeletonCard}></div>
            ))}
          </div>
        ) : tenures.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <p style={{ color: "#666", marginBottom: "20px", fontSize: "16px" }}>
              No tenures found. Add one to get started.
            </p>
            <div 
              onClick={() => setShowModal(true)} 
              style={addTenureCard}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <FaPlusCircle size={40} color="#F3F2EC" />
              <p style={{ marginTop: "10px", fontWeight: "600" }}>Add Tenure</p>
            </div>
          </div>
        ) : (
          <div style={tenureGrid}>
            {tenures.map((tenure, index) => (
              <div
                key={tenure._id || index}
                onClick={() => navigate(`/eventsup/${tenure._id}`)}
                style={tenureCard}
                onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "600" }}>
                  {tenure.name || "Unnamed Tenure"}
                </h3>
                <p style={{ margin: "8px 0 0 0", fontSize: "14px", color: "#666" }}>
                  Click to view events
                </p>
              </div>
            ))}
            <div 
              onClick={() => setShowModal(true)} 
              style={addTenureCard}
              onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <FaPlusCircle size={40} color="#F3F2EC" />
              <p style={{ marginTop: "10px", fontWeight: "600" }}>Add Tenure</p>
            </div>
          </div>
        )}

        {/* Upcoming Events Section */}
        <div style={{ marginTop: "60px" }}>
          <h2 style={{ marginBottom: "20px", color: COLORS.red, fontSize: "28px", fontWeight: "700" }}>
            Upcoming Events
          </h2>
          <div style={eventGrid}>
            <div style={eventCard}>
              <h3 style={{ margin: "0 0 10px 0", color: COLORS.teal }}>Intro to Firebase</h3>
              <p style={{ margin: "5px 0", color: "#666" }}>📅 Sep 15, 2025</p>
              <p style={{ margin: "5px 0", color: "#444" }}>🔹 Hands-on workshop for beginners.</p>
            </div>
            <div style={eventCard}>
              <h3 style={{ margin: "0 0 10px 0", color: COLORS.teal }}>Cloud Study Jam</h3>
              <p style={{ margin: "5px 0", color: "#666" }}>📅 Oct 1, 2025</p>
              <p style={{ margin: "5px 0", color: "#444" }}>☁️ Learn Cloud fundamentals with GDG experts.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Modal */}
      {(loading || saving) && (
        <LoadingModal text={saving ? "Adding tenure, please wait..." : "Loading, please wait..."} />
      )}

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

      {/* Add Tenure Modal */}
      {showModal && (
        <div style={overlay}>
          <div style={modalContent}>
            <h2 style={{ marginBottom: 16, color: COLORS.teal, fontSize: "24px" }}>
              Add New Tenure
            </h2>
            <input
              type="text"
              value={newTenure}
              onChange={(e) => setNewTenure(e.target.value)}
              placeholder="Enter tenure name (e.g., 2023-2024)"
              style={inputStyle}
              disabled={saving}
              onKeyPress={(e) => e.key === 'Enter' && handleAddTenure()}
            />
            <div style={{ display: "flex", gap: "12px" }}>
              <button 
                onClick={handleAddTenure} 
                style={saveBtn} 
                disabled={saving || !newTenure.trim()}
              >
                {saving ? "Saving..." : "Save"}
              </button>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setNewTenure("");
                  setError(null);
                }} 
                style={cancelBtn}
                disabled={saving}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Styles ---------- */
const tenureGrid = {
  display: "grid",
  gap: "20px",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
};

const tenureCard = {
  padding: "30px 20px",
  background: "#fff",
  border: `2px solid #1E93AB`,
  borderRadius: 12,
  color: "#1E93AB",
  textAlign: "center",
  fontSize: "18px",
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  minHeight: "120px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const addTenureCard = {
  ...tenureCard,
  background: "#E62727",
  color: "#F3F2EC",
  border: "2px solid #E62727",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

const eventGrid = {
  display: "grid",
  gap: "20px",
  gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
};

const eventCard = {
  padding: "20px",
  background: "#fff",
  borderRadius: "12px",
  border: "1px solid #E2E8F0",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  transition: "transform 0.2s ease",
  cursor: "default",
};

const skeletonGrid = {
  display: "grid",
  gap: "20px",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
};

const skeletonCard = {
  height: "120px",
  borderRadius: "12px",
  background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
  backgroundSize: "200% 100%",
  animation: "loading 1.5s infinite",
};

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

const modalContent = {
  background: "#FFFFFF",
  padding: "32px",
  borderRadius: 16,
  width: "90%",
  maxWidth: "400px",
  boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "20px",
  border: "1px solid #D1D5DB",
  borderRadius: 8,
  fontSize: "16px",
  boxSizing: "border-box",
};

const saveBtn = {
  padding: "12px 24px",
  background: "#1E93AB",
  color: "#fff",
  fontWeight: 600,
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  flex: 1,
  transition: "all 0.2s ease",
};

const cancelBtn = {
  padding: "12px 24px",
  background: "#DCDCDC",
  color: "#1E293B",
  fontWeight: 600,
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
  flex: 1,
  transition: "all 0.2s ease",
};

const btnStyle = {
  padding: "12px 24px",
  background: "linear-gradient(90deg, #E62727, #1E93AB)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 15,
};

// Add CSS animation for skeleton
const style = document.createElement('style');
style.textContent = `
  @keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
`;
document.head.appendChild(style);