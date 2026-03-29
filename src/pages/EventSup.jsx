import { useParams, useNavigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import React, { useState, useEffect } from "react";
import axios from "axios";

export default function EventSup() {
  const { tenure } = useParams();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isLeadCreated, setisLeadCreated] = useState(false);
  const [user, setUser] = useState(null);
  const [tenureData, setTenureData] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [loadingAction, setLoadingAction] = useState(false);
  const [error, setError] = useState(null);

  const [leadForm, setLeadForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    date: "",
  });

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

  // fetch events
  const fetchEventsData = async () => {
    setLoadingEvents(true);
    setError(null);
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    try {
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/tenures/${tenure}/events`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents(res.data.events || []);
      console.log("meow", res)
    } catch (err) {
      console.log("error", err)
      setError("Unable to load events. Please try again later.");
    } finally {
      setLoadingEvents(false);
    }
  };

  // fetch tenure
  const fetchTenureById = async () => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    try {
      const res = await axios.get(
        `https://community-backend-rouge.vercel.app/communities/${tenure}/tenuresById`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTenureData(res.data.tenure);
    } catch (err) {
      setError("Unable to fetch tenure details.");
    } finally {
      setLoading(false);
    }
  };

  // create event
  const handleAddEvent = async () => {
    if (!newEvent.name.trim() || !newEvent.description.trim() || !newEvent.date) {
      return alert("Please fill in all event fields.");
    }

    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoadingAction(true);
    try {
      await axios.post(
        "https://community-backend-rouge.vercel.app/createEvent",
        {
          tenureId: tenure,
          name: newEvent.name,
          description: newEvent.description,
          date: newEvent.date,
          createdBy: user?._id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchEventsData();
      setShowModal(false);
      setNewEvent({ name: "", description: "", date: "" }); // clear form
    } catch (err) {
      setError("Error creating event. Try again later.");
    } finally {
      setLoadingAction(false);
    }
  };

  // create president
  const handleCreatePresident = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) return navigate("/signin", { replace: true });

    setLoadingAction(true);
    try {
      await axios.post(
        "https://community-backend-rouge.vercel.app/createPresident",
        {
          name: leadForm.name,
          email: leadForm.email,
          password: leadForm.password,
          tenureId: tenure,
          communityId: user?.community._id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setisLeadCreated(true);
      fetchTenureById();
    } catch (err) {
      setError("Failed to create president. Try again later.");
    } finally {
      setLoadingAction(false);
    }
  };

  useEffect(() => {
    fetchTenureById();
    fetchEventsData();
  }, []);

  useEffect(() => {
    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div style={centerBox}>
        <h2 style={{ color: "#1E93AB" }}>Loading tenure...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={centerBox}>
        <h3 style={{ color: "#E62727" }}>{error}</h3>
        <button style={btnStyle} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: "#F9FAFB", minHeight: "100vh" }}>
      <Topbar
        supervisorName={`Supervisor : ${user?.name}` || "Supervisor"}
        communityName={`${user?.community?.name || ""}`}
      />

      <div style={{ padding: "40px", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={titleStyle}>Tenure: {tenureData.name}</h2>

        {tenureData.presidentId == undefined ? (
          <div style={cardBox}>
            <h3 style={sectionTitle}>Enter Lead Credentials</h3>
            <form
              onSubmit={handleCreatePresident}
              style={{ display: "flex", flexDirection: "column", gap: 20 }}
            >
              <input
                type="text"
                placeholder="Name"
                value={leadForm.name}
                onChange={(e) =>
                  setLeadForm({ ...leadForm, name: e.target.value })
                }
                style={inputStyle}
              />
              <input
                type="email"
                placeholder="Email"
                value={leadForm.email}
                onChange={(e) =>
                  setLeadForm({ ...leadForm, email: e.target.value })
                }
                style={inputStyle}
              />
              <input
                type="password"
                placeholder="Password"
                value={leadForm.password}
                onChange={(e) =>
                  setLeadForm({ ...leadForm, password: e.target.value })
                }
                style={inputStyle}
              />
              <button type="submit" style={btnStyle} disabled={loadingAction}>
                {loadingAction ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        ) : (
          <div>
            <h3 style={sectionTitle}>Events</h3>
            {loadingEvents ? (
              <p>Loading events...</p>
            ) : events.length === 0 ? (
              <p style={{ color: "#6B7280" }}>No events yet. Add one below!</p>
            ) : (
              <div style={gridBox}>
                {events.map((event, index) => (
                  <div
                    key={index}
                    style={eventCard}
                    onClick={() => navigate(`/supervisortask/${tenure}/${event._id}/${event.name}`)} 
                  >
                    <h3 style={{ marginBottom: 10, fontSize: 18, fontWeight: 600 }}>
                      {event.name}
                    </h3>
                    <p style={{ marginBottom: 8, fontSize: 14, opacity: 0.9 }}>
                      {event.description}
                    </p>
                    <span style={{ fontSize: 13, fontWeight: 400 }}>
                      {event.date}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Plus Card */}
            <div
              onClick={() => setShowModal(true)}
              style={plusCard}
            >
              +
            </div>
          </div>
        )}
      </div>

      {/* Modal for adding new event */}
      {showModal && (
        <div style={overlay}>
          <div style={modalBox}>
            <h2 style={{ marginBottom: 20, fontSize: 22, fontWeight: 600 }}>
              Add New Event
            </h2>
            <input
              type="text"
              value={newEvent.name}
              onChange={(e) =>
                setNewEvent({ ...newEvent, name: e.target.value })
              }
              placeholder="Event name"
              style={modalInput}
            />
            <input
              type="text"
              value={newEvent.description}
              onChange={(e) =>
                setNewEvent({ ...newEvent, description: e.target.value })
              }
              placeholder="Event description"
              style={modalInput}
            />
            <input
              type="date"
              value={newEvent.date}
              onChange={(e) =>
                setNewEvent({ ...newEvent, date: e.target.value })
              }
              style={modalInput}
            />
            <button
              onClick={handleAddEvent}
              style={btnStyle}
              disabled={loadingAction}
            >
              {loadingAction ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Styles */
const inputStyle = {
  padding: "14px",
  border: "1px solid #E2E8F0",
  borderRadius: 10,
  fontSize: 15,
};
const btnStyle = {
  padding: "14px",
  background: "linear-gradient(90deg,#1E93AB,#0F6C83)",
  color: "#FFFFFF",
  fontWeight: 600,
  borderRadius: 10,
  border: "none",
  cursor: "pointer",
  fontSize: 16,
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
const plusCard = {
  marginTop: "20px",
  padding: "40px 20px",
  background: "linear-gradient(90deg,#E62727,#C41F1F)",
  borderRadius: 14,
  color: "#FFFFFF",
  textAlign: "center",
  fontSize: 36,
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  transition: "transform 0.2s",
};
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
};
const centerBox = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#F9FAFB",
};
const cardBox = {
  background: "#FFFFFF",
  borderRadius: 16,
  padding: "32px",
  marginBottom: "40px",
  boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
};
const sectionTitle = {
  marginBottom: 20,
  color: "#1E293B",
  fontSize: 22,
  fontWeight: 600,
};
const titleStyle = {
  marginBottom: 24,
  color: "#1E93AB",
  fontSize: 28,
  fontWeight: 700,
};
const gridBox = {
  display: "grid",
  gap: "24px",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
};
