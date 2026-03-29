import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Topbar from "../components/Topbar";
import axios from "axios";

export default function SupervisorTask() {
  const { tenureId, eventId, eventname } = useParams();
  const [tasks, setTasks] = useState([]);

  console.log("Tenure ID:", tenureId);
  console.log("Event ID:", eventId);
  console.log("Event NAME:", eventname);

  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);



  // fetch user
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoadingUser(true);
    setError(null);

    try {
      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/getUserData",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(res.data);
      setUser(res.data);
    } catch (err) {
      if (err.response?.status === 401) localStorage.removeItem("token");
      setError("❌ Failed to fetch user data.");
    } finally {
      setLoadingUser(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  // add task ( task behj rahe )

  const handleAddTask = async () => {
    setSaving(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const communityId = user.community._id;

      const res = await axios.post(
        "https://community-backend-rouge.vercel.app/tasks",

        {
          title: newTask.title,
          description: newTask.description,
          supervisorId: user.id,
          eventId,
          tenureId,
        },

        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log(res);

      handleFetchTask();
      setNewTask("");
      setShowModal(false);
    } catch (err) {
      setError("❌ Error adding tenure.");
    } finally {
      setSaving(false);
    }
  };

  // fetch task data

  const handleFetchTask = async () => {
    setSaving(true);
    setError(null);

    try {
      const token = localStorage.getItem("token");
      const communityId = user.community._id;

      const res = await axios.post(
        // post se bhi chezaai mangwa sakte hain.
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

      // await fetchTenureData();
    } catch (err) {
      setError("❌ Error adding tenure.");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (user) handleFetchTask();
  }, [user]);

  const handleDeleteTask = async (taskId) => {
    setDeleting(true);
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `https://community-backend-rouge.vercel.app/tasks/${taskId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Refresh the task list after deletion
      handleFetchTask();
    } catch (err) {
      console.error("❌ Error deleting task:", err);
      setError("❌ Failed to delete task.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={user ? `Supervisor: ${user?.name}` : "Supervisor"}
        communityName={user?.community?.name || ""}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        <h3
          style={{
            marginBottom: 24,
            color: "#0F172A",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Event: {eventname}
        </h3>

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
              marginBottom: 20,
              color: "#1E293B",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Tasks
          </h3>
          {tasks.map((task, index) => (
            <div
              key={task._id || index}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                marginBottom: "12px",
                background: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: 10,
              }}
            >
              <div>
                <h4 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
                  {task.title}
                </h4>
                <p style={{ fontSize: 14, opacity: 0.8 }}>{task.description}</p>
              </div>

              <button
                onClick={() => handleDeleteTask(task._id)}
                style={{
                  background: "#E62727",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  padding: "6px 12px",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
              {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))}

          <button
            onClick={() => setShowModal(true)}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "10px",
              background: "linear-gradient(90deg,#1E93AB,#0F6C83)",
              color: "#FFFFFF",
              fontWeight: 600,
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            + Add Task
          </button>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div style={overlay}>
          <div style={modalBox}>
            <h2 style={{ marginBottom: 20, fontSize: 22, fontWeight: 600 }}>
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
            <div style={{ display: "flex", gap: "12px" }}>
              <button onClick={handleAddTask} style={saveBtn} disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setShowModal(false)}
                style={cancelBtnStyle}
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

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalBox = {
  background: "#FFFFFF",
  padding: "32px",
  borderRadius: 16,
  width: "420px",
  boxShadow: "0px 6px 18px rgba(0,0,0,0.2)",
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
  flex: 1,
  padding: "14px",
  background: "linear-gradient(90deg,#1E93AB,#0F6C83)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 16,
};

const cancelBtnStyle = {
  flex: 1,
  padding: "14px",
  background: "#F1F5F9",
  color: "#475569",
  fontWeight: 600,
  borderRadius: 10,
  border: "1px solid #CBD5E1",
  cursor: "pointer",
  fontSize: 16,
};

const saveBtn = {
  width: "100%",
  padding: "12px",
  background: "#1E93AB",
  color: "#fff",
  fontWeight: 600,
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
};
