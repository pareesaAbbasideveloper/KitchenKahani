import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../../components/Topbar";
import React, { useState, useEffect } from "react";
import axios from "axios";

// Palette: https://colorhunt.co/palette/e62727f3f2ecdcdcdc1e93ab
const COLORS = {
  red: "#E62727",
  cream: "#F3F2EC",
  lightGray: "#DCDCDC",
  teal: "#1E93AB",
};

export default function LeadEvent() {
  const { tenureId, eventId, eventname } = useParams();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState(null);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [teams, setTeams] = useState([]);

  // Add Task modal
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Assign modal state
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assigningTaskId, setAssigningTaskId] = useState(null);
  const [selectedLeadId, setSelectedLeadId] = useState(null);

  // fetch user data
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    try {
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) localStorage.removeItem("token");
      setError("Failed to load user data.");
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // fetch task data
  const handleFetchTask = async () => {
    setSaving(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const communityId = user.communityId?._id;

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
      setSaving(false);
    }
  };

  useEffect(() => {
    if (user) handleFetchTask();
  }, [user]);

  // fetch teams data
  const handleFetchTeams = async () => {
    if (!user?.tenureId?._id) return;
    setError("");
    
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${user.tenureId._id}/teams`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTeams(res.data?.teams || []);
    } catch (err) {
      console.error("handleFetchTeams error:", err.response?.data || err.message);
      setError("Failed to fetch teams.");
    }
  };

  useEffect(() => {
    if (user?.tenureId?._id) {
      handleFetchTeams();
    }
  }, [user]);

  // assign task function
  const handleAssignTask = async () => {
    if (!selectedLeadId) {
      setError("Please select a team lead to assign the task.");
      return;
    }

    setButtonLoading(true);
    setError(null);
    setSuccess(null);
    
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://community-backend-rouge.vercel.app/assigntasktoTeamLead",
        {
          taskId: assigningTaskId,
          teamLeadId: selectedLeadId,
          presidentId: user.id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("✅ Task assigned successfully!");
      handleFetchTask();
      
      // Close modal after a brief delay to show success
      setTimeout(() => {
        setAssignModalOpen(false);
        setAssigningTaskId(null);
        setSelectedLeadId(null);
      }, 1000);
      
    } catch (err) {
      console.error("Assignment error:", err.response?.data || err.message);
      setError("Error assigning task. Please try again.");
    } finally {
      setButtonLoading(false);
    }
  };

  const openAssignModal = (taskId) => {
    const task = tasks.find(t => t._id === taskId);
    setAssigningTaskId(taskId);
    setSelectedLeadId(task?.assignedLead?.id ?? null);
    setAssignModalOpen(true);
    setError(null);
    setSuccess(null);
  };

  // Placeholder for add task function
  const handleAddTask = async () => {
    // Implementation for adding tasks would go here
    setError("Add task functionality not implemented yet.");
  };

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={user ? `Lead: ${user?.name}` : "Supervisor"}
        communityName={user?.communityId?.name || ""}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        {/* Event Title */}
        <h2
          style={{
            marginBottom: 24,
            color: COLORS.teal,
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          {eventname || "Event Tasks"}
        </h2>

        {/* Global Error/Success Messages */}
        {error && (
          <div style={{
            padding: "12px 16px",
            background: "#FEF2F2",
            border: "1px solid #FECACA",
            borderRadius: 8,
            color: "#DC2626",
            marginBottom: 20,
            fontWeight: 500
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            padding: "12px 16px",
            background: "#F0FDF4",
            border: "1px solid #BBF7D0",
            borderRadius: 8,
            color: "#16A34A",
            marginBottom: 20,
            fontWeight: 500
          }}>
            {success}
          </div>
        )}

        <div
          style={{
            background: "#FFFFFF",
            borderRadius: 16,
            padding: "24px",
            marginBottom: "20px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <h3
              style={{
                margin: 0,
                color: "#1E293B",
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              Tasks {saving && <span style={{fontSize: 14, color: COLORS.teal}}>Loading...</span>}
            </h3>
          </div>

          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                marginBottom: "12px",
                background: task.completed ? "#E6FFFA" : "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  onClick={() => openAssignModal(task._id)}
                  disabled={saving}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    background: saving ? COLORS.lightGray : COLORS.cream,
                    border: `1px solid ${COLORS.lightGray}`,
                    color: "#0F172A",
                    fontWeight: 600,
                    cursor: saving ? "not-allowed" : "pointer",
                    opacity: saving ? 0.6 : 1,
                  }}
                >
                  {saving ? "Loading..." : "Assign Task"}
                </button>

                <div>
                  <h4
                    style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}
                  >
                    {task.title}
                  </h4>
                  <p style={{ fontSize: 14, opacity: 0.85, margin: 0 }}>
                    {task.description}
                  </p>

                  <div style={{ marginTop: 8, fontSize: 13, color: "#475569" }}>
                    {task?.assignedToTeamLead ? (
                      <>
                        Currently assigned to:{" "}
                        <span style={{ color: COLORS.teal, fontWeight: 700 }}>
                          {task.assignedToTeamLead.name}
                        </span>
                      </>
                    ) : (
                      <span style={{ color: "#6B7280", fontStyle: "italic" }}>
                        Currently assigned to: None
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Modal (placeholder) */}
      {showModal && (
        <div style={overlay}>
          <div style={modalBox}>
            <h2 style={{ marginBottom: 16, fontSize: 20, fontWeight: 700 }}>
              Add New Task
            </h2>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              placeholder="Task Title"
              style={modalInput}
            />
            <textarea
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
              placeholder="Task Description"
              rows="3"
              style={modalInput}
            />
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={handleAddTask} style={btnStyle}>
                Save
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setNewTask({ title: "", description: "" });
                }}
                style={{
                  ...btnStyle,
                  background: COLORS.lightGray,
                  color: "#0F172A",
                  fontWeight: 600,
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assign Lead Modal */}
      {assignModalOpen && (
        <div style={overlay}>
          <div style={modalBox}>
            <h2 style={{ marginBottom: 12, fontSize: 20, fontWeight: 700 }}>
              Assign Task
            </h2>
            <p style={{ marginTop: 0, marginBottom: 14, color: "#475569" }}>
              Select a lead to assign this task:
            </p>

            {/* Error display in modal */}
            {error && (
              <div style={{
                padding: "10px",
                background: "#FEF2F2",
                border: "1px solid #FECACA",
                borderRadius: 8,
                color: "#DC2626",
                marginBottom: 16,
                fontSize: 14
              }}>
                {error}
              </div>
            )}

            {/* Success display in modal */}
            {success && (
              <div style={{
                padding: "10px",
                background: "#F0FDF4",
                border: "1px solid #BBF7D0",
                borderRadius: 8,
                color: "#16A34A",
                marginBottom: 16,
                fontSize: 14
              }}>
                {success}
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                marginBottom: 12,
                maxHeight: "300px",
                overflowY: "auto",
              }}
            >
              {teams.length === 0 ? (
                <div style={{ padding: "20px", textAlign: "center", color: "#6B7280" }}>
                  No teams available
                </div>
              ) : (
                teams.map((team) => (
                  <label
                    key={team.leadId._id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "10px 12px",
                      borderRadius: 10,
                      border:
                        selectedLeadId === team.leadId._id
                          ? `2px solid ${COLORS.red}`
                          : `1px solid ${COLORS.lightGray}`,
                      background:
                        selectedLeadId === team.leadId._id ? "#FFF5F5" : "#fff",
                      cursor: buttonLoading ? "not-allowed" : "pointer",
                      opacity: buttonLoading ? 0.6 : 1,
                    }}
                  >
                    <input
                      type="radio"
                      name="assignLead"
                      checked={selectedLeadId === team.leadId._id}
                      onChange={() => !buttonLoading && setSelectedLeadId(team.leadId._id)}
                      disabled={buttonLoading}
                      style={{ transform: "scale(1.2)" }}
                    />
                    <div>
                      <div style={{ fontWeight: 700 }}>{team.leadId.name}</div>
                      <div style={{ fontSize: 13, color: "#475569" }}>
                        {team.names}
                      </div>
                    </div>
                  </label>
                ))
              )}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={handleAssignTask}
                disabled={buttonLoading || !selectedLeadId}
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: buttonLoading 
                    ? COLORS.lightGray 
                    : `linear-gradient(90deg, ${COLORS.teal}, ${COLORS.red})`,
                  color: "#fff",
                  fontWeight: 700,
                  border: "none",
                  cursor: buttonLoading ? "not-allowed" : "pointer",
                  opacity: buttonLoading ? 0.7 : 1,
                  minWidth: "100px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px"
                }}
              >
                {buttonLoading ? (
                  <>
                    <div style={{
                      width: "16px",
                      height: "16px",
                      border: "2px solid transparent",
                      borderTop: "2px solid white",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite"
                    }} />
                    Assigning...
                  </>
                ) : (
                  "Assign"
                )}
              </button>
              <button
                onClick={() => {
                  setAssignModalOpen(false);
                  setAssigningTaskId(null);
                  setSelectedLeadId(null);
                  setError(null);
                }}
                disabled={buttonLoading}
                style={{
                  padding: "10px 14px",
                  borderRadius: 10,
                  background: COLORS.lightGray,
                  color: "#0F172A",
                  fontWeight: 700,
                  border: "none",
                  cursor: buttonLoading ? "not-allowed" : "pointer",
                  opacity: buttonLoading ? 0.6 : 1,
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CSS for loading animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

/* Styles used by this component (JS objects) */
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.45)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "#FFFFFF",
  padding: "28px",
  borderRadius: 16,
  width: "440px",
  maxWidth: "90vw",
  boxShadow: "0px 6px 18px rgba(0,0,0,0.18)",
};

const modalInput = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  border: "1px solid #E2E8F0",
  borderRadius: 10,
  fontSize: 15,
};

const btnStyle = {
  padding: "12px 18px",
  background: `linear-gradient(90deg,#1E93AB,#E62727)`,
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 15,
};