// pages/FullMenu.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const FullMenu = ({ onAddToCart, onAddToFavorites }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [chef, setChef] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDay, setActiveDay] = useState('Monday');

  useEffect(() => {
    loadChefData();
  }, [id]);

  const loadChefData = async () => {
    setIsLoading(true);
    try {
      // Mock data based on chef ID
      const mockChefs = {
        1: {
          id: 1,
          name: "Chef Anya's Kitchen",
          rating: 4.8,
          specialization: "North Indian vegetarian cuisine",
          weeklyMenu: {
            Monday: {
              breakfast: [
                {
                  id: 101,
                  name: "Masala Dosa",
                  price: 120,
                  description: "Crispy rice crepe filled with spiced potatoes",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 280,
                  prepTime: "15 min",
                  ingredients: ["Rice Flour", "Potatoes", "Spices", "Coconut Chutney"]
                }
              ],
              lunch: [
                {
                  id: 102,
                  name: "North Indian Thali",
                  price: 280,
                  description: "Complete meal with dal, 2 sabzi, 3 roti, rice, salad, papad, and dessert",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 550,
                  prepTime: "25 min",
                  ingredients: ["Paneer", "Spinach", "Whole Wheat Flour", "Basmati Rice"]
                }
              ],
              dinner: [
                {
                  id: 103,
                  name: "Palak Paneer Combo",
                  price: 320,
                  description: "Fresh spinach with cottage cheese, served with 2 roti and jeera rice",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 450,
                  prepTime: "20 min",
                  ingredients: ["Paneer", "Spinach", "Tomato", "Spices"]
                }
              ]
            },
            Tuesday: {
              breakfast: [
                {
                  id: 104,
                  name: "Poha",
                  price: 80,
                  description: "Flattened rice with peanuts and spices",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 220,
                  prepTime: "10 min",
                  ingredients: ["Poha", "Peanuts", "Onion", "Turmeric"]
                }
              ],
              lunch: [
                {
                  id: 105,
                  name: "Chole Bhature",
                  price: 180,
                  description: "Spicy chickpeas with fluffy fried bread",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 520,
                  prepTime: "30 min",
                  ingredients: ["Chickpeas", "Flour", "Spices", "Yogurt"]
                }
              ],
              dinner: [
                {
                  id: 106,
                  name: "Mixed Vegetable Curry",
                  price: 240,
                  description: "Assorted vegetables in rich gravy with naan",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 380,
                  prepTime: "25 min",
                  ingredients: ["Mixed Vegetables", "Tomato Gravy", "Naan", "Spices"]
                }
              ]
            },
            Wednesday: {
              breakfast: [
                {
                  id: 107,
                  name: "Upma",
                  price: 70,
                  description: "Semolina cooked with vegetables and spices",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 200,
                  prepTime: "12 min",
                  ingredients: ["Semolina", "Vegetables", "Mustard Seeds", "Curry Leaves"]
                }
              ],
              lunch: [
                {
                  id: 108,
                  name: "Rajma Chawal",
                  price: 160,
                  description: "Kidney beans curry with steamed rice",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 420,
                  prepTime: "35 min",
                  ingredients: ["Kidney Beans", "Rice", "Onion", "Tomato"]
                }
              ],
              dinner: [
                {
                  id: 109,
                  name: "Malai Kofta",
                  price: 300,
                  description: "Vegetable balls in rich cream sauce",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 480,
                  prepTime: "30 min",
                  ingredients: ["Paneer", "Cream", "Cashews", "Spices"]
                }
              ]
            },
            Thursday: {
              breakfast: [
                {
                  id: 110,
                  name: "Aloo Paratha",
                  price: 100,
                  description: "Whole wheat bread stuffed with spiced potatoes",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 320,
                  prepTime: "15 min",
                  ingredients: ["Whole Wheat", "Potatoes", "Spices", "Butter"]
                }
              ],
              lunch: [
                {
                  id: 111,
                  name: "Dal Tadka with Rice",
                  price: 140,
                  description: "Tempered lentils with steamed rice",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 350,
                  prepTime: "20 min",
                  ingredients: ["Lentils", "Rice", "Tadka", "Spices"]
                }
              ],
              dinner: [
                {
                  id: 112,
                  name: "Vegetable Biryani",
                  price: 260,
                  description: "Fragrant rice with mixed vegetables and spices",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 440,
                  prepTime: "40 min",
                  ingredients: ["Basmati Rice", "Mixed Vegetables", "Biryani Masala", "Saffron"]
                }
              ]
            },
            Friday: {
              breakfast: [
                {
                  id: 113,
                  name: "Idli Sambhar",
                  price: 90,
                  description: "Steamed rice cakes with lentil soup",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 180,
                  prepTime: "10 min",
                  ingredients: ["Rice", "Lentils", "Sambhar", "Coconut Chutney"]
                }
              ],
              lunch: [
                {
                  id: 114,
                  name: "Paneer Butter Masala",
                  price: 280,
                  description: "Cottage cheese in rich tomato gravy",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 420,
                  prepTime: "25 min",
                  ingredients: ["Paneer", "Tomato", "Butter", "Cream"]
                }
              ],
              dinner: [
                {
                  id: 115,
                  name: "Mix Veg Handi",
                  price: 220,
                  description: "Assorted vegetables cooked in clay pot",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 380,
                  prepTime: "30 min",
                  ingredients: ["Mixed Vegetables", "Gravy", "Spices", "Herbs"]
                }
              ]
            },
            Saturday: {
              breakfast: [
                {
                  id: 116,
                  name: "Medu Vada",
                  price: 110,
                  description: "Savory lentil doughnuts",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 250,
                  prepTime: "20 min",
                  ingredients: ["Lentils", "Spices", "Coconut Chutney", "Sambhar"]
                }
              ],
              lunch: [
                {
                  id: 117,
                  name: "Special Thali",
                  price: 320,
                  description: "Chef's special complete meal",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 580,
                  prepTime: "30 min",
                  ingredients: ["Various Curries", "Breads", "Rice", "Dessert"]
                }
              ],
              dinner: [
                {
                  id: 118,
                  name: "Kadai Paneer",
                  price: 290,
                  description: "Cottage cheese with bell peppers in kadai masala",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 460,
                  prepTime: "25 min",
                  ingredients: ["Paneer", "Bell Peppers", "Kadai Masala", "Cream"]
                }
              ]
            },
            Sunday: {
              breakfast: [
                {
                  id: 119,
                  name: "Special Breakfast Platter",
                  price: 180,
                  description: "Assorted breakfast items",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 350,
                  prepTime: "20 min",
                  ingredients: ["Various Items", "Breads", "Chutneys", "Beverage"]
                }
              ],
              lunch: [
                {
                  id: 120,
                  name: "Sunday Special Biryani",
                  price: 300,
                  description: "Special biryani with raita and salad",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 520,
                  prepTime: "45 min",
                  ingredients: ["Basmati Rice", "Vegetables", "Special Spices", "Raita"]
                }
              ],
              dinner: [
                {
                  id: 121,
                  name: "Navratan Korma",
                  price: 270,
                  description: "Nine-gem vegetable curry in rich sauce",
                  dietary: "Vegetarian",
                  spiceLevel: "Mild",
                  calories: 420,
                  prepTime: "35 min",
                  ingredients: ["Nine Vegetables", "Cream", "Nuts", "Spices"]
                }
              ]
            }
          }
        },
        2: {
          id: 2,
          name: "Spice Route",
          rating: 4.6,
          specialization: "Hyderabadi & South Indian cuisine",
          weeklyMenu: {
            // Similar structure for Spice Route
            Monday: {
              breakfast: [
                {
                  id: 201,
                  name: "Hyderabadi Breakfast",
                  price: 150,
                  description: "Special Hyderabadi morning meal",
                  dietary: "Vegetarian",
                  spiceLevel: "Medium",
                  calories: 300,
                  prepTime: "15 min",
                  ingredients: ["Various Items", "Spices", "Chutneys"]
                }
              ],
              lunch: [
                {
                  id: 202,
                  name: "Hyderabadi Biryani",
                  price: 350,
                  description: "Fragrant basmati rice cooked with vegetables and authentic spices",
                  dietary: "Vegetarian",
                  spiceLevel: "Hot",
                  calories: 520,
                  prepTime: "35 min",
                  ingredients: ["Basmati Rice", "Mixed Vegetables", "Biryani Masala", "Saffron"]
                }
              ],
              dinner: [
                {
                  id: 203,
                  name: "Mirchi Ka Salan",
                  price: 280,
                  description: "Chili curry with traditional spices",
                  dietary: "Vegetarian",
                  spiceLevel: "Hot",
                  calories: 380,
                  prepTime: "30 min",
                  ingredients: ["Chilies", "Peanuts", "Sesame", "Spices"]
                }
              ]
            }
            // ... other days for Spice Route
          }
        }
      };

      setChef(mockChefs[id] || mockChefs[1]);
    } catch (error) {
      console.error('Failed to load menu:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (item) => {
    if (onAddToCart) {
      onAddToCart(item, 'menu');
    }
    // Show success message or notification
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  if (isLoading) {
    return <div style={styles.loading}>Loading menu...</div>;
  }

  if (!chef) {
    return <div style={styles.error}>Menu not found</div>;
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerLeft}>
            <button 
              style={styles.backButton}
              onClick={handleBackClick}
            >
              ← Back
            </button>
            <div>
              <h1 style={styles.title}>📖 Weekly Menu</h1>
              <p style={styles.subtitle}>{chef.name} • ⭐ {chef.rating} • {chef.specialization}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Day Navigation */}
      <div style={styles.dayNavigation}>
        {days.map(day => (
          <button
            key={day}
            style={{
              ...styles.dayBtn,
              ...(activeDay === day ? styles.activeDay : {})
            }}
            onClick={() => setActiveDay(day)}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Menu Content */}
      <div style={styles.menuContent}>
        <div style={styles.dayHeader}>
          <h2 style={styles.dayTitle}>{activeDay}'s Menu</h2>
          <div style={styles.dayStats}>
            <span style={styles.stat}>🍽️ {Object.values(chef.weeklyMenu[activeDay] || {}).flat().length} items</span>
          </div>
        </div>

        {mealTypes.map(mealType => (
          <div key={mealType} style={styles.mealSection}>
            <h3 style={styles.mealTitle}>
              {mealType === 'breakfast' ? '🌅 Breakfast' : 
               mealType === 'lunch' ? '🍽️ Lunch' : '🌙 Dinner'}
            </h3>
            <div style={styles.mealItems}>
              {chef.weeklyMenu[activeDay]?.[mealType]?.map(item => (
                <div key={item.id} style={styles.menuItem}>
                  <div style={styles.menuItemHeader}>
                    <div style={styles.menuItemInfo}>
                      <h4 style={styles.itemName}>{item.name}</h4>
                      <p style={styles.itemDescription}>{item.description}</p>
                      <div style={styles.itemDetails}>
                        <span style={styles.detail}>⏱️ {item.prepTime}</span>
                        <span style={styles.detail}>🔥 {item.calories} cal</span>
                        <span style={styles.detail}>🌶️ {item.spiceLevel}</span>
                      </div>
                      <div style={styles.itemTags}>
                        <span style={styles.tag}>{item.dietary}</span>
                      </div>
                      <div style={styles.ingredients}>
                        <strong>Ingredients:</strong> {item.ingredients.join(', ')}
                      </div>
                    </div>
                    <div style={styles.menuItemActions}>
                      
                     
                    </div>
                  </div>
                </div>
              ))}
              {(!chef.weeklyMenu[activeDay]?.[mealType] || chef.weeklyMenu[activeDay]?.[mealType]?.length === 0) && (
                <div style={styles.emptyMeal}>
                  No {mealType} items available for {activeDay}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      
     
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: 'white',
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
    color: '#EF4444'
  },
  header: {
    marginBottom: '30px'
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px'
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '20px'
  },
  backButton: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: '#6B7280',
    padding: '10px 0'
  },
  title: {
    margin: '0 0 5px 0',
    fontSize: '32px',
    color: '#111217',
    fontWeight: '700'
  },
  subtitle: {
    margin: '0',
    color: '#6B7280',
    fontSize: '16px'
  },
  dayNavigation: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    overflowX: 'auto',
    padding: '10px 0'
  },
  dayBtn: {
    backgroundColor: '#FBF8F3',
    border: '2px solid #E2E8F0',
    borderRadius: '8px',
    padding: '12px 20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    color: '#6B7280',
    whiteSpace: 'nowrap',
    minWidth: '120px',
    textAlign: 'center'
  },
  activeDay: {
    backgroundColor: '#6A2E8A',
    color: 'white',
    borderColor: '#6A2E8A'
  },
  menuContent: {
    marginBottom: '40px'
  },
  dayHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    paddingBottom: '15px',
    borderBottom: '2px solid #E2E8F0'
  },
  dayTitle: {
    margin: '0',
    fontSize: '28px',
    color: '#111217',
    fontWeight: '700'
  },
  dayStats: {
    display: 'flex',
    gap: '15px'
  },
  stat: {
    backgroundColor: '#F0F9EB',
    padding: '8px 12px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#2D5A27'
  },
  mealSection: {
    marginBottom: '40px'
  },
  mealTitle: {
    fontSize: '22px',
    color: '#111217',
    fontWeight: '700',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '1px solid #E2E8F0'
  },
  mealItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  menuItem: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    border: '1px solid #E2E8F0'
  },
  menuItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px'
  },
  menuItemInfo: {
    flex: 1
  },
  itemName: {
    margin: '0 0 10px 0',
    fontSize: '20px',
    color: '#111217',
    fontWeight: '700'
  },
  itemDescription: {
    margin: '0 0 15px 0',
    color: '#6B7280',
    lineHeight: '1.5',
    fontSize: '15px'
  },
  itemDetails: {
    display: 'flex',
    gap: '15px',
    marginBottom: '10px',
    flexWrap: 'wrap'
  },
  detail: {
    backgroundColor: '#F0F9EB',
    color: '#2D5A27',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '600'
  },
  itemTags: {
    display: 'flex',
    gap: '8px',
    marginBottom: '15px',
    flexWrap: 'wrap'
  },
  tag: {
    backgroundColor: '#FBF8F3',
    color: '#6B7280',
    padding: '4px 8px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    border: '1px solid #E2E8F0'
  },
  ingredients: {
    color: '#6B7280',
    fontSize: '14px',
    lineHeight: '1.4'
  },
  menuItemActions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '10px',
    minWidth: '120px'
  },
  price: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#111217'
  },
  addToCartBtn: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 15px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    whiteSpace: 'nowrap'
  },
  emptyMeal: {
    textAlign: 'center',
    padding: '40px 20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    border: '2px dashed #E2E8F0',
    color: '#6B7280',
    fontSize: '16px'
  },
  weeklySummary: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-around',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    border: '1px solid #E2E8F0'
  },
  summaryItem: {
    textAlign: 'center'
  },
  summaryLabel: {
    display: 'block',
    color: '#6B7280',
    fontSize: '14px',
    marginBottom: '5px'
  },
  summaryValue: {
    display: 'block',
    fontSize: '18px',
    fontWeight: '700',
    color: '#111217'
  }
};

export default FullMenu;