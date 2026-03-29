import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../../components/Topbar";
import axios from "axios";

const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
};

export default function TeamMemberDashboard() {
  const { tenure } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false); // overlay loader
  const [error, setError] = useState("");
  

  // fetch user
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoading(true);
    try {
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch user data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const fetchEventsData = async () => {
    if (!user?.tenureId?._id) return;
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/events`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(res.data?.events || []);
    } catch (err) {
      setError("Failed to fetch events. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (user) fetchEventsData();
  }, [user]);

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

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={`Member : ${user?.name}` || "Member"}
        communityName={`${user?.communityId?.name || ""}`}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        <h2
          style={{
            marginBottom: 18,
            color: COLORS.teal,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          Tenure: {tenure || user?.tenureId?.name || "N/A"}
        </h2>

        {/* Events Section */}
        <div>
          <h3
            style={{
              marginBottom: 20,
              color: "#1E293B",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Events
          </h3>

          {events.length === 0 ? (
            <p style={{ color: "#6B7280" }}>No events available.</p>
          ) : (
            <div
              style={{
                display: "grid",
                gap: "24px",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              }}
            >
              {events.map((event, index) => (
                <div
                  key={index}
                  style={eventCard}
                  onClick={() =>
                    navigate(
                      `/teammemberevent/${user.tenureId._id}/${event._id}/${event.name}`
                    )
                  }
                  onMouseOver={(e) =>
                    (e.currentTarget.style.transform = "translateY(-5px)")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <h3 style={{ marginBottom: 10, fontSize: 18, fontWeight: 600 }}>
                    {event.name}
                  </h3>
                  <p style={{ marginBottom: 8, fontSize: 14, opacity: 0.95 }}>
                    {event.description}
                  </p>
                  <span style={{ fontSize: 13, fontWeight: 400 }}>
                    {new Date(event.date).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Loading Modal (same format as TeamMemberEvent) */}
       {loading && <LoadingModal text="Loading, please wait..." />}

      {/* Error Modal (same format too) */}
      {error && (
        <div style={overlay}>
          <div style={loaderBox}>
            <p style={{ color: COLORS.red, fontWeight: 600, marginBottom: 16 }}>
              {error}
            </p>
            <button style={btnStyle} onClick={fetchUserData}>
              Retry
            </button>
          </div>
        </div>
      )}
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
};

const spinnerStyle = {
  width: 40,
  height: 40,
  border: "4px solid #f3f3f3",
  borderTop: `4px solid ${COLORS.teal}`,
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};

const btnStyle = {
  padding: "12px 18px",
  background: "linear-gradient(90deg,#E62727,#1E93AB)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 15,
};

const eventCard = {
  padding: "20px",
  background: "#1E93AB",
  borderRadius: 14,
  color: "#F3F2EC",
  textAlign: "left",
  fontSize: 16,
  fontWeight: 500,
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  transition: "transform 0.2s",
  cursor: "pointer",
};
