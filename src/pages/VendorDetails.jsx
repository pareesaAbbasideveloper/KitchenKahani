// pages/VendorDetails.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const VendorDetails = ({ onAddToCart, onAddToFavorites, onContactVendor }) => {
  const navigate = useNavigate();
  const { vendorId } = useParams();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [vendorData, setVendorData] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [cartItems, setCartItems] = useState([]);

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

  // Load vendor data on component mount
  useEffect(() => {
    loadVendorData();
    checkIfFavorite();
    loadCartItems();
  }, [vendorId]);

  // Mock API calls - replace with actual endpoints
  const loadVendorData = async () => {
    setIsLoading(true);
    try {
      const mockVendorData = {
        id: vendorId || '1',
        name: "Chef Anya's Kitchen",
        rating: 4.8,
        reviews: 125,
        deliveryTime: "25-35 min",
        specialization: "Home chef specializing in North Indian vegetarian cuisine",
        image: "👩‍🍳",
        certified: true,
        features: ["Food Safety Certified", "100% Vegetarian", "Top Rated"],
        weeklyMenu: [
          {
            day: "Monday",
            menu: "Palak Paneer + 2 Roti + Jeera Rice + Salad + Pickle",
            calories: 450,
            dietary: "Veg",
            spiceLevel: "Mild",
            special: true
          },
          {
            day: "Tuesday",
            menu: "Chole Bhature + Pickle + Salad + Sweet Lassi",
            calories: 520,
            dietary: "Veg",
            spiceLevel: "Medium"
          },
          {
            day: "Wednesday",
            menu: "Dal Makhani + 2 Naan + Rice + Raita + Papad",
            calories: 480,
            dietary: "Veg",
            spiceLevel: "Mild"
          },
          {
            day: "Thursday",
            menu: "Vegetable Biryani + Raita + Mirchi Ka Salan + Boondi",
            calories: 510,
            dietary: "Veg",
            spiceLevel: "Hot",
            spicy: true
          }
        ],
        testimonials: [
          {
            text: "Chef Anya's food tastes just like home! The Palak Paneer is amazing.",
            author: "Priya S.",
            duration: "2 months subscriber"
          },
          {
            text: "Best decision I made for my health. Lost 4kg in 2 months!",
            author: "Rohan M.",
            duration: "3 months subscriber"
          }
        ]
      };
      setVendorData(mockVendorData);
    } catch (error) {
      console.error('Failed to load vendor data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkIfFavorite = async () => {
    try {
      setIsFavorite(false);
    } catch (error) {
      console.error('Failed to check favorite status:', error);
    }
  };

  const loadCartItems = async () => {
    try {
      setCartItems([]);
    } catch (error) {
      console.error('Failed to load cart items:', error);
    }
  };

  // API Integration Handlers
  const handleSelectPlan = async (planType) => {
    setIsLoading(true);
    try {
      const planData = getPlanData(planType);
      setSelectedPlan(planType);
      
      // Navigate to checkout page with plan and vendor data
      navigate('/checkout', {
        state: {
          plan: planData,
          vendor: vendorData,
          planType: planType
        }
      });
      
    } catch (error) {
      console.error('Failed to select plan:', error);
      alert('Failed to add plan to cart. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToFavorites = async () => {
    setIsLoading(true);
    try {
      setIsFavorite(!isFavorite);
      
      if (onAddToFavorites) {
        onAddToFavorites(vendorId, !isFavorite);
      }
      
      alert(isFavorite ? 'Removed from favorites!' : 'Added to favorites!');
    } catch (error) {
      console.error('Failed to update favorites:', error);
      alert('Failed to update favorites. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleContactChef = async () => {
    try {
      if (onContactVendor) {
        onContactVendor(vendorId, 'chat');
      }
      alert('💬 Opening chat with chef...');
    } catch (error) {
      console.error('Failed to initiate chat:', error);
      alert('Failed to start chat. Please try again.');
    }
  };

  const handleCallKitchen = async () => {
    try {
      if (onContactVendor) {
        onContactVendor(vendorId, 'call');
      }
      alert('📞 Calling kitchen...');
    } catch (error) {
      console.error('Failed to initiate call:', error);
      alert('Failed to call kitchen. Please try again.');
    }
  };

  const handleViewFullMenu = async () => {
    try {
      alert('📖 Opening full menu...');
    } catch (error) {
      console.error('Failed to load full menu:', error);
      alert('Failed to load menu. Please try again.');
    }
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleDashboardClick = () => {
    navigate('/userdashboard');
  };

  const handleBrowseChefClick = () => {
    navigate('/vendor-discovery');
  };

  // Helper function to get plan data
  const getPlanData = (planType) => {
    const plans = {
      lunch: {
        id: 'lunch-monthly',
        title: 'Lunch Only',
        price: 4999,
        originalPrice: 5880,
        meals: 20,
        pricePerMeal: 250,
        savings: 15,
        features: ['Monday to Friday', 'Free delivery', 'Cancel anytime'],
        period: 'monthly'
      },
      dinner: {
        id: 'dinner-monthly',
        title: 'Dinner Only',
        price: 5499,
        originalPrice: 6875,
        meals: 20,
        pricePerMeal: 275,
        savings: 20,
        features: ['Monday to Friday', 'Free delivery', 'Cancel anytime'],
        period: 'monthly'
      },
      combo: {
        id: 'combo-monthly',
        title: 'Combo Plan',
        price: 8999,
        originalPrice: 12855,
        meals: 40,
        pricePerMeal: 225,
        savings: 30,
        features: ['Lunch + Dinner', 'Monday to Saturday', 'Free delivery', 'Priority support'],
        period: 'monthly',
        featured: true
      }
    };
    return plans[planType] || plans.lunch;
  };

  if (isLoading && !vendorData) {
    return <div style={styles.loading}>Loading vendor details...</div>;
  }

  if (!vendorData) {
    return <div style={styles.error}>Failed to load vendor details</div>;
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <button 
            style={styles.backButton}
            onClick={handleBackClick}
            disabled={isLoading}
          >
            ← Back
          </button>
          <div style={styles.headerActions}>
            <button 
              style={styles.dashboardBtn}
              onClick={handleDashboardClick}
              disabled={isLoading}
            >
              📊 Dashboard
            </button>
            <button 
              style={styles.browseChefBtn}
              onClick={handleBrowseChefClick}
              disabled={isLoading}
            >
              👨‍🍳 Browse Chefs
            </button>
          </div>
        </div>
      </header>

      {/* Vendor Profile */}
      <div style={styles.vendorProfileSection}>
        <div style={styles.vendorInfo}>
          <div style={styles.vendorImageContainer}>
            <div style={styles.vendorImage}>
              <div style={styles.placeholderImage}>{vendorData.image}</div>
            </div>
            <div style={styles.verifiedBadge}>✅</div>
          </div>
          <div style={styles.vendorDetails}>
            <h1 style={styles.vendorName}>{vendorData.name}</h1>
            <div style={styles.ratingContainer}>
              <span style={styles.stars}>★★★★★</span>
              <span style={styles.ratingText}>{vendorData.rating} ({vendorData.reviews} reviews)</span>
              <span style={styles.deliveryTime}>🚚 {vendorData.deliveryTime}</span>
            </div>
            <p style={styles.specialization}>{vendorData.specialization}</p>
            <div style={styles.features}>
              {vendorData.features.map((feature, index) => (
                <span key={index} style={styles.featureBadge}>
                  {feature.includes('Certified') ? '💷' : 
                   feature.includes('Vegetarian') ? '🌱' : '⭐'} {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Special Offer Banner */}
      <div style={styles.specialOffer}>
        🎉 <strong>First-time customer offer:</strong> Get 20% off on your first order! Use code WELCOME20
      </div>

      {/* Subscription Plans */}
      <div style={styles.subscriptionPlansSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>🥕 Monthly Subscription Plans</h2>
          <p style={styles.sectionSubtitle}>Fresh meals delivered daily - Save up to 30%</p>
        </div>
        <div style={styles.plansContainer}>
          {/* Lunch Plan */}
          <div 
            style={{
              ...styles.planCard,
              ...(selectedPlan === 'lunch' ? styles.selectedPlan : {})
            }}
          >
            <div style={styles.planHeader}>
              <h3 style={styles.planTitle}>🍽️ Lunch Only</h3>
              <div style={styles.savingsBadge}>Save 15%</div>
            </div>
            <div style={styles.priceContainer}>
              <div style={styles.price}>₹4,999/mo</div>
              <div style={styles.originalPrice}>₹5,880</div>
            </div>
            <div style={styles.meals}>20 meals • ₹250 per meal</div>
            <ul style={styles.planFeatures}>
              <li>✅ Monday to Friday</li>
              <li>✅ Free delivery</li>
              <li>✅ Cancel anytime</li>
            </ul>
            <button 
              style={{
                ...styles.selectPlanBtn,
                ...(selectedPlan === 'lunch' ? styles.selectedBtn : {})
              }}
              onClick={() => handleSelectPlan('lunch')}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Adding...' : (selectedPlan === 'lunch' ? '✅ Selected' : '🥕 Select Plan')}
            </button>
          </div>

          {/* Dinner Plan */}
          <div 
            style={{
              ...styles.planCard,
              ...(selectedPlan === 'dinner' ? styles.selectedPlan : {})
            }}
          >
            <div style={styles.planHeader}>
              <h3 style={styles.planTitle}>🌙 Dinner Only</h3>
              <div style={styles.savingsBadge}>Save 20%</div>
            </div>
            <div style={styles.priceContainer}>
              <div style={styles.price}>₹5,499/mo</div>
              <div style={styles.originalPrice}>₹6,875</div>
            </div>
            <div style={styles.meals}>20 meals • ₹275 per meal</div>
            <ul style={styles.planFeatures}>
              <li>✅ Monday to Friday</li>
              <li>✅ Free delivery</li>
              <li>✅ Cancel anytime</li>
            </ul>
            <button 
              style={{
                ...styles.selectPlanBtn,
                ...(selectedPlan === 'dinner' ? styles.selectedBtn : {})
              }}
              onClick={() => handleSelectPlan('dinner')}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Adding...' : (selectedPlan === 'dinner' ? '✅ Selected' : '🥕 Select Plan')}
            </button>
          </div>

          {/* Combo Plan */}
          <div 
            style={{
              ...styles.planCard,
              ...styles.featuredPlan,
              ...(selectedPlan === 'combo' ? styles.selectedPlan : {})
            }}
          >
            <div style={styles.popularBadge}>🥇 MOST POPULAR</div>
            <div style={styles.planHeader}>
              <h3 style={styles.planTitle}>👑 Combo Plan</h3>
              <div style={styles.savingsBadge}>Save 30%</div>
            </div>
            <div style={styles.priceContainer}>
              <div style={styles.price}>₹8,999/mo</div>
              <div style={styles.originalPrice}>₹12,855</div>
            </div>
            <div style={styles.meals}>40 meals • ₹225 per meal</div>
            <ul style={styles.planFeatures}>
              <li>✅ Lunch + Dinner</li>
              <li>✅ Monday to Saturday</li>
              <li>✅ Free delivery</li>
              <li>✅ Priority support</li>
            </ul>
            <button 
              style={{
                ...styles.selectPlanBtn,
                ...styles.featuredBtn,
                ...(selectedPlan === 'combo' ? styles.selectedBtn : {})
              }}
              onClick={() => handleSelectPlan('combo')}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Adding...' : (selectedPlan === 'combo' ? '✅ Selected' : '🚀 Get Best Value')}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={styles.quickActions}>
        <button 
          style={styles.quickActionBtn}
          onClick={handleContactChef}
          disabled={isLoading}
        >
          💬 Chat with Chef
        </button>
        <button 
          style={styles.quickActionBtn}
          onClick={handleCallKitchen}
          disabled={isLoading}
        >
          📞 Call Kitchen
        </button>
        <button 
          style={{
            ...styles.quickActionBtn,
            ...(isFavorite ? styles.favoriteBtn : {})
          }}
          onClick={handleAddToFavorites}
          disabled={isLoading}
        >
          {isFavorite ? '❤️ Remove Favorite' : '🤍 Add to Favorites'}
        </button>
      </div>

      {/* Menu Preview */}
      <div style={styles.menuPreviewSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>📋 This Week's Fresh Menu</h2>
          <p style={styles.sectionSubtitle}>Farm-fresh ingredients, prepared daily</p>
        </div>
        <div style={styles.menuDays}>
          {vendorData.weeklyMenu.map((dayMenu, index) => (
            <div key={index} style={styles.menuDay}>
              <div style={styles.dayHeader}>
                <h4 style={styles.dayTitle}>{dayMenu.day}</h4>
                {dayMenu.special && <span style={styles.dayTag}>⭐ Chef's Special</span>}
                {dayMenu.spicy && <span style={styles.spicyTag}>🔥 Spicy</span>}
              </div>
              <p style={styles.dayMenu}>{dayMenu.menu}</p>
              <div style={styles.nutritionInfo}>
                <span>🔥 {dayMenu.calories} cal</span>
                <span>🌱 {dayMenu.dietary}</span>
                <span>🌶️ {dayMenu.spiceLevel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div style={styles.testimonialsSection}>
        <h3 style={styles.testimonialsTitle}>💬 Customer Love</h3>
        <div style={styles.testimonials}>
          {vendorData.testimonials.map((testimonial, index) => (
            <div key={index} style={styles.testimonial}>
              <div style={styles.testimonialText}>
                "{testimonial.text}"
              </div>
              <div style={styles.testimonialAuthor}>
                <strong>{testimonial.author}</strong> • {testimonial.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};



const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    position: 'relative',
    backgroundColor: '#FFFFFF',
    minHeight: '100vh'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#6B7280'
  },
  error: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '18px',
    color: '#E03A3E'
  },
  notification: {
    position: 'fixed',
    top: '20px',
    right: '20px',
    backgroundColor: '#6FC13B',
    color: 'white',
    padding: '15px 20px',
    borderRadius: '10px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 1000,
    fontWeight: '600'
  },
  header: {
    marginBottom: '30px',
    background: `linear-gradient(135deg, #6FC13B 0%, #6A2E8A 100%)`,
    borderRadius: '15px',
    padding: '20px',
    color: 'white'
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  backButton: {
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    color: 'white',
    padding: '10px 15px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    backdropFilter: 'blur(10px)'
  },
  headerActions: {
    display: 'flex',
    gap: '15px'
  },
  dashboardBtn: {
    padding: '12px 20px',
    backgroundColor: 'rgba(255,255,255,0.9)',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    fontSize: '14px',
    color: '#111217'
  },
  browseChefBtn: {
    padding: '12px 20px',
    background: `linear-gradient(45deg, #F28C2B, #F6C23E)`,
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(242,140,43,0.4)',
    fontSize: '14px'
  },
  vendorProfileSection: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    marginBottom: '25px',
    border: '1px solid #E5E7EB'
  },
  vendorInfo: {
    display: 'flex',
    gap: '25px',
    alignItems: 'flex-start'
  },
  vendorImageContainer: {
    position: 'relative'
  },
  vendorImage: {
    width: '120px',
    height: '120px',
    borderRadius: '20px',
    overflow: 'hidden',
    backgroundColor: '#FBF8F3',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#6B7280',
    fontSize: '40px',
    border: `3px solid #6FC13B`
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: '5px',
    right: '5px',
    backgroundColor: '#6FC13B',
    color: 'white',
    borderRadius: '50%',
    width: '25px',
    height: '25px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px'
  },
  vendorDetails: {
    flex: 1
  },
  vendorName: {
    margin: '0 0 10px 0',
    fontSize: '32px',
    color: '#111217',
    fontWeight: '700'
  },
  ratingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '10px',
    flexWrap: 'wrap'
  },
  stars: {
    color: '#F6C23E',
    fontSize: '18px'
  },
  ratingText: {
    color: '#6B7280',
    fontSize: '16px',
    fontWeight: '600'
  },
  deliveryTime: {
    backgroundColor: '#FBF8F3',
    padding: '5px 10px',
    borderRadius: '15px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#111217'
  },
  specialization: {
    fontSize: '18px',
    marginBottom: '15px',
    color: '#6B7280',
    fontWeight: '500'
  },
  features: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap'
  },
  featureBadge: {
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    color: '#2D5A27',
    padding: '8px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600',
    border: `1px solid #6FC13B`
  },
  specialOffer: {
    background: `linear-gradient(45deg, #F28C2B, #F6C23E)`,
    color: 'white',
    padding: '15px 20px',
    borderRadius: '12px',
    textAlign: 'center',
    marginBottom: '25px',
    fontWeight: '600',
    boxShadow: '0 4px 15px rgba(242,140,43,0.3)'
  },
  subscriptionPlansSection: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    marginBottom: '25px',
    border: '1px solid #E5E7EB'
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  sectionTitle: {
    margin: '0 0 10px 0',
    fontSize: '28px',
    color: '#111217',
    fontWeight: '700'
  },
  sectionSubtitle: {
    color: '#6B7280',
    fontSize: '16px',
    margin: '0'
  },
  plansContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '25px'
  },
  planCard: {
    border: '2px solid #E5E7EB',
    borderRadius: '15px',
    padding: '25px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    position: 'relative',
    backgroundColor: 'white'
  },
  featuredPlan: {
    borderColor: '#F28C2B',
    transform: 'scale(1.05)',
    boxShadow: '0 15px 35px rgba(242,140,43,0.15)'
  },
  selectedPlan: {
    borderColor: '#6FC13B',
    backgroundColor: 'rgba(111, 193, 59, 0.05)'
  },
  popularBadge: {
    position: 'absolute',
    top: '-12px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#F28C2B',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  planHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  planTitle: {
    margin: '0',
    fontSize: '22px',
    color: '#111217',
    fontWeight: '700'
  },
  savingsBadge: {
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    color: '#2D5A27',
    padding: '5px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '700',
    border: `1px solid #6FC13B`
  },
  priceContainer: {
    marginBottom: '10px'
  },
  price: {
    fontSize: '32px',
    fontWeight: '800',
    color: '#111217',
    marginBottom: '5px'
  },
  originalPrice: {
    fontSize: '16px',
    color: '#A0AEC0',
    textDecoration: 'line-through'
  },
  meals: {
    color: '#6B7280',
    marginBottom: '15px',
    fontWeight: '600'
  },
  planFeatures: {
    listStyle: 'none',
    padding: '0',
    margin: '0 0 20px 0',
    textAlign: 'left'
  },
  selectPlanBtn: {
    backgroundColor: '#FBF8F3',
    border: `2px solid #6FC13B`,
    borderRadius: '12px',
    padding: '15px 20px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    width: '100%',
    fontSize: '16px',
    color: '#111217'
  },
  featuredBtn: {
    background: `linear-gradient(45deg, #F28C2B, #F6C23E)`,
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 15px rgba(242,140,43,0.3)'
  },
  selectedBtn: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none'
  },
  quickActions: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    marginBottom: '25px',
    flexWrap: 'wrap'
  },
  quickActionBtn: {
    padding: '12px 20px',
    backgroundColor: 'white',
    border: `2px solid #6FC13B`,
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '14px',
    color: '#111217'
  },
  favoriteBtn: {
    backgroundColor: 'rgba(224, 58, 62, 0.1)',
    borderColor: '#E03A3E',
    color: '#E03A3E'
  },
  spicyTag: {
    backgroundColor: 'rgba(224, 58, 62, 0.1)',
    color: '#742A2A',
    padding: '3px 8px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600'
  },
  menuPreviewSection: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    marginBottom: '25px',
    border: '1px solid #E5E7EB'
  },
  menuDays: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '25px'
  },
  menuDay: {
    padding: '20px',
    backgroundColor: '#FBF8F3',
    borderRadius: '12px',
    border: '1px solid #E5E7EB'
  },
  dayHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  dayTitle: {
    margin: '0',
    color: '#111217',
    fontWeight: '700'
  },
  dayTag: {
    backgroundColor: 'rgba(246, 194, 62, 0.2)',
    color: '#8B5A2B',
    padding: '3px 8px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '600'
  },
  dayMenu: {
    margin: '0 0 15px 0',
    color: '#6B7280',
    lineHeight: '1.5'
  },
  nutritionInfo: {
    display: 'flex',
    gap: '15px',
    fontSize: '12px',
    color: '#6B7280',
    fontWeight: '600'
  },
  viewFullMenuBtn: {
    backgroundColor: '#6A2E8A',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '15px 25px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'block',
    margin: '0 auto',
    fontSize: '16px',
    boxShadow: '0 4px 15px rgba(106, 46, 138, 0.3)'
  },
  testimonialsSection: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    border: '1px solid #E5E7EB'
  },
  testimonialsTitle: {
    textAlign: 'center',
    margin: '0 0 20px 0',
    fontSize: '24px',
    color: '#111217',
    fontWeight: '700'
  },
  testimonials: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px'
  },
  testimonial: {
    padding: '20px',
    backgroundColor: '#FBF8F3',
    borderRadius: '12px',
    borderLeft: `4px solid #6FC13B`
  },
  testimonialText: {
    margin: '0 0 10px 0',
    color: '#6B7280',
    fontStyle: 'italic'
  },
  testimonialAuthor: {
    color: '#6B7280',
    fontSize: '14px'
  }
};

export default VendorDetails;