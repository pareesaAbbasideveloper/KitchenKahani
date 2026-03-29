// pages/UserDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = ({ userData, onUpdateProfile, onUpdatePreferences, onReorder, onManageOrder }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [isLoading, setIsLoading] = useState(false);
  const [profileData, setProfileData] = useState(null);
  const [settingsData, setSettingsData] = useState({});
  const [currentOrders, setCurrentOrders] = useState([]);
  const [orderHistory, setOrderHistory] = useState([]);
  const [favoriteChefs, setFavoriteChefs] = useState([]);
  const [quickStats, setQuickStats] = useState({});
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  // Color Palette
  const colors = {
    primary: '#6FC13B',
    carrot: '#F28C2B',
    pepper: '#E03A3E',
    banana: '#F6C23E',
    eggplant: '#6A2E8A',
    brown: '#8B5A2B',
    background: '#FFFFFF',
    textDark: '#111217',
    textMuted: '#6B7280',
    border: '#E5E7EB'
  };

  // Show notification helper
  const showNotificationMessage = (message) => {
    setNotificationMessage(message);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
      setNotificationMessage('');
    }, 3000);
  };

  // Load all data on component mount
  useEffect(() => {
    loadUserData();
    loadCurrentOrders();
    loadOrderHistory();
    loadFavoriteChefs();
    loadQuickStats();
  }, []);

  // Mock API calls
  const loadUserData = async () => {
    setIsLoading(true);
    try {
      const mockData = userData || {
        id: 1,
        name: "Rahul Sharma",
        email: "rahul.sharma@example.com",
        phone: "+91 98765 43210",
        dietaryRestrictions: ["Vegetarian"],
        spiceLevel: "Medium",
        healthGoals: ["Weight Management"],
        joinDate: "January 2024",
        totalOrders: 45,
        favoriteChefs: 3,
        profileImage: "👤"
      };
      setProfileData(mockData);
      setSettingsData({
        name: mockData.name,
        email: mockData.email,
        phone: mockData.phone,
        address: "123 Main Street, Apartment 4B, Mumbai, Maharashtra 400001"
      });
    } catch (error) {
      console.error('Failed to load user data:', error);
      showNotificationMessage('Failed to load user data');
    } finally {
      setIsLoading(false);
    }
  };

  const loadCurrentOrders = async () => {
    try {
      const mockOrders = [
        {
          id: 1,
          chef: "Chef Anya's Kitchen",
          chefId: 1,
          plan: "Lunch Only",
          status: "Active",
          startDate: "2024-03-01",
          endDate: "2024-03-31",
          mealsRemaining: 15,
          totalMeals: 20,
          nextDelivery: "Tomorrow",
          progress: 75,
          price: 4999,
          deliveryAddress: "123 Main Street, Mumbai"
        },
        {
          id: 2,
          chef: "Green Bites",
          chefId: 2,
          plan: "Weekly Combo",
          status: "Pending",
          startDate: "2024-03-10",
          endDate: "2024-03-17",
          mealsRemaining: 10,
          totalMeals: 10,
          nextDelivery: "March 10, 2024",
          progress: 0,
          price: 2499,
          deliveryAddress: "123 Main Street, Mumbai"
        }
      ];
      setCurrentOrders(mockOrders);
    } catch (error) {
      console.error('Failed to load current orders:', error);
      showNotificationMessage('Failed to load current orders');
    }
  };

  const loadOrderHistory = async () => {
    try {
      const mockHistory = [
        {
          id: 101,
          chef: "Spice Route",
          chefId: 3,
          plan: "Dinner Only",
          status: "Completed",
          date: "2024-02-15",
          amount: "₹5,499",
          rating: 5,
          review: "Excellent food quality and timely delivery",
          items: ["Dinner Only Plan - 20 meals"]
        },
        {
          id: 102,
          chef: "Chef Anya's Kitchen",
          chefId: 1,
          plan: "Combo",
          status: "Completed",
          date: "2024-01-20",
          amount: "₹8,999",
          rating: 4,
          review: "Good variety and taste",
          items: ["Combo Plan - 40 meals"]
        }
      ];
      setOrderHistory(mockHistory);
    } catch (error) {
      console.error('Failed to load order history:', error);
      showNotificationMessage('Failed to load order history');
    }
  };

  const loadFavoriteChefs = async () => {
    try {
      const mockFavorites = [
        {
          id: 1,
          name: "Chef Anya's Kitchen",
          cuisine: "North Indian",
          rating: 4.8,
          deliveryTime: "25-35 min",
          image: "👩‍🍳",
          isAvailable: true
        },
        {
          id: 2,
          name: "Green Bites",
          cuisine: "Healthy & Organic",
          rating: 4.9,
          deliveryTime: "20-30 min",
          image: "🌱",
          isAvailable: true
        }
      ];
      setFavoriteChefs(mockFavorites);
    } catch (error) {
      console.error('Failed to load favorite chefs:', error);
      showNotificationMessage('Failed to load favorite chefs');
    }
  };

  const loadQuickStats = async () => {
    try {
      const mockStats = {
        mealsThisWeek: 12,
        totalSavings: 2850,
        healthGoalProgress: 85,
        carbonFootprint: 24
      };
      setQuickStats(mockStats);
    } catch (error) {
      console.error('Failed to load quick stats:', error);
    }
  };

  // API Integration Handlers
  const handleUpdatePreferences = async (updatedPreferences) => {
    setIsLoading(true);
    try {
      setProfileData(prev => ({ ...prev, ...updatedPreferences }));
      
      if (onUpdatePreferences) {
        onUpdatePreferences(updatedPreferences);
      }
      
      showNotificationMessage('Preferences updated successfully!');
    } catch (error) {
      console.error('Failed to update preferences:', error);
      showNotificationMessage('Failed to update preferences. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateSettings = async (updatedSettings) => {
    setIsLoading(true);
    try {
      setSettingsData(updatedSettings);
      setProfileData(prev => ({ 
        ...prev, 
        name: updatedSettings.name,
        email: updatedSettings.email,
        phone: updatedSettings.phone
      }));
      
      if (onUpdateProfile) {
        onUpdateProfile(updatedSettings);
      }
      
      showNotificationMessage('Settings updated successfully!');
    } catch (error) {
      console.error('Failed to update settings:', error);
      showNotificationMessage('Failed to update settings. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePauseOrder = async (orderId) => {
    setIsLoading(true);
    try {
      setCurrentOrders(prev => 
        prev.map(order => 
          order.id === orderId 
            ? { ...order, status: 'Paused' } 
            : order
        )
      );
      
      showNotificationMessage('Order paused successfully!');
    } catch (error) {
      console.error('Failed to pause order:', error);
      showNotificationMessage('Failed to pause order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResumeOrder = async (orderId) => {
    setIsLoading(true);
    try {
      setCurrentOrders(prev => 
        prev.map(order => 
          order.id === orderId 
            ? { ...order, status: 'Active' } 
            : order
        )
      );
      
      showNotificationMessage('Order resumed successfully!');
    } catch (error) {
      console.error('Failed to resume order:', error);
      showNotificationMessage('Failed to resume order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) {
      return;
    }

    setIsLoading(true);
    try {
      const cancelledOrder = currentOrders.find(order => order.id === orderId);
      if (cancelledOrder) {
        setOrderHistory(prev => [{
          ...cancelledOrder,
          status: 'Cancelled',
          date: new Date().toISOString().split('T')[0]
        }, ...prev]);
      }
      
      setCurrentOrders(prev => prev.filter(order => order.id !== orderId));
      showNotificationMessage('Order cancelled successfully!');
    } catch (error) {
      console.error('Failed to cancel order:', error);
      showNotificationMessage('Failed to cancel order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFavorite = async (chefId) => {
    setIsLoading(true);
    try {
      setFavoriteChefs(prev => prev.filter(chef => chef.id !== chefId));
      
      setProfileData(prev => ({
        ...prev,
        favoriteChefs: Math.max(0, prev.favoriteChefs - 1)
      }));
      
      showNotificationMessage('Chef removed from favorites!');
    } catch (error) {
      console.error('Failed to remove favorite:', error);
      showNotificationMessage('Failed to remove favorite. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReorder = async (orderId) => {
    setIsLoading(true);
    try {
      const originalOrder = orderHistory.find(order => order.id === orderId);
      const newOrder = {
        id: Date.now(),
        chef: originalOrder.chef,
        chefId: originalOrder.chefId,
        plan: originalOrder.plan,
        status: 'Pending',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        mealsRemaining: originalOrder.plan.includes('Combo') ? 40 : 20,
        totalMeals: originalOrder.plan.includes('Combo') ? 40 : 20,
        nextDelivery: "Tomorrow",
        progress: 0,
        price: originalOrder.amount.replace('₹', '').replace(',', ''),
        deliveryAddress: "123 Main Street, Mumbai"
      };
      
      setCurrentOrders(prev => [newOrder, ...prev]);
      setActiveTab('orders');
      
      if (onReorder) {
        onReorder(newOrder);
      }
      
      showNotificationMessage('Order placed successfully!');
    } catch (error) {
      console.error('Failed to reorder:', error);
      showNotificationMessage('Failed to place order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleManageOrder = (orderId) => {
    const order = currentOrders.find(o => o.id === orderId);
    if (onManageOrder) {
      onManageOrder(order);
    }
    navigate(`/order/${orderId}`);
  };

  const handleWriteReview = async (orderId, reviewData) => {
    setIsLoading(true);
    try {
      setOrderHistory(prev =>
        prev.map(order =>
          order.id === orderId
            ? { ...order, ...reviewData }
            : order
        )
      );
      
      showNotificationMessage('Review submitted successfully!');
    } catch (error) {
      console.error('Failed to submit review:', error);
      showNotificationMessage('Failed to submit review. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrderAgainFromFavorite = (chefId) => {
    navigate(`/vendor/${chefId}`);
  };

  // Event handlers
  const handleBrowseChefClick = () => {
    navigate('/vendor-discovery');
  };

  const handleEditPreferences = () => {
    const newPreferences = {
      dietaryRestrictions: ['Vegetarian', 'Gluten-Free'],
      spiceLevel: 'Medium',
      healthGoals: ['Weight Management', 'Muscle Gain']
    };
    handleUpdatePreferences(newPreferences);
  };

  const handleSettingsChange = (field, value) => {
    setSettingsData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    handleUpdateSettings(settingsData);
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'browse_chefs':
        navigate('/vendor-discovery');
        break;
      case 'order_history':
        setActiveTab('history');
        break;
      case 'favorites':
        setActiveTab('favorites');
        break;
      default:
        break;
    }
  };

  if (isLoading && !profileData) {
    return <div style={styles.loading}>Loading your dashboard...</div>;
  }

  if (!profileData) {
    return <div style={styles.error}>Failed to load user data. Please try refreshing the page.</div>;
  }

  return (
    <div style={styles.container}>
      {/* Notification */}
      {showNotification && (
        <div style={styles.notification}>
          {notificationMessage}
        </div>
      )}

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerLeft}>
            <h1 style={styles.title}>📊 My Dashboard</h1>
            <p style={styles.subtitle}>Manage your meals, orders, and preferences</p>
          </div>
          <div style={styles.headerActions}>
            <button 
              style={styles.browseChefBtn}
              onClick={handleBrowseChefClick}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Loading...' : '👨‍🍳 Browse Chefs'}
            </button>
          </div>
        </div>
      </header>

      <div style={styles.dashboardContent}>
        {/* User Profile Summary */}
        <div style={styles.profileSection}>
          <div style={styles.profileHeader}>
            <div style={styles.profileImage}>
              <div style={styles.placeholderImage}>{profileData.profileImage || '👤'}</div>
            </div>
            <div style={styles.profileInfo}>
              <h2 style={styles.userName}>{profileData.name}</h2>
              <p style={styles.userDetail}>{profileData.email}</p>
              <p style={styles.userDetail}>{profileData.phone}</p>
              <p style={styles.memberSince}>Member since {profileData.joinDate}</p>
            </div>
            <div style={styles.profileStats}>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>{profileData.totalOrders}</div>
                <div style={styles.statLabel}>Total Orders</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>{profileData.favoriteChefs}</div>
                <div style={styles.statLabel}>Favorite Chefs</div>
              </div>
              <div style={styles.statItem}>
                <div style={styles.statNumber}>4.8</div>
                <div style={styles.statLabel}>Avg Rating</div>
              </div>
            </div>
          </div>

          <div style={styles.preferencesSection}>
            <h3 style={styles.preferencesTitle}>🥗 Dietary Preferences</h3>
            <div style={styles.preferencesGrid}>
              <div style={styles.preferenceItem}>
                <span style={styles.preferenceLabel}>Dietary Restrictions:</span>
                <span style={styles.preferenceValue}>{profileData.dietaryRestrictions.join(', ')}</span>
              </div>
              <div style={styles.preferenceItem}>
                <span style={styles.preferenceLabel}>Spice Level:</span>
                <span style={styles.preferenceValue}>{profileData.spiceLevel}</span>
              </div>
              <div style={styles.preferenceItem}>
                <span style={styles.preferenceLabel}>Health Goals:</span>
                <span style={styles.preferenceValue}>{profileData.healthGoals.join(', ')}</span>
              </div>
            </div>
            <button 
              style={styles.editPreferencesBtn}
              onClick={handleEditPreferences}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Updating...' : '✏️ Edit Preferences'}
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div style={styles.quickStats}>
          <div style={styles.quickStatCard} onClick={() => handleQuickAction('browse_chefs')}>
            <div style={styles.quickStatIcon}>🍽️</div>
            <div style={styles.quickStatContent}>
              <div style={styles.quickStatNumber}>{quickStats.mealsThisWeek || 12}</div>
              <div style={styles.quickStatLabel}>Meals This Week</div>
            </div>
          </div>
          <div style={styles.quickStatCard} onClick={() => handleQuickAction('order_history')}>
            <div style={styles.quickStatIcon}>💰</div>
            <div style={styles.quickStatContent}>
              <div style={styles.quickStatNumber}>₹{quickStats.totalSavings || '2,850'}</div>
              <div style={styles.quickStatLabel}>Saved So Far</div>
            </div>
          </div>
          <div style={styles.quickStatCard} onClick={() => handleQuickAction('favorites')}>
            <div style={styles.quickStatIcon}>🎯</div>
            <div style={styles.quickStatContent}>
              <div style={styles.quickStatNumber}>{quickStats.healthGoalProgress || 85}%</div>
              <div style={styles.quickStatLabel}>Health Goals</div>
            </div>
          </div>
        
        </div>

        {/* Dashboard Tabs */}
        <div style={styles.dashboardTabs}>
          <button 
            style={{
              ...styles.dashboardTab,
              ...(activeTab === 'orders' ? styles.activeDashboardTab : {})
            }}
            onClick={() => setActiveTab('orders')}
          >
            📦 Current Orders ({currentOrders.length})
          </button>
          <button 
            style={{
              ...styles.dashboardTab,
              ...(activeTab === 'history' ? styles.activeDashboardTab : {})
            }}
            onClick={() => setActiveTab('history')}
          >
            📋 Order History ({orderHistory.length})
          </button>
          <button 
            style={{
              ...styles.dashboardTab,
              ...(activeTab === 'favorites' ? styles.activeDashboardTab : {})
            }}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ Favorites ({favoriteChefs.length})
          </button>
          <button 
            style={{
              ...styles.dashboardTab,
              ...(activeTab === 'settings' ? styles.activeDashboardTab : {})
            }}
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Account Settings
          </button>
        </div>

        {/* Tab Content */}
        <div style={styles.dashboardTabContent}>
          {activeTab === 'orders' && (
            <div style={styles.ordersSection}>
              <h3 style={styles.tabContentTitle}>📦 Current Orders</h3>
              {currentOrders.length > 0 ? (
                <div style={styles.ordersList}>
                  {currentOrders.map(order => (
                    <div key={order.id} style={styles.orderCard}>
                      <div style={styles.orderHeader}>
                        <div style={styles.orderChefInfo}>
                          <h4 style={styles.orderChef}>{order.chef}</h4>
                          <p style={styles.orderPlan}>{order.plan}</p>
                        </div>
                        <span style={{
                          ...styles.orderStatus,
                          ...(order.status === 'Active' ? styles.statusActive : 
                              order.status === 'Pending' ? styles.statusPending :
                              order.status === 'Paused' ? styles.statusPaused : {})
                        }}>
                          {order.status}
                        </span>
                      </div>
                      
                      {order.progress > 0 && (
                        <div style={styles.progressSection}>
                          <div style={styles.progressBar}>
                            <div 
                              style={{
                                ...styles.progressFill,
                                width: `${order.progress}%`
                              }}
                            ></div>
                          </div>
                          <div style={styles.progressText}>
                            {order.mealsRemaining} meals remaining • {order.progress}% completed
                          </div>
                        </div>
                      )}
                      
                      <div style={styles.orderDetails}>
                        <div style={styles.orderInfo}>
                          <div style={styles.orderInfoItem}>
                            <span style={styles.orderInfoLabel}>Start Date:</span>
                            <span style={styles.orderInfoValue}>{order.startDate}</span>
                          </div>
                          <div style={styles.orderInfoItem}>
                            <span style={styles.orderInfoLabel}>Meals Remaining:</span>
                            <span style={styles.orderInfoValue}>{order.mealsRemaining}/{order.totalMeals}</span>
                          </div>
                          <div style={styles.orderInfoItem}>
                            <span style={styles.orderInfoLabel}>Next Delivery:</span>
                            <span style={styles.orderInfoValue}>{order.nextDelivery}</span>
                          </div>
                        </div>
                      </div>
                      
                    </div>
                  ))}
                </div>
              ) : (
                <div style={styles.emptyState}>
                  <p style={styles.emptyStateText}>No current orders. Start by exploring our chefs!</p>
                  <button 
                    style={styles.browseChefBtn}
                    onClick={handleBrowseChefClick}
                    disabled={isLoading}
                  >
                    👨‍🍳 Browse Chefs
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div style={styles.historySection}>
              <h3 style={styles.tabContentTitle}>📋 Order History</h3>
              {orderHistory.length > 0 ? (
                <div style={styles.historyList}>
                  {orderHistory.map(order => (
                    <div key={order.id} style={styles.historyCard}>
                      <div style={styles.historyHeader}>
                        <div style={styles.historyChefInfo}>
                          <h4 style={styles.historyChef}>{order.chef}</h4>
                          <p style={styles.historyPlan}>{order.plan}</p>
                        </div>
                        <span style={styles.historyAmount}>{order.amount}</span>
                      </div>
                      <div style={styles.historyDetails}>
                        <div style={styles.historyInfo}>
                          <div style={styles.historyInfoItem}>
                            <span style={styles.historyInfoLabel}>Date:</span>
                            <span style={styles.historyInfoValue}>{order.date}</span>
                          </div>
                          <div style={styles.historyInfoItem}>
                            <span style={styles.historyInfoLabel}>Status:</span>
                            <span style={styles.historyInfoValue}>{order.status}</span>
                          </div>
                          <div style={styles.historyInfoItem}>
                            <span style={styles.historyInfoLabel}>Your Rating:</span>
                            <span style={styles.historyInfoValue}>
                              {'★'.repeat(order.rating)}{'☆'.repeat(5 - order.rating)}
                            </span>
                          </div>
                        </div>
                        {order.review && (
                          <div style={styles.reviewSection}>
                            <p style={styles.reviewText}>"{order.review}"</p>
                          </div>
                        )}
                      </div>
                      <div style={styles.historyActions}>
                        <button 
                          style={styles.primaryBtn}
                          onClick={() => handleReorder(order.id)}
                          disabled={isLoading}
                        >
                          🔄 Reorder
                        </button>
                        {!order.review && (
                          <button 
                            style={styles.secondaryBtn}
                            onClick={() => handleWriteReview(order.id, { rating: 5, review: "Great service!" })}
                            disabled={isLoading}
                          >
                            📝 Write Review
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={styles.emptyState}>
                  <p style={styles.emptyStateText}>No order history yet.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div style={styles.favoritesSection}>
              <h3 style={styles.tabContentTitle}>❤️ Favorite Chefs</h3>
              {favoriteChefs.length > 0 ? (
                <div style={styles.favoritesList}>
                  {favoriteChefs.map(chef => (
                    <div key={chef.id} style={styles.favoriteCard}>
                      <div style={styles.favoriteImage}>
                        <div style={styles.placeholderImage}>{chef.image}</div>
                      </div>
                      <div style={styles.favoriteInfo}>
                        <h4 style={styles.favoriteName}>{chef.name}</h4>
                        <p style={styles.favoriteCuisine}>{chef.cuisine}</p>
                        <div style={styles.favoriteDetails}>
                          <span style={styles.favoriteRating}>⭐ {chef.rating}</span>
                          <span style={styles.favoriteDelivery}>🚚 {chef.deliveryTime}</span>
                          {chef.isAvailable && <span style={styles.availableBadge}>🟢 Available</span>}
                        </div>
                      </div>
                      <div style={styles.favoriteActions}>
                        <button 
                          style={styles.primaryBtn}
                          onClick={() => handleOrderAgainFromFavorite(chef.id)}
                          disabled={isLoading}
                        >
                          Order Again
                        </button>
                        <button 
                          style={styles.dangerBtn}
                          onClick={() => handleRemoveFavorite(chef.id)}
                          disabled={isLoading}
                        >
                          ❤️ Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={styles.emptyState}>
                  <p style={styles.emptyStateText}>You haven't added any favorite chefs yet.</p>
                  <button 
                    style={styles.browseChefBtn}
                    onClick={handleBrowseChefClick}
                    disabled={isLoading}
                  >
                    👨‍🍳 Browse Chefs to Add Favorites
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div style={styles.settingsSection}>
              <h3 style={styles.tabContentTitle}>⚙️ Account Settings</h3>
              <div style={styles.settingsForm}>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Full Name</label>
                  <input 
                    type="text" 
                    style={styles.formInput}
                    value={settingsData.name || ''}
                    onChange={(e) => handleSettingsChange('name', e.target.value)}
                    disabled={isLoading}
                    placeholder="Enter your full name"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Email Address</label>
                  <input 
                    type="email" 
                    style={styles.formInput}
                    value={settingsData.email || ''}
                    onChange={(e) => handleSettingsChange('email', e.target.value)}
                    disabled={isLoading}
                    placeholder="Enter your email address"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Phone Number</label>
                  <input 
                    type="tel" 
                    style={styles.formInput}
                    value={settingsData.phone || ''}
                    onChange={(e) => handleSettingsChange('phone', e.target.value)}
                    disabled={isLoading}
                    placeholder="Enter your phone number"
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.formLabel}>Delivery Address</label>
                  <textarea 
                    style={styles.formTextarea}
                    value={settingsData.address || ''}
                    onChange={(e) => handleSettingsChange('address', e.target.value)}
                    rows="3"
                    disabled={isLoading}
                    placeholder="Enter your delivery address"
                  />
                </div>
                <div style={styles.formActions}>
                  <button 
                    style={styles.saveSettingsBtn}
                    onClick={handleSaveSettings}
                    disabled={isLoading}
                  >
                    {isLoading ? '💾 Saving...' : '💾 Save Changes'}
                  </button>
                  <button 
                    style={styles.cancelBtn}
                    onClick={() => setSettingsData({
                      name: profileData.name,
                      email: profileData.email,
                      phone: profileData.phone,
                      address: "123 Main Street, Apartment 4B, Mumbai, Maharashtra 400001"
                    })}
                    disabled={isLoading}
                  >
                    ↩️ Reset
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Styles with the exact color palette
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#FFFFFF',
    minHeight: '100vh',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  notification: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    backgroundColor: '#6FC13B',
    color: 'white',
    padding: '16px 24px',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(111, 193, 59, 0.3)',
    zIndex: 1000,
    fontWeight: '600',
    fontSize: '14px'
  },
  loading: {
    textAlign: 'center',
    padding: '100px 20px',
    fontSize: '18px',
    color: '#6B7280'
  },
  error: {
    textAlign: 'center',
    padding: '100px 20px',
    fontSize: '18px',
    color: '#E03A3E'
  },
  header: {
    marginBottom: '24px',
    background: 'linear-gradient(135deg, #6FC13B 0%, #6A2E8A 100%)',
    borderRadius: '20px',
    padding: '32px 40px',
    color: 'white',
    boxShadow: '0 20px 40px rgba(111, 193, 59, 0.15)'
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  headerLeft: {
    flex: 1
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '32px',
    fontWeight: '800'
  },
  subtitle: {
    margin: '0',
    fontSize: '16px',
    opacity: '0.9',
    fontWeight: '500'
  },
  headerActions: {
    display: 'flex',
    gap: '15px'
  },
  browseChefBtn: {
    padding: '14px 24px',
    backgroundColor: '#F28C2B',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 20px rgba(242, 140, 43, 0.4)',
    fontSize: '14px'
  },
  dashboardContent: {
    // No specific styles needed
  },
  profileSection: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '32px',
    marginBottom: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    border: '1px solid #E5E7EB'
  },
  profileHeader: {
    display: 'flex',
    gap: '24px',
    alignItems: 'center',
    marginBottom: '32px',
    paddingBottom: '24px',
    borderBottom: '2px solid #E5E7EB'
  },
  profileImage: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    overflow: 'hidden',
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6FC13B',
    fontSize: '40px',
    border: '3px solid #6FC13B'
  },
  profileInfo: {
    flex: 1
  },
  userName: {
    margin: '0 0 10px 0',
    fontSize: '28px',
    color: '#111217',
    fontWeight: '800'
  },
  userDetail: {
    margin: '0 0 5px 0',
    color: '#6B7280'
  },
  memberSince: {
    margin: '10px 0 0 0',
    color: '#6B7280',
    fontSize: '14px'
  },
  profileStats: {
    display: 'flex',
    gap: '32px'
  },
  statItem: {
    textAlign: 'center'
  },
  statNumber: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#6FC13B',
    marginBottom: '5px'
  },
  statLabel: {
    color: '#6B7280',
    fontSize: '14px',
    fontWeight: '600'
  },
  preferencesSection: {
    // No specific styles needed
  },
  preferencesTitle: {
    margin: '0 0 20px 0',
    fontSize: '20px',
    color: '#111217',
    fontWeight: '700'
  },
  preferencesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '16px',
    marginBottom: '20px'
  },
  preferenceItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '16px',
    backgroundColor: 'rgba(111, 193, 59, 0.05)',
    borderRadius: '12px',
    border: '1px solid rgba(111, 193, 59, 0.2)'
  },
  preferenceLabel: {
    fontWeight: '600',
    color: '#6B7280'
  },
  preferenceValue: {
    color: '#111217',
    fontWeight: '600'
  },
  editPreferencesBtn: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '12px 24px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '14px'
  },
  quickStats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '24px'
  },
  quickStatCard: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    border: '1px solid #E5E7EB',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  quickStatIcon: {
    fontSize: '32px',
    padding: '12px',
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    borderRadius: '12px'
  },
  quickStatContent: {
    flex: 1
  },
  quickStatNumber: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#111217',
    marginBottom: '4px'
  },
  quickStatLabel: {
    color: '#6B7280',
    fontSize: '14px',
    fontWeight: '600'
  },
  dashboardTabs: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px',
    borderBottom: '1px solid #E5E7EB',
    paddingBottom: '12px',
    flexWrap: 'wrap'
  },
  dashboardTab: {
    background: 'none',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '12px 12px 0 0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontWeight: '600',
    color: '#6B7280',
    fontSize: '14px'
  },
  activeDashboardTab: {
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    color: '#6FC13B',
    borderBottom: '3px solid #6FC13B'
  },
  dashboardTabContent: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '32px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
    border: '1px solid #E5E7EB'
  },
  tabContentTitle: {
    margin: '0 0 24px 0',
    fontSize: '22px',
    color: '#111217',
    fontWeight: '700'
  },
  ordersSection: {
    // No specific styles needed
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  orderCard: {
    border: '1px solid #E5E7EB',
    borderRadius: '16px',
    padding: '24px',
    transition: 'all 0.3s ease'
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px'
  },
  orderChefInfo: {
    flex: 1
  },
  orderChef: {
    margin: '0 0 8px 0',
    fontSize: '18px',
    color: '#111217',
    fontWeight: '700'
  },
  orderPlan: {
    margin: '0',
    color: '#6B7280'
  },
  orderStatus: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600'
  },
  statusActive: {
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    color: '#6FC13B'
  },
  statusPending: {
    backgroundColor: 'rgba(246, 194, 62, 0.1)',
    color: '#8B5A2B'
  },
  statusPaused: {
    backgroundColor: 'rgba(107, 114, 128, 0.1)',
    color: '#6B7280'
  },
  progressSection: {
    marginBottom: '16px'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#E5E7EB',
    borderRadius: '4px',
    overflow: 'hidden',
    marginBottom: '8px'
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6FC13B',
    borderRadius: '4px',
    transition: 'width 0.3s ease'
  },
  progressText: {
    color: '#6B7280',
    fontSize: '12px',
    fontWeight: '600'
  },
  orderDetails: {
    marginBottom: '20px'
  },
  orderInfo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px'
  },
  orderInfoItem: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  orderInfoLabel: {
    fontWeight: '600',
    color: '#6B7280'
  },
  orderInfoValue: {
    color: '#111217',
    fontWeight: '600'
  },
  orderActions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap'
  },
  primaryBtn: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '12px 20px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: 1,
    minWidth: '120px',
    fontSize: '14px'
  },
  secondaryBtn: {
    backgroundColor: 'rgba(242, 140, 43, 0.1)',
    color: '#F28C2B',
    border: '1px solid rgba(242, 140, 43, 0.3)',
    borderRadius: '12px',
    padding: '12px 20px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: 1,
    minWidth: '120px',
    fontSize: '14px'
  },
  dangerBtn: {
    backgroundColor: 'rgba(224, 58, 62, 0.1)',
    color: '#E03A3E',
    border: '1px solid rgba(224, 58, 62, 0.3)',
    borderRadius: '12px',
    padding: '12px 20px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: 1,
    minWidth: '120px',
    fontSize: '14px'
  },
  historySection: {
    // No specific styles needed
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  historyCard: {
    border: '1px solid #E5E7EB',
    borderRadius: '16px',
    padding: '24px',
    transition: 'all 0.3s ease'
  },
  historyHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px'
  },
  historyChefInfo: {
    flex: 1
  },
  historyChef: {
    margin: '0 0 8px 0',
    fontSize: '18px',
    color: '#111217',
    fontWeight: '700'
  },
  historyPlan: {
    margin: '0',
    color: '#6B7280'
  },
  historyAmount: {
    fontWeight: '700',
    color: '#111217',
    fontSize: '18px'
  },
  historyDetails: {
    marginBottom: '16px'
  },
  historyInfo: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
    marginBottom: '16px'
  },
  historyInfoItem: {
    display: 'flex',
    justifyContent: 'space-between'
  },
  historyInfoLabel: {
    fontWeight: '600',
    color: '#6B7280'
  },
  historyInfoValue: {
    color: '#111217',
    fontWeight: '600'
  },
  reviewSection: {
    padding: '16px',
    backgroundColor: 'rgba(111, 193, 59, 0.05)',
    borderRadius: '12px',
    borderLeft: '4px solid #6FC13B'
  },
  reviewText: {
    margin: '0',
    color: '#6B7280',
    fontStyle: 'italic'
  },
  historyActions: {
    display: 'flex',
    gap: '12px'
  },
  favoritesSection: {
    // No specific styles needed
  },
  favoritesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  favoriteCard: {
    border: '1px solid #E5E7EB',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    transition: 'all 0.3s ease'
  },
  favoriteImage: {
    width: '80px',
    height: '80px',
    borderRadius: '16px',
    overflow: 'hidden',
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6FC13B',
    fontSize: '32px',
    border: '2px solid rgba(111, 193, 59, 0.3)'
  },
  favoriteInfo: {
    flex: 1
  },
  favoriteName: {
    margin: '0 0 8px 0',
    fontSize: '18px',
    color: '#111217',
    fontWeight: '700'
  },
  favoriteCuisine: {
    margin: '0 0 12px 0',
    color: '#6B7280'
  },
  favoriteDetails: {
    display: 'flex',
    gap: '16px',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  favoriteRating: {
    color: '#111217',
    fontSize: '14px',
    fontWeight: '600'
  },
  favoriteDelivery: {
    color: '#6B7280',
    fontSize: '14px',
    fontWeight: '600'
  },
  availableBadge: {
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    color: '#6FC13B',
    padding: '4px 8px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600',
    border: '1px solid rgba(111, 193, 59, 0.3)'
  },
  favoriteActions: {
    display: 'flex',
    gap: '12px'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px'
  },
  emptyStateText: {
    color: '#6B7280',
    marginBottom: '20px',
    fontSize: '16px'
  },
  settingsSection: {
    // No specific styles needed
  },
  settingsForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    maxWidth: '500px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  formLabel: {
    fontWeight: '600',
    color: '#6B7280',
    fontSize: '14px'
  },
  formInput: {
    padding: '14px',
    border: '2px solid #E5E7EB',
    borderRadius: '12px',
    fontSize: '14px',
    backgroundColor: '#FFFFFF',
    color: '#111217',
    transition: 'all 0.2s ease'
  },
  formTextarea: {
    padding: '14px',
    border: '2px solid #E5E7EB',
    borderRadius: '12px',
    fontSize: '14px',
    backgroundColor: '#FFFFFF',
    color: '#111217',
    resize: 'vertical',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease'
  },
  formActions: {
    display: 'flex',
    gap: '12px'
  },
  saveSettingsBtn: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 24px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: 1,
    fontSize: '16px'
  },
  cancelBtn: {
    backgroundColor: 'rgba(107, 114, 128, 0.1)',
    color: '#6B7280',
    border: '1px solid #E5E7EB',
    borderRadius: '12px',
    padding: '14px 24px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    flex: 1,
    fontSize: '16px'
  }
};

export default UserDashboard;