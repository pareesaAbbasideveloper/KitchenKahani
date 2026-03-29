import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../../components/Topbar";
import axios from "axios";

// palette
const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
};

export default function TeamMemberEvent() {
  const { tenureId, eventId, eventname } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);

  const [error, setError] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingTasks, setLoadingTasks] = useState(false);

  const assignedTasks = tasks.filter((t) => t.assignedMember !== null);

  // fetch user data
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    try {
      setLoadingUser(true);
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) localStorage.removeItem("token");
      setError("❌ Failed to load user data.");
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // fetch task data
  const handleFetchTask = async () => {
    if (!user) return;

    setLoadingTasks(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/gettasks",
        {
          userId: user.id,
          role: user.role,
          eventId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      setTasks(res.data.tasks);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError("❌ Error fetching tasks.");
    } finally {
      setLoadingTasks(false);
    }
  };

  useEffect(() => {
    if (user) handleFetchTask();
  }, [user]);

  // Loading modal overlay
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

  const showLoading = loadingUser || loadingTasks;

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      {/* Always render layout */}
      <Topbar
        supervisorName={`Member : ${user?.name || "Loading..."}`}
        communityName={`${user?.communityId?.name || ""}`}
      />

      <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
        <h2
          style={{
            marginBottom: 24,
            color: COLORS.teal,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          {eventname || "Loading..."}
        </h2>

        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "24px",
            marginBottom: "20px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              marginBottom: 16,
              color: "#1E293B",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Assigned Tasks
          </h3>

          {error ? (
            <div
              style={{
                padding: 20,
                borderRadius: 12,
                background: COLORS.cream,
              }}
            >
              <p style={{ margin: 0, color: COLORS.red }}>{error}</p>
            </div>
          ) : assignedTasks.length === 0 ? (
            <div
              style={{
                padding: 20,
                borderRadius: 12,
                background: COLORS.cream,
              }}
            >
              <p style={{ margin: 0, color: "#475569" }}>
                No tasks have been assigned yet.
              </p>
            </div>
          ) : (
            assignedTasks.map((task, idx) => (
              <div
                key={idx}
                style={{
                  padding: "14px 16px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  background: "#fff",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>
                      {task.title}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: "#475569",
                        marginTop: 6,
                      }}
                    >
                      {task.description}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Loading modal overlay on top of everything */}
      {showLoading && <LoadingModal text="Loading, please wait..." />}
    </div>
  );
}
