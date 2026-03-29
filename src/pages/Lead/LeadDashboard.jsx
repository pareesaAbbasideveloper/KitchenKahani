import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../../components/Topbar";
import axios from "axios";

export default function LeadDashboard() {
  const { tenure } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [events, setEvents] = useState([]);
  const [teamLeads, setTeamLeads] = useState([]);
  const [teams, setTeams] = useState([]);

  // UI States - Initialize from sessionStorage or default to "events"
  const [selectedTab, setSelectedTab] = useState(
    sessionStorage.getItem('leadDashboardActiveTab') || "events"
  );
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  // Form States
  const [newLead, setNewLead] = useState({ name: "", email: "", password: "" });
  const [newTeam, setNewTeam] = useState({ name: "", lead: "" });

  // Loading + Error
  const [loading, setLoading] = useState(false);
  const [buttonloading, setButtonLoading] = useState(false);
  const [error, setError] = useState("");

  const colors = {
    red: "#E62727",
    cream: "#F3F2EC",
    lightGray: "#DCDCDC",
    teal: "#1E93AB",
    darkText: "#1E293B",
  };

  const COLORS = {
    red: "#E62727",
    cream: "#F3F2EC",
    lightGray: "#DCDCDC",
    teal: "#1E93AB",
  };

  // Function to handle tab selection and save to sessionStorage
  const handleTabSelect = (tabName) => {
    setSelectedTab(tabName);
    sessionStorage.setItem('leadDashboardActiveTab', tabName);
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

  /* ---------- API CALLS ---------- */

  const fetchUserData = async () => {
    setLoading(true);
    setError("");
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/signin", { replace: true });
      return;
    }

    try {
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // accommodate different shapes
      const payload = res.data?.user || res.data;
      if (!payload) throw new Error("Empty response from server");

      console.log(payload);

      setUser(payload);
    } catch (err) {
      console.error("fetchUserData error:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      } else {
        setError("Failed to fetch user data. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchEventsData = async () => {
    if (!user?.tenureId?._id) {
      setEvents([]);
      return;
    }
    
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/events`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(res.data?.events || []);
    } catch (err) {
      console.error(
        "fetchEventsData error:",
        err.response?.data || err.message
      );
      setError("Could not load events. Server might be down.");
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchTeamLeads = async () => {
    if (!user?.tenureId?._id) {
      setTeamLeads([]);
      return;
    }
    
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/teamLeads`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTeamLeads(res.data?.leads || []);
      console.log("meow love kumi meow", res)
    } catch (err) {
      console.error(
        "handleFetchTeamLeads error:",
        err.response?.data || err.message
      );
      setError("Failed to fetch team leads.");
      setTeamLeads([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchTeams = async () => {
    if (!user?.tenureId?._id) {
      setTeams([]);
      return;
    }
    
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/teams`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(res.data?.teams);
      setTeams(res.data?.teams || []);
    } catch (err) {
      console.error(
        "handleFetchTeams error:",
        err.response?.data || err.message
      );
      setError("Failed to fetch teams.");
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- CRUD ---------- */

  const handleAddTeamLeadLead = async () => {
    if (!newLead.name.trim() || !newLead.email.trim() || !newLead.password.trim()) {
      return;
    }

    setButtonLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://community-backend-rouge.vercel.app/createTeamLead",
        {
          name: newLead.name.trim(),
          email: newLead.email.trim(),
          password: newLead.password.trim(),
          communityId: user?.communityId?._id,
          tenureId: user?.tenureId?._id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      await handleFetchTeamLeads(); // refresh leads list
      setNewLead({ name: "", email: "", password: "" });
      setShowLeadModal(false);
    } catch (err) {
      console.error("handleAddTeamLeadLead error:", err.response?.data || err.message);
      setError("Error creating team lead. Please try again.");
    } finally {
      setButtonLoading(false);
    }
  };

  const handleAddTeamLead = async () => {
    if (!newTeam.name.trim() || !newTeam.lead.trim()) return;

    setButtonLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://community-backend-rouge.vercel.app/createTeam",
        {
          name: newTeam.name.trim(),
          leadId: newTeam.lead.trim(), // send id
          communityId: user?.communityId?._id,
          tenureId: user?.tenureId?._id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // fetch teams after creating (and also refresh leads just in case backend populated).
      await handleFetchTeamLeads();
      await handleFetchTeams();
      setNewTeam({ name: "", lead: "" });
      setShowTeamModal(false);
    } catch (err) {
      console.error("handleAddTeamLead error:", err.response?.data || err.message);
      setError("Error creating team. Please try again.");
    } finally {
      setButtonLoading(false);
    }
  };

  /* ---------- EFFECTS ---------- */

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    // When user becomes available we fetch leads first (so team -> lead name lookup works)
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        await Promise.all([
          handleFetchTeamLeads(),
          handleFetchTeams(),
          fetchEventsData()
        ]);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
          supervisorName={`Lead : ${user?.name || ""}`}
        communityName={user?.communityId?.name || ""}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ ...sectionHeading, color: colors.teal }}>
          Tenure: {user?.tenureId?.name || tenure || ""}
        </h2>

        {/* Tabs - Updated to use handleTabSelect */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {["events", "teamLead", "team"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabSelect(tab)}
              style={{
                ...tabBtn,
                border:
                  selectedTab === tab
                    ? `2px solid ${colors.red}`
                    : `1px solid ${colors.lightGray}`,
                background: selectedTab === tab ? colors.red : colors.cream,
                color: selectedTab === tab ? "#fff" : colors.darkText,
              }}
            >
              {tab === "events"
                ? "Events"
                : tab === "teamLead"
                ? "Team Leads"
                : "Teams"}
            </button>
          ))}
        </div>

        {/* Events */}
        {selectedTab === "events" && (
          <div>
            <h3 style={sectionHeading}>Events</h3>
            {events.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No events found.</p>
            ) : (
              <div style={gridLayout}>
                {events.map((event, idx) => (
                  <div
                    key={event._id || idx}
                    style={eventCard}
                    onClick={() => {
                      if (user?.tenureId?._id && event?._id && event?.name) {
                        navigate(
                          `/leadevent/${user.tenureId._id}/${event._id}/${event.name}`
                        );
                      }
                    }}
                  >
                    <h3 style={{ marginBottom: 10, fontSize: 18, fontWeight: 600 }}>
                      {event.name || "Unnamed Event"}
                    </h3>
                    <p style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>
                      {event.description || "No description available"}
                    </p>
                    <span style={{ fontSize: 13, fontWeight: 400 }}>
                      {event.date ? new Date(event.date).toLocaleDateString() : "Date not set"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Team Leads */}
        {selectedTab === "teamLead" && (
          <div>
            <h3 style={sectionHeading}>Team Leads</h3>
            {teamLeads.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No team leads yet.</p>
            ) : (
              <div style={gridLayout}>
                {teamLeads.map((lead) => (
                  <div key={lead._id} style={cardStyle}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>
                        {lead.name || "Unnamed Lead"}
                      </div>
                      <div style={{ fontSize: 14, color: "#475569" }}>
                        {lead.email || "No email"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button onClick={() => setShowLeadModal(true)} style={btnStyle}>
              + Add Team Lead
            </button>
          </div>
        )}

        {/* Teams */}
        {selectedTab === "team" && (
          <div>
            <h3 style={sectionHeading}>Teams</h3>
            {teams.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No teams yet.</p>
            ) : (
              <div style={gridLayout}>
                {teams.map((team, idx) => (
                  <div key={team._id || idx} style={cardStyle}>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 600 }}>
                        {team.name || "Unnamed Team"}
                      </div>
                      <div style={{ fontSize: 14, color: "#475569" }}>
                        Lead: {team.leadId?.name || "No lead assigned"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button onClick={() => setShowTeamModal(true)} style={btnStyle}>
              + Add Team
            </button>
          </div>
        )}
      </div>

      {/* Loading Modal */}
      {loading && <LoadingModal text="Loading, please wait..." />}

      {/* Error Modal */}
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

      {/* Lead Modal */}
      {showLeadModal && (
        <Modal onClose={() => setShowLeadModal(false)}>
          <h3 style={{ marginBottom: 16 }}>Add Team Lead</h3>
          <input
            type="text"
            placeholder="Name"
            value={newLead.name}
            onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email"
            value={newLead.email}
            onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={newLead.password}
            onChange={(e) =>
              setNewLead({ ...newLead, password: e.target.value })
            }
            style={inputStyle}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button
              disabled={buttonloading}
              style={btnStyle}
              onClick={handleAddTeamLeadLead}
            >
              {buttonloading ? "Saving..." : "Save"}
            </button>
            <button
              style={{
                ...btnStyle,
                background: colors.lightGray,
                color: "#000",
              }}
              onClick={() => setShowLeadModal(false)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {/* Team Modal */}
      {showTeamModal && (
        <Modal onClose={() => setShowTeamModal(false)}>
          <h3 style={{ marginBottom: 16 }}>Add Team</h3>
          <input
            type="text"
            placeholder="Team Name"
            value={newTeam.name}
            onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
            style={inputStyle}
          />
          <select
            value={newTeam.lead}
            onChange={(e) => setNewTeam({ ...newTeam, lead: e.target.value })}
            style={inputStyle}
          >
            <option value="">Select Lead</option>
            {teamLeads.map((lead) => (
              <option key={lead._id} value={lead._id}>
                {lead.name || "Unnamed Lead"}
              </option>
            ))}
          </select>
          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <button
              disabled={buttonloading || !newTeam.lead}
              style={{
                ...btnStyle,
                background: buttonloading || !newTeam.lead ? colors.lightGray : btnStyle.background,
                cursor: buttonloading || !newTeam.lead ? "not-allowed" : "pointer"
              }}
              onClick={handleAddTeamLead}
            >
              {buttonloading ? "Saving..." : "Save"}
            </button>
            <button
              style={{
                ...btnStyle,
                background: colors.lightGray,
                color: "#000",
              }}
              onClick={() => setShowTeamModal(false)}
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ---------- styles ---------- */

const center = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const tabBtn = {
  padding: "10px 20px",
  borderRadius: 12,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.2s ease",
};

const sectionHeading = {
  marginBottom: 20,
  color: "#1E293B",
  fontSize: 22,
  fontWeight: 600,
};

const gridLayout = {
  display: "grid",
  gap: "20px",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
};

const cardStyle = {
  padding: "16px",
  borderRadius: 12,
  background: "#fff",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  transition: "transform 0.2s ease",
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
  marginTop: 16,
  transition: "all 0.2s ease",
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
  transition: "transform 0.2s ease",
  cursor: "pointer",
};

const inputStyle = {
  padding: "10px",
  borderRadius: 8,
  border: "1px solid #D1D5DB",
  outline: "none",
  fontSize: 14,
  width: "100%",
  marginBottom: "10px",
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
};

const modalWrapper = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "#fff",
  padding: "20px",
  borderRadius: 12,
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  minWidth: "300px",
};

/* ---------- Modal Component ---------- */
const Modal = ({ children, onClose }) => (
  <div style={modalWrapper} onClick={onClose}>
    <div style={modalBox} onClick={(e) => e.stopPropagation()}>
      {children}
    </div>
  </div>
);