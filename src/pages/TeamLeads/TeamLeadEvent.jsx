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

export default function TeamLeadEvent() {
  const { tenureId, eventId, eventname } = useParams();
  const navigate = useNavigate();
  
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assigningTaskId, setAssigningTaskId] = useState(null);
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [buttonLoading, setButtonLoading] = useState(false);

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
      setError("Failed to load user data.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks assigned to this team lead ONLY
  const handleFetchTasks = async () => {
    if (!user || !eventId) return;
    
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/gettasks",
        {
          userId: user._id || user.id,
          role: user.role,
          eventId: eventId,
          // Remove teamLeadId filter - let backend handle it based on role
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Tasks API Response:", res.data); // Debug log
      
      const tasksData = res.data.tasks || [];
      
      // Filter tasks to show only those assigned to this team lead
      const teamLeadTasks = tasksData.filter(task => {
        // Check if task is assigned to this team lead
        const isAssignedToMe = task.assignedToTeamLead && 
          (task.assignedToTeamLead._id === user._id || 
           task.assignedToTeamLead.id === user._id ||
           task.assignedToTeamLead._id === user.id ||
           task.assignedToTeamLead.id === user.id);
        
        return isAssignedToMe;
      });
      
      console.log("Filtered tasks for team lead:", teamLeadTasks); // Debug log
      setTasks(teamLeadTasks);
    } catch (err) {
      console.error("Error fetching tasks:", err.response?.data || err.message);
      setError("Failed to fetch tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch team members
  const handleFetchTeamMembers = async () => {
    if (!user?._id && !user?.id) return;

    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoading(true);
    try {
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/members/lead/${user._id || user.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Team members response:", res.data); // Debug log
      setTeamMembers(res.data.members || []);
    } catch (err) {
      console.error("Error fetching team members:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/signin", { replace: true });
      }
      setError("Failed to fetch team members.");
    } finally {
      setLoading(false);
    }
  };

  // Assign task to team member
  const handleAssignTaskToMember = async () => {
    if (!selectedMemberId) {
      setError("Please select a team member to assign the task.");
      return;
    }

    setButtonLoading(true);
    setError("");
    setSuccess("");
    
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://community-backend-rouge.vercel.app/assignTaskToMember",
        {
          taskId: assigningTaskId,
          memberId: selectedMemberId,
          teamLeadId: user._id || user.id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess("✅ Task assigned to team member successfully!");
      handleFetchTasks(); // Refresh tasks list
      
      setTimeout(() => {
        setAssignModalOpen(false);
        setAssigningTaskId(null);
        setSelectedMemberId(null);
        setSuccess(""); // Clear success message after modal close
      }, 1500);
      
    } catch (err) {
      console.error("Assignment error:", err.response?.data || err.message);
      setError("Error assigning task to member. Please try again.");
    } finally {
      setButtonLoading(false);
    }
  };

  const openAssignModal = (taskId) => {
    const task = tasks.find(t => t._id === taskId);
    setAssigningTaskId(taskId);
    setSelectedMemberId(task?.assignedToMember?._id || task?.assignedToMember?.id || null);
    setAssignModalOpen(true);
    setError("");
    setSuccess("");
  };

  // Get assigned member name for display
  const getAssignedMemberName = (task) => {
    if (task?.assignedToMember?.name) {
      return task.assignedToMember.name;
    }
    return "Not assigned";
  };

  // Get assigned by name for display
  const getAssignedByName = (task) => {
    if (task?.assignedToTeamLead?.name) {
      return task.assignedToTeamLead.name;
    }
    return "Unknown";
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  useEffect(() => {
    if (user && eventId) {
      handleFetchTasks();
      handleFetchTeamMembers();
    }
  }, [user, eventId]);

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={user ? `Team Lead: ${user?.name}` : "Team Lead"}
        communityName={user?.communityId?.name || ""}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        {/* Global Messages */}
        {error && (
          <div style={messageStyle.error}>
            {error}
            <button onClick={() => setError("")} style={closeMessageButton}>
              ×
            </button>
          </div>
        )}
        
        {success && (
          <div style={messageStyle.success}>
            {success}
            <button onClick={() => setSuccess("")} style={closeMessageButton}>
              ×
            </button>
          </div>
        )}

        <h2 style={titleStyle}>
          Event: {eventname || "Loading..."}
        </h2>

        <div style={tasksContainerStyle}>
          <div style={tasksHeaderStyle}>
            <h3 style={tasksTitleStyle}>
              Tasks Assigned to You 
              {loading && <span style={loadingTextStyle}>Loading...</span>}
            </h3>
            <button 
              onClick={handleFetchTasks}
              style={refreshButtonStyle}
              disabled={loading}
            >
              ↻ Refresh
            </button>
          </div>

          {tasks.length === 0 ? (
            <p style={noTasksStyle}>
              {loading ? "Loading tasks..." : "No tasks assigned to you for this event."}
            </p>
          ) : (
            tasks.map((task) => (
              <div key={task._id} style={taskCardStyle(task.completed)}>
                <div style={taskContentStyle}>
                  <button
                    onClick={() => openAssignModal(task._id)}
                    disabled={loading}
                    style={assignButtonStyle(loading)}
                  >
                    {loading ? "..." : "Assign to Member"}
                  </button>

                  <div style={taskDetailsStyle}>
                    <h4 style={taskTitleStyle}>{task.title}</h4>
                    <p style={taskDescriptionStyle}>{task.description}</p>

                    <div style={assignmentStatusStyle}>
                      <div>
                        <strong>Assigned to you by:</strong>{" "}
                        <span style={assignedNameStyle}>
                          {getAssignedByName(task)}
                        </span>
                      </div>
                      
                      <div style={{marginTop: 4}}>
                        <strong>Currently assigned to member:</strong>{" "}
                        {task?.assignedToMember ? (
                          <span style={assignedNameStyle}>
                            {getAssignedMemberName(task)}
                          </span>
                        ) : (
                          <span style={notAssignedStyle}>
                            Not assigned to any member
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Assign Member Modal */}
      {assignModalOpen && (
        <div style={overlayStyle}>
          <div style={assignModalStyle}>
            <div style={modalHeaderStyle}>
              <h2 style={modalTitleStyle}>Assign Task to Team Member</h2>
              <button
                onClick={() => {
                  setAssignModalOpen(false);
                  setAssigningTaskId(null);
                  setSelectedMemberId(null);
                  setError("");
                  setSuccess("");
                }}
                style={closeButtonStyle}
                disabled={buttonLoading}
              >
                ×
              </button>
            </div>

            {error && <div style={modalMessageStyle.error}>{error}</div>}
            {success && <div style={modalMessageStyle.success}>{success}</div>}

            <p style={modalSubtitleStyle}>
              Select a team member to assign this task:
            </p>

            <div style={membersListStyle}>
              {teamMembers.length === 0 ? (
                <p style={noMembersStyle}>
                  {loading ? "Loading team members..." : "No team members available in your team."}
                </p>
              ) : (
                teamMembers.map((member) => {
                  const isSelected = selectedMemberId === member._id;
                  return (
                    <div
                      key={member._id}
                      onClick={() => !buttonLoading && setSelectedMemberId(member._id)}
                      style={memberOptionStyle(isSelected, buttonLoading)}
                    >
                      <div style={avatarStyle(isSelected)}>
                        {member.name ? member.name.split(' ').map(n => n[0]).join('').toUpperCase() : "?"}
                      </div>
                      <div style={memberInfoStyle}>
                        <div style={memberNameStyle}>{member.name}</div>
                        <div style={memberEmailStyle}>{member.email}</div>
                      </div>
                      <input
                        type="radio"
                        name="assignMember"
                        checked={isSelected}
                        onChange={() => !buttonLoading && setSelectedMemberId(member._id)}
                        disabled={buttonLoading}
                        style={radioStyle}
                      />
                    </div>
                  );
                })
              )}
            </div>

            <div style={modalActionsStyle}>
              <button
                onClick={() => {
                  setAssignModalOpen(false);
                  setAssigningTaskId(null);
                  setSelectedMemberId(null);
                  setError("");
                  setSuccess("");
                }}
                disabled={buttonLoading}
                style={cancelButtonStyle(buttonLoading)}
              >
                Cancel
              </button>
              <button
                onClick={handleAssignTaskToMember}
                disabled={!selectedMemberId || buttonLoading}
                style={assignConfirmButtonStyle(selectedMemberId, buttonLoading)}
              >
                {buttonLoading ? (
                  <>
                    <div style={spinnerStyle} />
                    Assigning...
                  </>
                ) : (
                  "Assign to Member"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Styles
const overlayStyle = {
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

const messageStyle = {
  error: {
    padding: "12px 16px",
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: 8,
    color: "#DC2626",
    marginBottom: 20,
    fontWeight: 500,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  success: {
    padding: "12px 16px",
    background: "#F0FDF4",
    border: "1px solid #BBF7D0",
    borderRadius: 8,
    color: "#16A34A",
    marginBottom: 20,
    fontWeight: 500,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }
};

const closeMessageButton = {
  background: "transparent",
  border: "none",
  fontSize: "18px",
  fontWeight: "bold",
  cursor: "pointer",
  color: "inherit",
};

const titleStyle = {
  marginBottom: 24,
  color: COLORS.teal,
  fontSize: 28,
  fontWeight: 700,
};

const tasksContainerStyle = {
  background: "#FFFFFF",
  borderRadius: 16,
  padding: "24px",
  marginBottom: "20px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
};

const tasksHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
};

const tasksTitleStyle = {
  margin: 0,
  color: "#1E293B",
  fontSize: 20,
  fontWeight: 600,
};

const loadingTextStyle = {
  fontSize: 14,
  color: COLORS.teal,
  fontWeight: "normal",
  marginLeft: 10
};

const refreshButtonStyle = {
  padding: "8px 12px",
  borderRadius: 6,
  background: COLORS.cream,
  border: `1px solid ${COLORS.lightGray}`,
  color: "#0F172A",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: 14,
};

const noTasksStyle = {
  color: "#6B7280",
  textAlign: "center",
  padding: "40px 20px",
  fontStyle: "italic"
};

const taskCardStyle = (completed) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px",
  marginBottom: "12px",
  background: completed ? "#E6FFFA" : "#F8FAFC",
  border: "1px solid #E2E8F0",
  borderRadius: 10,
  transition: "all 0.2s ease",
});

const taskContentStyle = {
  display: "flex",
  alignItems: "flex-start",
  gap: 16,
  width: "100%",
};

const assignButtonStyle = (isLoading) => ({
  padding: "10px 14px",
  borderRadius: 8,
  background: isLoading ? COLORS.lightGray : COLORS.teal,
  border: `1px solid ${COLORS.lightGray}`,
  color: "#FFFFFF",
  fontWeight: 600,
  cursor: isLoading ? "not-allowed" : "pointer",
  fontSize: 14,
  minWidth: "150px",
  opacity: isLoading ? 0.6 : 1,
  whiteSpace: "nowrap",
});

const taskDetailsStyle = {
  flex: 1,
};

const taskTitleStyle = {
  fontSize: 16,
  fontWeight: 600,
  marginBottom: 6,
  marginTop: 0,
  color: "#1E293B",
};

const taskDescriptionStyle = {
  fontSize: 14,
  color: "#64748B",
  margin: "0 0 8px 0",
  lineHeight: 1.4,
};

const assignmentStatusStyle = {
  marginTop: 8,
  fontSize: 13,
  color: "#475569",
  lineHeight: 1.5,
};

const assignedNameStyle = {
  color: COLORS.teal,
  fontWeight: 700,
};

const notAssignedStyle = {
  color: "#EF4444",
  fontStyle: "italic",
};

const assignModalStyle = {
  background: "#FFFFFF",
  padding: "28px",
  borderRadius: 16,
  width: "520px",
  maxWidth: "90vw",
  boxShadow: "0px 6px 18px rgba(0,0,0,0.18)",
  maxHeight: "90vh",
  overflowY: "auto",
};

const modalHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 16,
};

const modalTitleStyle = {
  margin: 0,
  fontSize: 20,
  fontWeight: 700,
  color: "#0F172A",
};

const closeButtonStyle = {
  background: "transparent",
  border: "none",
  fontSize: "24px",
  fontWeight: 600,
  color: "#64748B",
  cursor: "pointer",
  opacity: 0.7,
  transition: "opacity 0.2s ease",
};

const modalMessageStyle = {
  error: {
    padding: "10px",
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: 8,
    color: "#DC2626",
    marginBottom: 16,
    fontSize: 14
  },
  success: {
    padding: "10px",
    background: "#F0FDF4",
    border: "1px solid #BBF7D0",
    borderRadius: 8,
    color: "#16A34A",
    marginBottom: 16,
    fontSize: 14
  }
};

const modalSubtitleStyle = {
  margin: "0 0 18px",
  color: "#475569",
  fontSize: 15,
  lineHeight: 1.4,
};

const membersListStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
  marginBottom: 20,
  maxHeight: "300px",
  overflowY: "auto",
};

const noMembersStyle = {
  textAlign: "center",
  color: "#6B7280",
  padding: "20px",
  fontStyle: "italic",
};

const memberOptionStyle = (isSelected, isLoading) => ({
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "12px",
  borderRadius: 10,
  cursor: isLoading ? "not-allowed" : "pointer",
  border: isSelected ? `2px solid ${COLORS.teal}` : `1px solid ${COLORS.lightGray}`,
  background: isSelected ? "#ECFEFF" : "#fff",
  opacity: isLoading ? 0.6 : 1,
  transition: "all 0.2s ease",
});

const avatarStyle = (isSelected) => ({
  width: 40,
  height: 40,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: isSelected ? COLORS.teal : COLORS.lightGray,
  color: isSelected ? "#fff" : "#0F172A",
  fontWeight: 700,
  fontSize: 14,
});

const memberInfoStyle = {
  flex: 1,
};

const memberNameStyle = {
  fontWeight: 600,
  fontSize: 15,
  color: "#0F172A",
  marginBottom: 2,
};

const memberEmailStyle = {
  fontSize: 13,
  color: "#6B7280",
};

const radioStyle = {
  transform: "scale(1.2)",
  cursor: "pointer",
};

const modalActionsStyle = {
  display: "flex",
  gap: 12,
  justifyContent: "flex-end",
};

const cancelButtonStyle = (isLoading) => ({
  padding: "12px 20px",
  borderRadius: 10,
  background: COLORS.lightGray,
  color: "#0F172A",
  fontWeight: 700,
  border: "none",
  cursor: isLoading ? "not-allowed" : "pointer",
  opacity: isLoading ? 0.6 : 1,
  minWidth: "100px",
});

const assignConfirmButtonStyle = (hasSelection, isLoading) => ({
  padding: "12px 20px",
  borderRadius: 10,
  background: hasSelection && !isLoading ? COLORS.teal : COLORS.lightGray,
  color: "#fff",
  fontWeight: 700,
  border: "none",
  cursor: hasSelection && !isLoading ? "pointer" : "not-allowed",
  opacity: isLoading ? 0.7 : 1,
  minWidth: "160px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
});

const spinnerStyle = {
  width: "16px",
  height: "16px",
  border: "2px solid transparent",
  borderTop: "2px solid white",
  borderRadius: "50%",
  animation: "spin 1s linear infinite",
};