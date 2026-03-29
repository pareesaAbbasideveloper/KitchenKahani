import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../../components/Topbar";
import axios from "axios";

// Palette: https://colorhunt.co/palette/e62727f3f2ecdcdcdc1e93ab
const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
};

export default function TeamMembersDashboard() {
  const { tenure } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [selectedTab, setSelectedTab] = useState("events");
  const [teamMembers, setTeamMembers] = useState([]);
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: "", email: "", password: "" });

  // Loading Modal Component
  const LoadingModal = ({ text }) => (
    <div style={overlay}>
      <div style={loaderBox}>
        <div style={spinnerStyle} />
        <p style={{ margin: 0, color: COLORS.teal, fontWeight: 600 }}>{text}</p>
      </div>
    </div>
  );

  // Fetch user data
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoading(true);
    setError("");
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

  // Fetch events data
  const fetchEventsData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    if (!user?.tenureId?._id) {
      setError("Tenure information not available.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/events`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(res.data?.events || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch events. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch team members
  const handleFetchTeamMembers = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    if (!user?.id) {
      setError("User information not available.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/members/lead/${user.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTeamMembers(res.data?.members || []);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch team members. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Add team member
  const handleAddTeamMember = async () => {
    if (!newMember.name.trim() || !newMember.email.trim() || !newMember.password.trim()) {
      setError("Please fill all fields");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setButtonLoading(true);
    setError("");

    try {
      await axios.post(
        "https://community-backend-rouge.vercel.app/createMember",
        {
          name: newMember.name.trim(),
          email: newMember.email.trim(),
          password: newMember.password.trim(),
          leadId: user?.id,
          tenureId: user?.tenureId?._id,
          communityId: user?.communityId?._id
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("Team member added successfully!");
      handleFetchTeamMembers();
      setNewMember({ name: "", email: "", password: "" });
      setShowMemberModal(false);
    } catch (err) {
      console.error("Error creating team member:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to create team member. Please try again.");
    } finally {
      setButtonLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (user) {
      fetchEventsData();
      handleFetchTeamMembers();
    }
  }, [user]);

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={`Team Lead: ${user?.name || ""}`}
        communityName={user?.communityId?.name || ""}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        {/* Global Messages */}
        {error && (
          <div style={messageStyle.error}>{error}</div>
        )}
        {success && (
          <div style={messageStyle.success}>{success}</div>
        )}

        <h2 style={titleStyle}>
          Tenure: {tenure || user?.tenureId?.name || ""}
        </h2>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          <button
            onClick={() => setSelectedTab("events")}
            style={tabStyle(selectedTab === "events")}
          >
            Events
          </button>
          <button
            onClick={() => setSelectedTab("team")}
            style={tabStyle(selectedTab === "team")}
          >
            Team Members
          </button>
        </div>

        {/* Content */}
        {selectedTab === "events" ? (
          <div>
            <h3 style={sectionTitleStyle}>Events</h3>
            {events.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No events available.</p>
            ) : (
              <div style={eventsGridStyle}>
                {events.map((event, index) => (
                  <div
                    key={index}
                    style={eventCardStyle}
                    onClick={() => {
                      if (user?.tenureId?._id && event?._id && event?.name) {
                        navigate(`/teamleadevent/${user.tenureId._id}/${event._id}/${event.name}`);
                      }
                    }}
                  >
                    <h3 style={eventTitleStyle}>{event.name || "Unnamed Event"}</h3>
                    <p style={eventDescriptionStyle}>
                      {event.description || "No description available"}
                    </p>
                    <span style={eventDateStyle}>
                      {event.date ? new Date(event.date).toLocaleDateString() : "Date not set"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <h3 style={sectionTitleStyle}>Team Members</h3>
            {teamMembers.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No team members available.</p>
            ) : (
              <div style={membersListStyle}>
                {teamMembers.map((member, idx) => (
                  <div key={idx} style={memberCardStyle}>
                    <div>
                      <div style={memberNameStyle}>{member.name || "Unnamed Member"}</div>
                      <div style={memberEmailStyle}>{member.email || "No email"}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setShowMemberModal(true)}
              style={addButtonStyle}
            >
              Add Team Members
            </button>
          </div>
        )}
      </div>

      {/* Loading Modal */}
      {loading && <LoadingModal text="Loading, please wait..." />}

      {/* Team Members Modal */}
      {showMemberModal && (
        <div style={overlay}>
          <div style={modalBoxStyle}>
            <h2 style={modalTitleStyle}>Add Team Member</h2>

            <input
              type="text"
              placeholder="Name"
              value={newMember.name}
              onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              style={inputStyle}
            />

            <input
              type="email"
              placeholder="Email"
              value={newMember.email}
              onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              value={newMember.password}
              onChange={(e) => setNewMember({ ...newMember, password: e.target.value })}
              style={inputStyle}
            />

            <div style={modalActionsStyle}>
              <button onClick={handleAddTeamMember} style={primaryButtonStyle}>
                {buttonLoading ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => {
                  setShowMemberModal(false);
                  setNewMember({ name: "", email: "", password: "" });
                  setError("");
                }}
                style={secondaryButtonStyle}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{spinnerAnimation}</style>
    </div>
  );
}

// Styles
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
  padding: "30px 40px",
  borderRadius: 16,
  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
  textAlign: "center",
};

const spinnerStyle = {
  border: `4px solid ${COLORS.lightGray}`,
  borderTop: `4px solid ${COLORS.teal}`,
  borderRadius: "50%",
  width: 50,
  height: 50,
  margin: "0 auto 16px",
  animation: "spin 1s linear infinite",
};

const spinnerAnimation = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const messageStyle = {
  error: {
    padding: "12px 16px",
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: 8,
    color: "#DC2626",
    marginBottom: 20,
    fontWeight: 500
  },
  success: {
    padding: "12px 16px",
    background: "#F0FDF4",
    border: "1px solid #BBF7D0",
    borderRadius: 8,
    color: "#16A34A",
    marginBottom: 20,
    fontWeight: 500
  }
};

const titleStyle = {
  marginBottom: 18,
  color: COLORS.teal,
  fontSize: 28,
  fontWeight: 700,
};

const tabStyle = (isActive) => ({
  padding: "10px 20px",
  borderRadius: 12,
  border: isActive ? `2px solid ${COLORS.red}` : `1px solid ${COLORS.lightGray}`,
  background: isActive ? COLORS.red : COLORS.cream,
  color: isActive ? "#fff" : "#1E293B",
  fontWeight: 600,
  cursor: "pointer",
  boxShadow: isActive ? "0 6px 18px rgba(230,40,40,0.12)" : "none",
});

const sectionTitleStyle = {
  marginBottom: 20,
  color: "#1E293B",
  fontSize: 22,
  fontWeight: 600,
};

const eventsGridStyle = {
  display: "grid",
  gap: "24px",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
};

const eventCardStyle = {
  padding: "20px",
  background: COLORS.teal,
  borderRadius: 14,
  color: COLORS.cream,
  textAlign: "left",
  fontSize: 16,
  fontWeight: 500,
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  transition: "transform 0.2s",
  cursor: "pointer",
};

const eventTitleStyle = {
  marginBottom: 10,
  fontSize: 18,
  fontWeight: 600
};

const eventDescriptionStyle = {
  marginBottom: 8,
  fontSize: 14,
  opacity: 0.95
};

const eventDateStyle = {
  fontSize: 13,
  fontWeight: 400
};

const membersListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 12,
  marginBottom: 18,
};

const memberCardStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "16px",
  borderRadius: 12,
  background: "#fff",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};

const memberNameStyle = {
  fontSize: 16,
  fontWeight: 600
};

const memberEmailStyle = {
  fontSize: 14,
  color: "#6B7280"
};

const addButtonStyle = {
  padding: "12px 18px",
  borderRadius: 10,
  background: `linear-gradient(90deg, ${COLORS.red}, ${COLORS.teal})`,
  color: "#fff",
  fontWeight: 700,
  border: "none",
  cursor: "pointer",
};

const modalBoxStyle = {
  background: "#FFFFFF",
  padding: "28px",
  borderRadius: 16,
  width: "420px",
  boxShadow: "0px 6px 18px rgba(0,0,0,0.2)",
};

const modalTitleStyle = {
  marginBottom: 16,
  fontSize: 20,
  fontWeight: 700
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "1px solid #E2E8F0",
  borderRadius: 10,
  fontSize: 15,
};

const modalActionsStyle = {
  display: "flex",
  gap: 12,
  marginTop: 8
};

const primaryButtonStyle = {
  padding: "12px 18px",
  background: "linear-gradient(90deg,#E62727,#1E93AB)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 15,
};

const secondaryButtonStyle = {
  ...primaryButtonStyle,
  background: COLORS.lightGray,
  fontWeight: 600,
  color: "#1E293B",
};