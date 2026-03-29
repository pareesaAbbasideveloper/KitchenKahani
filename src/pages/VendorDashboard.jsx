import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const VendorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(false);
  const [vendorData, setVendorData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [pendingCustomers, setPendingCustomers] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");

  // Color Palette
  const colors = {
    primary: "#6FC13B",
    carrot: "#F28C2B",
    pepper: "#E03A3E",
    banana: "#F6C23E",
    eggplant: "#6A2E8A",
    brown: "#8B5A2B",
    background: "#FFFFFF",
    textDark: "#111217",
    textMuted: "#6B7280",
    border: "#E5E7EB",
  };

  // Show notification helper
  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
      setNotificationMessage("");
    }, 3000);
  };

  // Load initial data
  useEffect(() => {
    loadVendorData();
    loadOrders();
    loadPendingCustomers();
  }, []);

  // Mock API calls
  const loadVendorData = async () => {
    setIsLoading(true);
    try {
      const mockVendorData = {
        id: 1,
        name: "Chef Anya Sharma",
        email: "anya@kitchenkahani.com",
        phone: "+91 98765 43210",
        kitchenName: "Anya's Kitchen",
        cuisine: "North Indian",
        address: "123 Main Street, Mumbai, Maharashtra 400001",
        latitude: "19.0760",
        longitude: "72.8777",
        rating: 4.8,
        totalOrders: 125,
        joinDate: "March 2024",
        status: "Active",
        image: "👩‍🍳",
      };
      setVendorData(mockVendorData);
    } catch (error) {
      console.error("Failed to load vendor data:", error);
      showNotificationMessage("Failed to load vendor data");
    } finally {
      setIsLoading(false);
    }
  };

  const loadOrders = async () => {
    try {
      const mockOrders = [
        {
          id: 1001,
          customer: "Priya Sharma",
          mealType: "lunch",
          items: ["Butter Chicken", "Garlic Naan", "Rice"],
          orderTime: "2024-03-20T10:30:00",
          address: "123 Main St, Mumbai",
          status: "completed",
        },
        {
          id: 1002,
          customer: "Rohan Mehta",
          mealType: "dinner",
          items: ["Vegetable Biryani", "Raita", "Salad"],
          orderTime: "2024-03-20T11:00:00",
          address: "456 Park Ave, Mumbai",
          status: "completed",
        },
        {
          id: 1003,
          customer: "Sneha Patel",
          mealType: "breakfast",
          items: ["Poha", "Jalebi", "Tea"],
          orderTime: "2024-03-20T07:15:00",
          address: "789 Cross Rd, Mumbai",
          status: "completed",
        },
      ];
      setOrders(mockOrders);
    } catch (error) {
      console.error("Failed to load orders:", error);
      showNotificationMessage("Failed to load orders");
    }
  };

  const loadPendingCustomers = async () => {
    try {
      const mockPendingCustomers = [
        {
          id: 2001,
          customer: "Amit Verma",
          mealType: "lunch",
          items: ["Chicken Biryani", "Mirchi Ka Salan"],
          orderTime: "2024-03-20T11:45:00",
          address: "321 Oak Street, Mumbai",
          status: "pending",
        },
        {
          id: 2002,
          customer: "Neha Gupta",
          mealType: "dinner",
          items: ["Paneer Butter Masala", "Butter Naan", "Rice"],
          orderTime: "2024-03-20T12:00:00",
          address: "654 Pine Road, Mumbai",
          status: "pending",
        },
      ];
      setPendingCustomers(mockPendingCustomers);
    } catch (error) {
      console.error("Failed to load pending customers:", error);
    }
  };

  // Calculate today's customer counts by meal type
  const getTodayCustomerCounts = () => {
    const allCustomers = [...orders, ...pendingCustomers];
    const today = new Date().toDateString();

    const todayCustomers = allCustomers.filter(
      (customer) => new Date(customer.orderTime).toDateString() === today
    );

    const breakfastCount = todayCustomers.filter(
      (c) => c.mealType === "breakfast"
    ).length;
    const lunchCount = todayCustomers.filter(
      (c) => c.mealType === "lunch"
    ).length;
    const dinnerCount = todayCustomers.filter(
      (c) => c.mealType === "dinner"
    ).length;

    return {
      breakfast: breakfastCount,
      lunch: lunchCount,
      dinner: dinnerCount,
    };
  };

  const handleManageMenu = () => {
    navigate("/vendor/menu");
  };

  // Update the handleEditProfile function in VendorDashboard
  const handleEditProfile = () => {
    navigate("/vendor-profile-settings", {
      state: {
        vendorData: vendorData,
      },
    });
  };

  const handleLogout = () => {
    // Clear vendor session/token
    localStorage.removeItem("vendorToken");
    navigate("/vendor-login");
    showNotificationMessage("Successfully logged out");
  };

  const getMealTypeColor = (mealType) => {
    switch (mealType) {
      case "breakfast":
        return colors.carrot;
      case "lunch":
        return colors.primary;
      case "dinner":
        return colors.eggplant;
      default:
        return colors.textMuted;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return colors.primary;
      case "pending":
        return colors.carrot;
      case "cancelled":
        return colors.pepper;
      default:
        return colors.textMuted;
    }
  };

  // Weekly menu data
  const weeklyMenu = {
    monday: {
      breakfast: ["Masala Dosa", "Idli Sambhar", "Poha"],
      lunch: ["Rajma Chawal", "Kadhi Pakoda", "Salad"],
      dinner: ["Chole Bhature", "Raita", "Pickle"],
    },
    tuesday: {
      breakfast: ["Aloo Paratha", "Curd", "Tea"],
      lunch: ["Vegetable Biryani", "Raita", "Salad"],
      dinner: ["Paneer Butter Masala", "Naan", "Rice"],
    },
    wednesday: {
      breakfast: ["Upma", "Sambhar", "Coconut Chutney"],
      lunch: ["Dal Makhani", "Jeera Rice", "Salad"],
      dinner: ["Butter Chicken", "Roti", "Rice"],
    },
    thursday: {
      breakfast: ["Poha", "Jalebi", "Tea"],
      lunch: ["Chole Rice", "Raita", "Salad"],
      dinner: ["Malai Kofta", "Naan", "Rice"],
    },
    friday: {
      breakfast: ["Misal Pav", "Tea", "Bread Pakoda"],
      lunch: ["Fish Curry", "Rice", "Salad"],
      dinner: ["Mutton Rogan Josh", "Naan", "Rice"],
    },
    saturday: {
      breakfast: ["Utappam", "Sambhar", "Chutney"],
      lunch: ["Thali Special", "Papad", "Pickle"],
      dinner: ["Special Biryani", "Raita", "Salad"],
    },
    sunday: {
      breakfast: ["Sandwich", "Juice", "Fruits"],
      lunch: ["Sunday Special Thali", "Papad", "Sweet"],
      dinner: ["Grilled Chicken", "Mashed Potatoes", "Salad"],
    },
  };

  const styles = {
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "20px",
      backgroundColor: colors.background,
      minHeight: "100vh",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    notification: {
      position: "fixed",
      top: "20px",
      right: "20px",
      backgroundColor: colors.primary,
      color: colors.background,
      padding: "16px 24px",
      borderRadius: "12px",
      boxShadow: `0 10px 25px ${colors.primary}30`,
      zIndex: 1000,
      fontWeight: "600",
      fontSize: "14px",
    },
    header: {
      marginBottom: "24px",
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.eggplant} 100%)`,
      borderRadius: "20px",
      padding: "32px 40px",
      color: colors.background,
      boxShadow: `0 20px 40px ${colors.primary}15`,
    },
    headerContent: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    vendorInfo: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
    },
    vendorImage: {
      width: "80px",
      height: "80px",
      borderRadius: "50%",
      backgroundColor: "rgba(255,255,255,0.2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "32px",
      border: `3px solid rgba(255,255,255,0.3)`,
    },
    vendorDetails: {
      flex: 1,
    },
    vendorName: {
      margin: "0 0 8px 0",
      fontSize: "28px",
      fontWeight: "800",
    },
    vendorSpecialty: {
      margin: "0",
      opacity: "0.9",
      fontSize: "16px",
    },
    headerActions: {
      display: "flex",
      gap: "15px",
    },
    headerButton: {
      padding: "12px 20px",
      backgroundColor: "rgba(255,255,255,0.9)",
      border: "none",
      borderRadius: "12px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      color: colors.textDark,
      fontSize: "14px",
    },
    logoutButton: {
      padding: "12px 20px",
      backgroundColor: "rgba(255,255,255,0.9)",
      border: "none",
      borderRadius: "12px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      color: colors.pepper,
      fontSize: "14px",
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },
    statCard: {
      backgroundColor: colors.background,
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      border: `1px solid ${colors.border}`,
      textAlign: "center",
    },
    statNumber: {
      fontSize: "32px",
      fontWeight: "800",
      color: colors.primary,
      marginBottom: "8px",
    },
    statLabel: {
      color: colors.textMuted,
      fontSize: "14px",
      fontWeight: "600",
    },
    tabs: {
      display: "flex",
      gap: "8px",
      borderBottom: `2px solid ${colors.border}`,
      marginBottom: "24px",
      flexWrap: "wrap",
    },
    tab: {
      backgroundColor: "transparent",
      border: "none",
      padding: "12px 24px",
      borderRadius: "8px 8px 0 0",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "14px",
      color: colors.textMuted,
      transition: "all 0.2s ease",
    },
    activeTab: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      borderBottom: `3px solid ${colors.primary}`,
    },
    tabContent: {
      backgroundColor: colors.background,
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      border: `1px solid ${colors.border}`,
    },
    ordersGrid: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    orderCard: {
      border: `1px solid ${colors.border}`,
      borderRadius: "12px",
      padding: "20px",
      transition: "all 0.3s ease",
    },
    orderHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: "16px",
    },
    orderInfo: {
      flex: 1,
    },
    orderCustomer: {
      fontWeight: "700",
      color: colors.textDark,
      marginBottom: "8px",
      fontSize: "16px",
    },
    orderAddress: {
      color: colors.textMuted,
      fontSize: "14px",
      marginBottom: "4px",
    },
    orderTime: {
      color: colors.textMuted,
      fontSize: "12px",
    },
    mealTypeBadge: {
      padding: "6px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
      textTransform: "capitalize",
      marginLeft: "12px",
    },
    statusBadge: {
      padding: "6px 12px",
      borderRadius: "20px",
      fontSize: "12px",
      fontWeight: "600",
      textTransform: "capitalize",
    },
    orderItems: {
      marginBottom: "16px",
    },
    orderItem: {
      color: colors.textDark,
      fontSize: "14px",
      marginBottom: "4px",
      paddingLeft: "8px",
    },
    emptyState: {
      textAlign: "center",
      padding: "60px 20px",
      color: colors.textMuted,
    },
    loading: {
      textAlign: "center",
      padding: "100px 20px",
      fontSize: "18px",
      color: colors.textMuted,
    },
    todayActivity: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginBottom: "30px",
    },
    activityCard: {
      backgroundColor: colors.background,
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
      border: `1px solid ${colors.border}`,
      textAlign: "center",
    },
    activityNumber: {
      fontSize: "32px",
      fontWeight: "800",
      marginBottom: "8px",
    },
    activityLabel: {
      color: colors.textMuted,
      fontSize: "14px",
      fontWeight: "600",
      marginBottom: "8px",
    },
    weeklyMenuGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "20px",
    },
    dayMenuCard: {
      border: `1px solid ${colors.border}`,
      borderRadius: "12px",
      padding: "20px",
      backgroundColor: colors.background,
    },
    dayHeader: {
      fontSize: "18px",
      fontWeight: "700",
      color: colors.primary,
      marginBottom: "16px",
      textAlign: "center",
      textTransform: "capitalize",
    },
    mealSection: {
      marginBottom: "20px",
    },
    mealHeader: {
      fontSize: "14px",
      fontWeight: "600",
      color: colors.textDark,
      marginBottom: "8px",
      padding: "8px 12px",
      borderRadius: "8px",
      textTransform: "capitalize",
    },
    mealItem: {
      fontSize: "14px",
      color: colors.textMuted,
      marginBottom: "4px",
      paddingLeft: "12px",
    },
    editButton: {
      padding: "10px 20px",
      backgroundColor: colors.primary,
      color: colors.background,
      border: "none",
      borderRadius: "8px",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "14px",
    },
  };

  const todayCustomerCounts = getTodayCustomerCounts();
  const totalCustomers = orders.length + pendingCustomers.length;

  if (isLoading && !vendorData) {
    return <div style={styles.loading}>Loading your dashboard...</div>;
  }

  if (!vendorData) {
    return <div style={styles.loading}>Failed to load vendor data</div>;
  }

  return (
    <div style={styles.container}>
      {/* Notification */}
      {showNotification && (
        <div style={styles.notification}>{notificationMessage}</div>
      )}

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.vendorInfo}>
            <div style={styles.vendorImage}>{vendorData.image}</div>
            <div style={styles.vendorDetails}>
              <h1 style={styles.vendorName}>{vendorData.kitchenName}</h1>
              <p style={styles.vendorSpecialty}>
                {vendorData.cuisine} • ⭐ {vendorData.rating} •{" "}
                {vendorData.totalOrders} total orders
              </p>
            </div>
          </div>
          <div style={styles.headerActions}>
            <button style={styles.headerButton} onClick={handleManageMenu}>
              📋 Manage Menu
            </button>
            <button style={styles.headerButton} onClick={handleEditProfile}>
              ⚙️ Profile Settings
            </button>
            <button style={styles.logoutButton} onClick={handleLogout}>
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Quick Stats - Only Total Customers */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{totalCustomers}</div>
          <div style={styles.statLabel}>Total Customers</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "overview" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("overview")}
        >
          📊 Today's Overview
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "pending" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("pending")}
        >
          ⏳ Pending ({pendingCustomers.length})
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "orders" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("orders")}
        >
          📦 All Orders ({orders.length})
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "menu" ? styles.activeTab : {}),
          }}
          onClick={() => setActiveTab("menu")}
        >
          🍽️ Weekly Menu
        </button>
      </div>

      {/* Tab Content */}
      <div style={styles.tabContent}>
        {activeTab === "overview" && (
          <div>
            <h3 style={{ marginBottom: "20px", color: colors.textDark }}>
              Today's Activity
            </h3>

            {/* Today's Activity - Customers by Meal Type */}
            <div style={styles.todayActivity}>
              <div style={styles.activityCard}>
                <div
                  style={{
                    ...styles.activityNumber,
                    color: getMealTypeColor("breakfast"),
                  }}
                >
                  {todayCustomerCounts.breakfast}
                </div>
                <div style={styles.activityLabel}>Breakfast Customers</div>
              </div>

              <div style={styles.activityCard}>
                <div
                  style={{
                    ...styles.activityNumber,
                    color: getMealTypeColor("lunch"),
                  }}
                >
                  {todayCustomerCounts.lunch}
                </div>
                <div style={styles.activityLabel}>Lunch Customers</div>
              </div>

              <div style={styles.activityCard}>
                <div
                  style={{
                    ...styles.activityNumber,
                    color: getMealTypeColor("dinner"),
                  }}
                >
                  {todayCustomerCounts.dinner}
                </div>
                <div style={styles.activityLabel}>Dinner Customers</div>
              </div>
            </div>

            <h3 style={{ marginBottom: "20px", color: colors.textDark }}>
              Recent Orders
            </h3>
            <div style={styles.ordersGrid}>
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} style={styles.orderCard}>
                  <div style={styles.orderHeader}>
                    <div style={styles.orderInfo}>
                      <div style={styles.orderCustomer}>
                        {order.customer}
                        <span
                          style={{
                            ...styles.mealTypeBadge,
                            backgroundColor: `${getMealTypeColor(
                              order.mealType
                            )}20`,
                            color: getMealTypeColor(order.mealType),
                          }}
                        >
                          {order.mealType}
                        </span>
                        <span
                          style={{
                            ...styles.statusBadge,
                            backgroundColor: `${getStatusColor(
                              order.status
                            )}20`,
                            color: getStatusColor(order.status),
                            marginLeft: "8px",
                          }}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div style={styles.orderAddress}>{order.address}</div>
                      <div style={styles.orderTime}>
                        Ordered:{" "}
                        {new Date(order.orderTime).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  <div style={styles.orderItems}>
                    {order.items.map((item, index) => (
                      <div key={index} style={styles.orderItem}>
                        • {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "pending" && (
          <div>
            <h3 style={{ marginBottom: "20px", color: colors.textDark }}>
              Pending Orders
            </h3>
            {pendingCustomers.length > 0 ? (
              <div style={styles.ordersGrid}>
                {pendingCustomers.map((customer) => (
                  <div key={customer.id} style={styles.orderCard}>
                    <div style={styles.orderHeader}>
                      <div style={styles.orderInfo}>
                        <div style={styles.orderCustomer}>
                          {customer.customer}
                          <span
                            style={{
                              ...styles.mealTypeBadge,
                              backgroundColor: `${getMealTypeColor(
                                customer.mealType
                              )}20`,
                              color: getMealTypeColor(customer.mealType),
                            }}
                          >
                            {customer.mealType}
                          </span>
                          <span
                            style={{
                              ...styles.statusBadge,
                              backgroundColor: `${getStatusColor(
                                customer.status
                              )}20`,
                              color: getStatusColor(customer.status),
                              marginLeft: "8px",
                            }}
                          >
                            {customer.status}
                          </span>
                        </div>
                        <div style={styles.orderAddress}>
                          {customer.address}
                        </div>
                        <div style={styles.orderTime}>
                          Ordered:{" "}
                          {new Date(customer.orderTime).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div style={styles.orderItems}>
                      {customer.items.map((item, index) => (
                        <div key={index} style={styles.orderItem}>
                          • {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p>No pending orders. All orders are being processed!</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div>
            <h3 style={{ marginBottom: "20px", color: colors.textDark }}>
              All Completed Orders
            </h3>
            {orders.length > 0 ? (
              <div style={styles.ordersGrid}>
                {orders.map((order) => (
                  <div key={order.id} style={styles.orderCard}>
                    <div style={styles.orderHeader}>
                      <div style={styles.orderInfo}>
                        <div style={styles.orderCustomer}>
                          {order.customer}
                          <span
                            style={{
                              ...styles.mealTypeBadge,
                              backgroundColor: `${getMealTypeColor(
                                order.mealType
                              )}20`,
                              color: getMealTypeColor(order.mealType),
                            }}
                          >
                            {order.mealType}
                          </span>
                          <span
                            style={{
                              ...styles.statusBadge,
                              backgroundColor: `${getStatusColor(
                                order.status
                              )}20`,
                              color: getStatusColor(order.status),
                              marginLeft: "8px",
                            }}
                          >
                            {order.status}
                          </span>
                        </div>
                        <div style={styles.orderAddress}>{order.address}</div>
                        <div style={styles.orderTime}>
                          Ordered:{" "}
                          {new Date(order.orderTime).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div style={styles.orderItems}>
                      {order.items.map((item, index) => (
                        <div key={index} style={styles.orderItem}>
                          • {item}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p>No orders yet. Your orders will appear here.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "menu" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h3 style={{ color: colors.textDark }}>Weekly Menu Plan</h3>
              <button style={styles.editButton} onClick={handleManageMenu}>
                ✏️ Edit Menu
              </button>
            </div>
            <div style={styles.weeklyMenuGrid}>
              {Object.entries(weeklyMenu).map(([day, meals]) => (
                <div key={day} style={styles.dayMenuCard}>
                  <div style={styles.dayHeader}>{day}</div>

                  <div style={styles.mealSection}>
                    <div
                      style={{
                        ...styles.mealHeader,
                        backgroundColor: `${getMealTypeColor("breakfast")}15`,
                        color: getMealTypeColor("breakfast"),
                      }}
                    >
                      🍳 Breakfast
                    </div>
                    {meals.breakfast.map((item, index) => (
                      <div key={index} style={styles.mealItem}>
                        • {item}
                      </div>
                    ))}
                  </div>

                  <div style={styles.mealSection}>
                    <div
                      style={{
                        ...styles.mealHeader,
                        backgroundColor: `${getMealTypeColor("lunch")}15`,
                        color: getMealTypeColor("lunch"),
                      }}
                    >
                      🍛 Lunch
                    </div>
                    {meals.lunch.map((item, index) => (
                      <div key={index} style={styles.mealItem}>
                        • {item}
                      </div>
                    ))}
                  </div>

                  <div style={styles.mealSection}>
                    <div
                      style={{
                        ...styles.mealHeader,
                        backgroundColor: `${getMealTypeColor("dinner")}15`,
                        color: getMealTypeColor("dinner"),
                      }}
                    >
                      🍽️ Dinner
                    </div>
                    {meals.dinner.map((item, index) => (
                      <div key={index} style={styles.mealItem}>
                        • {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;
