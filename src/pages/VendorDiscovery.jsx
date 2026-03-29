// pages/VendorDiscovery.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VendorDiscovery = ({ userData, onUpdatePreferences, onAddToCart, onAddToFavorites }) => {
  const navigate = useNavigate();
  const [selectedChef, setSelectedChef] = useState(null);
  const [dietaryFilter, setDietaryFilter] = useState('');
  const [spiceFilter, setSpiceFilter] = useState('');
  const [healthGoalFilter, setHealthGoalFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chefs, setChefs] = useState([]);
  const [recommendedMenus, setRecommendedMenus] = useState([]);
  const [userPreferences, setUserPreferences] = useState({
    dietaryRestrictions: ['Vegetarian'],
    allergies: ['None'],
    healthGoals: ['Weight Management'],
    spiceLevel: 'medium'
  });
  const [cartItems, setCartItems] = useState([]);
  const [favoriteChefs, setFavoriteChefs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [activeTab, setActiveTab] = useState('chefs');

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

  // Load initial data
  useEffect(() => {
    loadUserPreferences();
    loadChefs();
    loadRecommendedMenus();
    loadCartItems();
    loadFavoriteChefs();
  }, []);

  // Mock API calls
  const loadUserPreferences = async () => {
    try {
      const mockPreferences = userData?.preferences || {
        dietaryRestrictions: ['Vegetarian'],
        allergies: ['None'],
        healthGoals: ['Weight Management'],
        spiceLevel: 'medium'
      };
      setUserPreferences(mockPreferences);
    } catch (error) {
      console.error('Failed to load user preferences:', error);
      showNotificationMessage('Failed to load user preferences');
    }
  };

  const loadChefs = async () => {
    try {
      const mockChefs = [
        {
          id: 1,
          name: "Chef Anya's Kitchen",
          rating: 4.8,
          reviews: 125,
          specialization: "North Indian vegetarian cuisine",
          certified: true,
          deliveryTime: "25-35 min",
          distance: "1.2 km",
          image: "👩‍🍳",
          cuisine: "North Indian",
          minOrder: 200,
          deliveryFee: 0,
          isFavorite: false,
          badge: "Top Rated",
          weeklyMenu: [
            {
              id: 1,
              name: "North Indian Thali",
              description: "Complete meal with dal, 2 sabzi, 3 roti, rice, salad, papad, and dessert",
              dietary: "Vegetarian",
              spiceLevel: "Medium",
              calories: 550,
              prepTime: "25 min",
              ingredients: ["Paneer", "Spinach", "Whole Wheat Flour", "Basmati Rice"]
            },
            {
              id: 2,
              name: "Paneer Butter Masala",
              description: "Creamy tomato-based curry with soft paneer cubes",
              dietary: "Vegetarian",
              spiceLevel: "Medium",
              calories: 480,
              prepTime: "30 min",
              ingredients: ["Paneer", "Tomato", "Cream", "Butter"]
            }
          ]
        },
        {
          id: 2,
          name: "Spice Route",
          rating: 4.6,
          reviews: 89,
          specialization: "Hyderabadi & South Indian cuisine",
          certified: true,
          deliveryTime: "30-40 min",
          distance: "2.1 km",
          image: "👨‍🍳",
          cuisine: "South Indian",
          minOrder: 250,
          deliveryFee: 30,
          isFavorite: true,
          badge: "Most Popular",
          weeklyMenu: [
            {
              id: 3,
              name: "Hyderabadi Biryani",
              description: "Fragrant basmati rice cooked with vegetables and authentic spices",
              dietary: "Vegetarian",
              spiceLevel: "Hot",
              calories: 520,
              prepTime: "35 min",
              ingredients: ["Basmati Rice", "Mixed Vegetables", "Biryani Masala", "Saffron"]
            },
            {
              id: 4,
              name: "Masala Dosa",
              description: "Crispy rice crepe filled with spiced potatoes",
              dietary: "Vegetarian",
              spiceLevel: "Medium",
              calories: 320,
              prepTime: "20 min",
              ingredients: ["Rice Flour", "Potatoes", "Lentils", "Spices"]
            }
          ]
        },
        {
          id: 3,
          name: "Green Bites",
          rating: 4.9,
          reviews: 203,
          specialization: "Healthy & Organic meals",
          certified: true,
          deliveryTime: "20-30 min",
          distance: "0.8 km",
          image: "🌱",
          cuisine: "Healthy",
          minOrder: 300,
          deliveryFee: 0,
          isFavorite: false,
          badge: "Healthy Choice",
          weeklyMenu: [
            {
              id: 5,
              name: "Quinoa Salad Bowl",
              description: "Protein-packed quinoa with fresh vegetables and lemon dressing",
              dietary: "Vegan",
              spiceLevel: "Mild",
              calories: 320,
              prepTime: "15 min",
              ingredients: ["Quinoa", "Fresh Vegetables", "Lemon Dressing", "Avocado"]
            },
            {
              id: 6,
              name: "Avocado Toast",
              description: "Whole grain toast with mashed avocado and cherry tomatoes",
              dietary: "Vegan",
              spiceLevel: "Mild",
              calories: 280,
              prepTime: "10 min",
              ingredients: ["Whole Grain Bread", "Avocado", "Cherry Tomatoes", "Lemon"]
            }
          ]
        }
      ];
      setChefs(mockChefs);
    } catch (error) {
      console.error('Failed to load chefs:', error);
      showNotificationMessage('Failed to load chefs');
    }
  };

  const loadRecommendedMenus = async (preferences = userPreferences) => {
    try {
      const mockMenus = [
        {
          id: 1,
          name: "Palak Paneer Combo",
          chef: "Chef Anya's Kitchen",
          chefId: 1,
          description: "Fresh spinach with cottage cheese, served with 2 roti and jeera rice",
          dietary: preferences.dietaryRestrictions[0] || "Vegetarian",
          spiceLevel: preferences.spiceLevel === 'mild' ? 'Mild' : 
                     preferences.spiceLevel === 'medium' ? 'Medium' : 'Spicy',
          healthGoal: preferences.healthGoals[0] || "Balanced Nutrition",
          rating: 4.8,
          calories: 450,
          price: 250,
          deliveryTime: "25 min",
          image: "🍽️",
          prepTime: "20 min"
        },
        {
          id: 2,
          name: "Vegetable Biryani Bowl",
          chef: "Spice Route",
          chefId: 2,
          description: "Fragrant basmati rice cooked with assorted vegetables and spices",
          dietary: "Vegetarian",
          spiceLevel: "Medium",
          healthGoal: "Balanced Nutrition",
          rating: 4.7,
          calories: 420,
          price: 280,
          deliveryTime: "30 min",
          image: "🍚",
          prepTime: "35 min"
        }
      ];
      setRecommendedMenus(mockMenus);
    } catch (error) {
      console.error('Failed to load recommended menus:', error);
      showNotificationMessage('Failed to load recommended menus');
    }
  };

  const loadCartItems = async () => {
    try {
      setCartItems([]);
    } catch (error) {
      console.error('Failed to load cart items:', error);
    }
  };

  const loadFavoriteChefs = async () => {
    try {
      const mockFavorites = [2];
      setFavoriteChefs(mockFavorites);
    } catch (error) {
      console.error('Failed to load favorite chefs:', error);
    }
  };

  // Preference Management Functions
  const handleUpdatePreferences = async (newPreferences) => {
    setIsLoading(true);
    try {
      setUserPreferences(newPreferences);
      
      if (onUpdatePreferences) {
        onUpdatePreferences(newPreferences);
      }
      
      loadRecommendedMenus(newPreferences);
      showNotificationMessage('Preferences updated successfully!');
    } catch (error) {
      console.error('Failed to update preferences:', error);
      showNotificationMessage('Failed to update preferences. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditPreferencesClick = () => {
    navigate('/preferences');
  };

  // Filter Functions
  const calculatePreferenceMatch = (chef) => {
    let score = 0;
    
    chef.weeklyMenu?.forEach(item => {
      userPreferences.dietaryRestrictions.forEach(pref => {
        if (item.dietary?.toLowerCase().includes(pref.toLowerCase()) ||
            pref.toLowerCase().includes(item.dietary?.toLowerCase())) {
          score += 3;
        }
      });
      
      const userSpice = userPreferences.spiceLevel === 'mild' ? 'Mild' :
                       userPreferences.spiceLevel === 'medium' ? 'Medium' : 'Spicy';
      if (item.spiceLevel === userSpice) {
        score += 2;
      }
    });
    
    return score;
  };

  const handleApplyFilters = async () => {
    setIsLoading(true);
    try {
      const filtered = chefs.filter(chef => {
        const matchesDietary = !dietaryFilter || 
          dietaryFilter === 'match-preferences' ? 
            chef.weeklyMenu?.some(item => 
              userPreferences.dietaryRestrictions.some(pref => 
                item.dietary?.toLowerCase().includes(pref.toLowerCase()) ||
                pref.toLowerCase().includes(item.dietary?.toLowerCase())
              )
            ) :
            chef.weeklyMenu?.some(item => item.dietary === dietaryFilter);

        const matchesSpice = !spiceFilter || 
          spiceFilter === 'match-preferences' ? 
            chef.weeklyMenu?.some(item => {
              const userSpice = userPreferences.spiceLevel === 'mild' ? 'Mild' :
                              userPreferences.spiceLevel === 'medium' ? 'Medium' : 'Spicy';
              return item.spiceLevel === userSpice;
            }) :
            chef.weeklyMenu?.some(item => item.spiceLevel === spiceFilter);

        const matchesHealthGoal = !healthGoalFilter || 
          healthGoalFilter === 'match-preferences' ? 
            chef.weeklyMenu?.some(item => 
              userPreferences.healthGoals.some(goal => 
                item.healthGoal?.toLowerCase().includes(goal.toLowerCase()) ||
                goal.toLowerCase().includes(item.healthGoal?.toLowerCase())
              )
            ) :
            chef.weeklyMenu?.some(item => item.healthGoal === healthGoalFilter);

        const matchesSearch = !searchQuery || 
          chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chef.specialization.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesDietary && matchesSpice && matchesHealthGoal && matchesSearch;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'rating':
            return b.rating - a.rating;
          case 'deliveryTime':
            return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
          case 'distance':
            return parseFloat(a.distance) - parseFloat(b.distance);
          case 'preference-match':
            return calculatePreferenceMatch(b) - calculatePreferenceMatch(a);
          default:
            return 0;
        }
      });

      setChefs(sorted);
      setShowFilters(false);
      showNotificationMessage(`🎯 Filters applied! Showing ${sorted.length} chefs`);
    } catch (error) {
      console.error('Failed to apply filters:', error);
      showNotificationMessage('Failed to apply filters. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickMatch = () => {
    setDietaryFilter('match-preferences');
    setSpiceFilter('match-preferences');
    setHealthGoalFilter('match-preferences');
    setSortBy('preference-match');
    
    setTimeout(() => {
      handleApplyFilters();
    }, 100);
  };

  const handleClearFilters = () => {
    setDietaryFilter('');
    setSpiceFilter('');
    setHealthGoalFilter('');
    setSearchQuery('');
    setSortBy('rating');
    loadChefs();
    showNotificationMessage('Filters cleared!');
  };

  // Core Action Functions
  const handleAddToCart = async (item, type = 'menu') => {
    setIsLoading(true);
    try {
      const newItem = {
        id: Date.now(),
        ...item,
        type,
        chefId: selectedChef,
        chefName: chefs.find(chef => chef.id === selectedChef)?.name,
        addedAt: new Date().toISOString()
      };
      
      setCartItems(prev => [...prev, newItem]);
      
      if (onAddToCart) {
        onAddToCart(newItem);
      }
      
      showNotificationMessage(`✅ ${item.name} added to cart!`);
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      showNotificationMessage('Failed to add item to cart. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleFavorite = async (chefId) => {
    setIsLoading(true);
    try {
      const isCurrentlyFavorite = favoriteChefs.includes(chefId);
      
      if (isCurrentlyFavorite) {
        setFavoriteChefs(prev => prev.filter(id => id !== chefId));
      } else {
        setFavoriteChefs(prev => [...prev, chefId]);
      }
      
      setChefs(prev => prev.map(chef => 
        chef.id === chefId 
          ? { ...chef, isFavorite: !isCurrentlyFavorite }
          : chef
      ));
      
      if (onAddToFavorites) {
        onAddToFavorites(chefId, !isCurrentlyFavorite);
      }
      
      showNotificationMessage(
        isCurrentlyFavorite ? 'Removed from favorites!' : 'Added to favorites!'
      );
    } catch (error) {
      console.error('Failed to update favorites:', error);
      showNotificationMessage('Failed to update favorites. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleDashboardClick = () => {
    navigate('/userdashboard');
  };

  const handleViewFullMenu = (chefId) => {
    const chef = chefs.find(c => c.id === chefId);
    navigate('/fullmenu', { 
      state: { 
        weeklyMenu: chef.weeklyMenu,
        chefName: chef.name
      }
    });
  };

  const handleViewProfile = (chefId) => {
    navigate('/vendor-details', { 
      state: { chefId }
    });
  };

  // Filter chefs based on search and filters
  const filteredChefs = chefs.filter(chef => {
    const matchesSearch = !searchQuery || 
      chef.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chef.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chef.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  if (!userPreferences) {
    return <div style={styles.loading}>Loading chef discovery...</div>;
  }

  // Dynamic styles using the color palette
  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: colors.background,
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    notification: {
      position: 'fixed',
      top: '20px',
      right: '20px',
      backgroundColor: colors.primary,
      color: colors.background,
      padding: '16px 24px',
      borderRadius: '12px',
      boxShadow: `0 10px 25px ${colors.primary}30`,
      zIndex: 1000,
      fontWeight: '600',
      fontSize: '14px',
      backdropFilter: 'blur(10px)'
    },
    loading: {
      textAlign: 'center',
      padding: '100px 20px',
      fontSize: '18px',
      color: colors.textMuted
    },
    header: {
      marginBottom: '24px',
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.eggplant} 100%)`,
      borderRadius: '20px',
      padding: '32px 40px',
      color: colors.background,
      boxShadow: `0 20px 40px ${colors.primary}15`
    },
    headerContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '20px'
    },
    backButton: {
      background: 'rgba(255,255,255,0.15)',
      border: 'none',
      color: colors.background,
      padding: '12px 20px',
      borderRadius: '12px',
      cursor: 'pointer',
      fontWeight: '600',
      backdropFilter: 'blur(10px)',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    title: {
      margin: '0 0 8px 0',
      fontSize: '32px',
      fontWeight: '800',
      background: 'linear-gradient(45deg, #fff, #f0fdf4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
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
    dashboardBtn: {
      padding: '14px 24px',
      backgroundColor: 'rgba(255,255,255,0.95)',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
      fontSize: '14px',
      color: colors.textDark
    },
    preferencesBanner: {
      backgroundColor: colors.background,
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.border}`
    },
    preferencesContent: {
      flex: 1
    },
    preferencesHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px'
    },
    preferencesTitle: {
      fontWeight: '700',
      color: colors.textDark,
      fontSize: '18px'
    },
    matchScore: {
      backgroundColor: colors.primary,
      color: colors.background,
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '700'
    },
    preferencesTags: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap'
    },
    preferenceTag: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      padding: '8px 16px',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: '600',
      border: `1px solid ${colors.primary}30`
    },
    editPreferencesBtn: {
      backgroundColor: '#f8fafc',
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: '12px 20px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px',
      color: colors.textMuted,
      transition: 'all 0.2s ease'
    },
    quickStatsSection: {
      marginBottom: '24px'
    },
    quickStats: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px'
    },
    quickStat: {
      backgroundColor: colors.background,
      padding: '24px',
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      border: `1px solid ${colors.border}`
    },
    quickStatIcon: {
      fontSize: '32px',
      padding: '12px',
      backgroundColor: `${colors.primary}15`,
      borderRadius: '12px'
    },
    quickStatNumber: {
      fontSize: '24px',
      fontWeight: '800',
      color: colors.textDark,
      marginBottom: '4px'
    },
    quickStatLabel: {
      color: colors.textMuted,
      fontSize: '14px',
      fontWeight: '600'
    },
    searchSection: {
      backgroundColor: colors.background,
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      border: `1px solid ${colors.border}`
    },
    searchContainer: {
      display: 'flex',
      gap: '16px',
      alignItems: 'center',
      marginBottom: '20px'
    },
    searchInputContainer: {
      flex: 1,
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    },
    searchIcon: {
      position: 'absolute',
      left: '16px',
      fontSize: '18px',
      color: colors.textMuted
    },
    searchInput: {
      flex: 1,
      padding: '16px 16px 16px 48px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '16px',
      backgroundColor: '#f8fafc',
      transition: 'all 0.2s ease',
      color: colors.textDark
    },
    filterToggleBtn: {
      backgroundColor: '#f1f5f9',
      color: colors.textMuted,
      border: 'none',
      borderRadius: '12px',
      padding: '16px 24px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    tabs: {
      display: 'flex',
      gap: '8px',
      borderBottom: `2px solid ${colors.border}`,
      paddingBottom: '0'
    },
    tab: {
      backgroundColor: 'transparent',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px 8px 0 0',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      color: colors.textMuted,
      transition: 'all 0.2s ease'
    },
    activeTab: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      borderBottom: `3px solid ${colors.primary}`
    },
    filtersSection: {
      backgroundColor: colors.background,
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
      border: `1px solid ${colors.border}`
    },
    filtersHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    },
    filtersTitle: {
      margin: '0',
      fontSize: '20px',
      color: colors.textDark,
      fontWeight: '700'
    },
    closeFiltersBtn: {
      backgroundColor: 'transparent',
      border: 'none',
      fontSize: '20px',
      color: colors.textMuted,
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '8px'
    },
    filterGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '24px'
    },
    filterGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    filterLabel: {
      fontWeight: '600',
      color: colors.textDark,
      fontSize: '14px',
      marginBottom: '4px'
    },
    filterSelect: {
      padding: '14px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '14px',
      backgroundColor: '#f8fafc',
      fontWeight: '500',
      color: colors.textDark,
      transition: 'all 0.2s ease'
    },
    filterActions: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '16px'
    },
    quickMatchBtn: {
      backgroundColor: colors.carrot,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      padding: '14px 24px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    filterActionButtons: {
      display: 'flex',
      gap: '12px'
    },
    applyFiltersBtn: {
      backgroundColor: colors.primary,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      padding: '14px 24px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    clearFiltersBtn: {
      backgroundColor: '#f8fafc',
      color: colors.textMuted,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: '14px 24px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    content: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    mainContent: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    chefsSection: {
      // No specific styles needed
    },
    sectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px'
    },
    sectionTitle: {
      margin: '0',
      fontSize: '24px',
      color: colors.textDark,
      fontWeight: '700'
    },
    resultsCount: {
      color: colors.textMuted,
      fontWeight: '600'
    },
    chefsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
      gap: '24px'
    },
    chefCard: {
      backgroundColor: colors.background,
      borderRadius: '20px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      border: `1px solid ${colors.border}`,
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    selectedChef: {
      borderColor: colors.primary,
      boxShadow: `0 8px 30px ${colors.primary}15`,
      transform: 'translateY(-2px)'
    },
    chefCardHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '16px'
    },
    chefImage: {
      width: '80px',
      height: '80px',
      borderRadius: '16px',
      overflow: 'hidden',
      backgroundColor: `${colors.primary}15`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: colors.primary,
      fontSize: '32px',
      border: `3px solid ${colors.primary}30`,
      position: 'relative'
    },
    chefBadge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      backgroundColor: colors.banana,
      color: colors.textDark,
      padding: '4px 8px',
      borderRadius: '12px',
      fontSize: '10px',
      fontWeight: '700'
    },
    chefMainInfo: {
      flex: 1
    },
    chefName: {
      margin: '0 0 8px 0',
      fontSize: '20px',
      color: colors.textDark,
      fontWeight: '700'
    },
    chefRating: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    stars: {
      color: colors.banana,
      fontWeight: '600',
      fontSize: '14px'
    },
    reviews: {
      color: colors.textMuted,
      fontSize: '12px'
    },
    favoriteBtn: {
      backgroundColor: '#f8fafc',
      border: `1px solid ${colors.border}`,
      borderRadius: '10px',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'all 0.2s ease'
    },
    favoritedBtn: {
      backgroundColor: `${colors.pepper}15`,
      borderColor: colors.pepper,
      color: colors.pepper
    },
    specialization: {
      margin: '0 0 20px 0',
      color: colors.textMuted,
      fontSize: '14px',
      lineHeight: '1.5'
    },
    chefStats: {
      display: 'flex',
      gap: '16px',
      marginBottom: '20px'
    },
    statItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    statIcon: {
      fontSize: '14px'
    },
    statText: {
      color: colors.textMuted,
      fontSize: '12px',
      fontWeight: '600'
    },
    pricingSection: {
      marginBottom: '20px'
    },
    pricingInfo: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    minOrder: {
      color: colors.textDark,
      fontSize: '14px',
      fontWeight: '600'
    },
    freeDelivery: {
      color: colors.primary,
      fontSize: '12px',
      fontWeight: '700',
      backgroundColor: `${colors.primary}15`,
      padding: '6px 12px',
      borderRadius: '8px'
    },
    deliveryFee: {
      color: colors.textMuted,
      fontSize: '12px',
      fontWeight: '600'
    },
    actionButtons: {
      display: 'flex',
      gap: '12px'
    },
    primaryBtn: {
      flex: 1,
      backgroundColor: colors.primary,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      padding: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    secondaryBtn: {
      flex: 1,
      backgroundColor: colors.carrot,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      padding: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    emptyState: {
      textAlign: 'center',
      padding: '80px 40px',
      backgroundColor: colors.background,
      borderRadius: '20px',
      border: `2px dashed ${colors.border}`
    },
    emptyStateIcon: {
      fontSize: '64px',
      marginBottom: '20px',
      opacity: '0.5'
    },
    emptyStateTitle: {
      margin: '0 0 12px 0',
      color: colors.textDark,
      fontWeight: '700',
      fontSize: '24px'
    },
    emptyStateText: {
      color: colors.textMuted,
      marginBottom: '24px',
      fontSize: '16px',
      lineHeight: '1.6'
    }
  };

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
            <button 
              style={styles.backButton}
              onClick={handleBackClick}
              disabled={isLoading}
            >
              ← Back
            </button>
            <div>
              <h1 style={styles.title}>Discover Culinary Experts</h1>
              <p style={styles.subtitle}>Personalized chefs based on your preferences</p>
            </div>
          </div>
          <div style={styles.headerActions}>
            <button 
              style={styles.dashboardBtn}
              onClick={handleDashboardClick}
              disabled={isLoading}
            >
              📊 Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* User Preferences Banner */}
      <div style={styles.preferencesBanner}>
        <div style={styles.preferencesContent}>
          <div style={styles.preferencesHeader}>
            <span style={styles.preferencesTitle}>Your Food Profile</span>
            <span style={styles.matchScore}>92% Match</span>
          </div>
          <div style={styles.preferencesTags}>
            <span style={styles.preferenceTag}>
              🌱 {userPreferences.dietaryRestrictions.join(', ') || 'No restrictions'}
            </span>
            <span style={styles.preferenceTag}>
              🌶️ {userPreferences.spiceLevel ? 
                userPreferences.spiceLevel.charAt(0).toUpperCase() + userPreferences.spiceLevel.slice(1) 
                : 'Not set'} Spice
            </span>
            <span style={styles.preferenceTag}>
              💪 {userPreferences.healthGoals.join(', ') || 'General Wellness'}
            </span>
          </div>
        </div>
        <button 
          style={styles.editPreferencesBtn}
          onClick={handleEditPreferencesClick}
          disabled={isLoading}
        >
          ✏️ Edit Preferences
        </button>
      </div>

      {/* Quick Stats */}
      <div style={styles.quickStatsSection}>
        <div style={styles.quickStats}>
          <div style={styles.quickStat}>
            <div style={styles.quickStatIcon}>👨‍🍳</div>
            <div>
              <div style={styles.quickStatNumber}>{filteredChefs.length}</div>
              <div style={styles.quickStatLabel}>Available Chefs</div>
            </div>
          </div>
          <div style={styles.quickStat}>
            <div style={styles.quickStatIcon}>❤️</div>
            <div>
              <div style={styles.quickStatNumber}>{favoriteChefs.length}</div>
              <div style={styles.quickStatLabel}>Favorites</div>
            </div>
          </div>
          <div style={styles.quickStat}>
            <div style={styles.quickStatIcon}>⚡</div>
            <div>
              <div style={styles.quickStatNumber}>15-25min</div>
              <div style={styles.quickStatLabel}>Avg. Delivery</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Tabs */}
      <div style={styles.searchSection}>
        <div style={styles.searchContainer}>
          <div style={styles.searchInputContainer}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search chefs, cuisines, or specialties..."
              style={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleApplyFilters()}
            />
          </div>
          <button 
            style={styles.filterToggleBtn}
            onClick={() => setShowFilters(!showFilters)}
          >
            🎯 Filters
          </button>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'chefs' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('chefs')}
          >
            👨‍🍳 All Chefs
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'favorites' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ Favorites
          </button>
          <button 
            style={{
              ...styles.tab,
              ...(activeTab === 'recommended' ? styles.activeTab : {})
            }}
            onClick={() => setActiveTab('recommended')}
          >
            ⭐ Recommended
          </button>
        </div>
      </div>

      {/* Filters Section */}
      {showFilters && (
        <div style={styles.filtersSection}>
          <div style={styles.filtersHeader}>
            <h3 style={styles.filtersTitle}>Refine Your Search</h3>
            <button 
              style={styles.closeFiltersBtn}
              onClick={() => setShowFilters(false)}
            >
              ✕
            </button>
          </div>
          
          <div style={styles.filterGrid}>
            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Dietary Preferences</label>
              <select 
                style={styles.filterSelect}
                value={dietaryFilter} 
                onChange={(e) => setDietaryFilter(e.target.value)}
              >
                <option value="">All Diets</option>
                <option value="match-preferences">🎯 Match My Preferences</option>
                <option value="Vegetarian">🌱 Vegetarian</option>
                <option value="Vegan">💚 Vegan</option>
                <option value="Gluten-Free">🌾 Gluten-Free</option>
              </select>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Spice Level</label>
              <select 
                style={styles.filterSelect}
                value={spiceFilter} 
                onChange={(e) => setSpiceFilter(e.target.value)}
              >
                <option value="">All Levels</option>
                <option value="match-preferences">🎯 Match My Preference</option>
                <option value="Mild">😊 Mild</option>
                <option value="Medium">😋 Medium</option>
                <option value="Spicy">🔥 Spicy</option>
              </select>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Health Goals</label>
              <select 
                style={styles.filterSelect}
                value={healthGoalFilter} 
                onChange={(e) => setHealthGoalFilter(e.target.value)}
              >
                <option value="">All Goals</option>
                <option value="match-preferences">🎯 Match My Goals</option>
                <option value="Weight Loss">⚖️ Weight Loss</option>
                <option value="Muscle Gain">💪 Muscle Gain</option>
              </select>
            </div>

            <div style={styles.filterGroup}>
              <label style={styles.filterLabel}>Sort By</label>
              <select 
                style={styles.filterSelect}
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">⭐ Highest Rating</option>
                <option value="deliveryTime">🚚 Fastest Delivery</option>
                <option value="distance">📍 Nearest</option>
                <option value="preference-match">🎯 Best Match</option>
              </select>
            </div>
          </div>

          <div style={styles.filterActions}>
            <button 
              style={styles.quickMatchBtn}
              onClick={handleQuickMatch}
            >
              🎯 Quick Match
            </button>
            <div style={styles.filterActionButtons}>
              <button 
                style={styles.clearFiltersBtn} 
                onClick={handleClearFilters}
              >
                Clear
              </button>
              <button 
                style={styles.applyFiltersBtn} 
                onClick={handleApplyFilters}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.content}>
        {/* Main Content */}
        <div style={styles.mainContent}>
          {/* Chefs Grid */}
          <div style={styles.chefsSection}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>
                {activeTab === 'favorites' ? 'Your Favorite Chefs' : 
                 activeTab === 'recommended' ? 'Recommended For You' : 
                 'Available Chefs'}
                <span style={styles.resultsCount}> ({filteredChefs.length})</span>
              </h2>
            </div>
            
            <div style={styles.chefsGrid}>
              {filteredChefs.map(chef => (
                <div 
                  key={chef.id}
                  style={{
                    ...styles.chefCard,
                    ...(selectedChef === chef.id ? styles.selectedChef : {})
                  }}
                >
                  {/* Chef Card Header */}
                  <div style={styles.chefCardHeader}>
                    <div style={styles.chefImage}>
                      <div style={styles.placeholderImage}>{chef.image}</div>
                      {chef.badge && (
                        <div style={styles.chefBadge}>{chef.badge}</div>
                      )}
                    </div>
                    <div style={styles.chefMainInfo}>
                      <h3 style={styles.chefName}>{chef.name}</h3>
                      <div style={styles.chefRating}>
                        <span style={styles.stars}>⭐ {chef.rating}</span>
                        <span style={styles.reviews}>({chef.reviews})</span>
                      </div>
                    </div>
                    <button 
                      style={{
                        ...styles.favoriteBtn,
                        ...(favoriteChefs.includes(chef.id) ? styles.favoritedBtn : {})
                      }}
                      onClick={() => handleToggleFavorite(chef.id)}
                    >
                      {favoriteChefs.includes(chef.id) ? '❤️' : '🤍'}
                    </button>
                  </div>

                  {/* Chef Specialization */}
                  <p style={styles.specialization}>{chef.specialization}</p>

                  {/* Chef Stats */}
                  <div style={styles.chefStats}>
                    <div style={styles.statItem}>
                      <span style={styles.statIcon}>🚚</span>
                      <span style={styles.statText}>{chef.deliveryTime}</span>
                    </div>
                    <div style={styles.statItem}>
                      <span style={styles.statIcon}>📍</span>
                      <span style={styles.statText}>{chef.distance}</span>
                    </div>
                    <div style={styles.statItem}>
                      <span style={styles.statIcon}>🍽️</span>
                      <span style={styles.statText}>{chef.cuisine}</span>
                    </div>
                  </div>

                 

                  {/* Action Buttons */}
                  <div style={styles.actionButtons}>
                    <button 
                      style={styles.secondaryBtn}
                      onClick={() => handleViewFullMenu(chef.id)}
                    >
                      📖 View Menu
                    </button>
                    <button 
                      style={styles.primaryBtn}
                      onClick={() => handleViewProfile(chef.id)}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredChefs.length === 0 && (
              <div style={styles.emptyState}>
                <div style={styles.emptyStateIcon}>🔍</div>
                <h3 style={styles.emptyStateTitle}>No chefs found</h3>
                <p style={styles.emptyStateText}>
                  {searchQuery 
                    ? `No chefs match "${searchQuery}". Try different search terms.`
                    : 'No chefs available with current filters.'
                  }
                </p>
                <button 
                  style={styles.clearFiltersBtn}
                  onClick={handleClearFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDiscovery;