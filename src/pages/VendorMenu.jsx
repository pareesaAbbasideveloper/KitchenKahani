import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VendorMenu = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [selectedDay, setSelectedDay] = useState('all'); // 'all' or specific day
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    day: 'monday',
    mealType: 'breakfast',
    dietary: [],
    spiceLevel: 'medium',
    image: ''
  });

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

  const daysOfWeek = [
    { id: 'monday', name: 'Monday', short: 'Mon' },
    { id: 'tuesday', name: 'Tuesday', short: 'Tue' },
    { id: 'wednesday', name: 'Wednesday', short: 'Wed' },
    { id: 'thursday', name: 'Thursday', short: 'Thu' },
    { id: 'friday', name: 'Friday', short: 'Fri' },
    { id: 'saturday', name: 'Saturday', short: 'Sat' },
    { id: 'sunday', name: 'Sunday', short: 'Sun' }
  ];

  useEffect(() => {
    loadMenuItems();
  }, []);

  const loadMenuItems = async () => {
    setIsLoading(true);
    try {
      // Enhanced mock data with days
      const mockMenuItems = [
        {
          id: 1,
          name: "Masala Dosa",
          description: "Crispy rice crepe filled with spiced potatoes, served with sambhar and chutney",
          day: "monday",
          mealType: "breakfast",
          dietary: ["Vegetarian"],
          spiceLevel: "medium",
          image: "🥘",
          rating: 4.8
        },
        {
          id: 2,
          name: "Poha",
          description: "Flattened rice cooked with onions, peanuts, and mild spices",
          day: "monday",
          mealType: "breakfast",
          dietary: ["Vegetarian"],
          spiceLevel: "mild",
          image: "🍚",
          rating: 4.6
        },
        {
          id: 3,
          name: "Butter Chicken",
          description: "Tender chicken in rich tomato and butter gravy, served with naan",
          day: "monday",
          mealType: "lunch",
          dietary: ["Non-Vegetarian"],
          spiceLevel: "medium",
          image: "🍗",
          rating: 4.9
        },
        {
          id: 4,
          name: "Vegetable Biryani",
          description: "Fragrant basmati rice cooked with assorted vegetables and spices",
          day: "monday",
          mealType: "lunch",
          dietary: ["Vegetarian"],
          spiceLevel: "medium",
          image: "🍛",
          rating: 4.7
        },
        {
          id: 5,
          name: "Grilled Chicken",
          description: "Marinated chicken breast grilled to perfection with herbs",
          day: "monday",
          mealType: "dinner",
          dietary: ["Non-Vegetarian"],
          spiceLevel: "mild",
          image: "🍖",
          rating: 4.8
        },
        {
          id: 6,
          name: "Paneer Butter Masala",
          description: "Cottage cheese in rich tomato and cream gravy",
          day: "monday",
          mealType: "dinner",
          dietary: ["Vegetarian"],
          spiceLevel: "medium",
          image: "🧀",
          rating: 4.7
        },
        // Additional items for other days
        {
          id: 7,
          name: "Idli Sambhar",
          description: "Soft rice cakes served with lentil soup and coconut chutney",
          day: "tuesday",
          mealType: "breakfast",
          dietary: ["Vegetarian"],
          spiceLevel: "mild",
          image: "🍥",
          rating: 4.5
        },
        {
          id: 8,
          name: "Chicken Curry",
          description: "Spicy chicken curry with traditional Indian spices",
          day: "tuesday",
          mealType: "lunch",
          dietary: ["Non-Vegetarian"],
          spiceLevel: "spicy",
          image: "🍛",
          rating: 4.8
        }
      ];
      setMenuItems(mockMenuItems);
    } catch (error) {
      console.error('Failed to load menu items:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (editingItem) {
        setMenuItems(prev => 
          prev.map(item => 
            item.id === editingItem.id ? { ...formData, id: editingItem.id } : item
          )
        );
      } else {
        const newItem = {
          ...formData,
          id: Date.now(),
          rating: 4.5
        };
        setMenuItems(prev => [...prev, newItem]);
      }
      resetForm();
    } catch (error) {
      console.error('Failed to save menu item:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      day: 'monday',
      mealType: 'breakfast',
      dietary: [],
      spiceLevel: 'medium',
      image: ''
    });
    setEditingItem(null);
    setShowAddForm(false);
  };

  const handleEdit = (item) => {
    setFormData(item);
    setEditingItem(item);
    setShowAddForm(true);
  };

  const handleDelete = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      setMenuItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  // Filter menu items by selected day
  const filteredItems = selectedDay === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.day === selectedDay);

  // Group filtered items by meal type
  const menuByMealType = {
    breakfast: filteredItems.filter(item => item.mealType === 'breakfast'),
    lunch: filteredItems.filter(item => item.mealType === 'lunch'),
    dinner: filteredItems.filter(item => item.mealType === 'dinner')
  };

  const getMealTypeColor = (mealType) => {
    switch (mealType) {
      case 'breakfast': return colors.carrot;
      case 'lunch': return colors.primary;
      case 'dinner': return colors.eggplant;
      default: return colors.textMuted;
    }
  };

  const getDayColor = (dayId) => {
    const dayColors = {
      monday: '#3B82F6',
      tuesday: '#10B981',
      wednesday: '#F59E0B',
      thursday: '#8B5CF6',
      friday: '#EF4444',
      saturday: '#F97316',
      sunday: '#06B6D4'
    };
    return dayColors[dayId] || colors.textMuted;
  };

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: colors.background,
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: `2px solid ${colors.border}`
    },
    title: {
      fontSize: '2rem',
      fontWeight: '800',
      color: colors.textDark,
      margin: 0
    },
    button: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    primaryButton: {
      backgroundColor: colors.primary,
      color: colors.background
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      border: `2px solid ${colors.border}`,
      color: colors.textMuted
    },
    daysNavigation: {
      display: 'flex',
      gap: '8px',
      marginBottom: '30px',
      padding: '16px',
      backgroundColor: colors.background,
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      overflowX: 'auto'
    },
    dayButton: {
      padding: '10px 16px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease',
      whiteSpace: 'nowrap'
    },
    activeDayButton: {
      backgroundColor: colors.primary,
      color: colors.background
    },
    inactiveDayButton: {
      backgroundColor: colors.background,
      border: `2px solid ${colors.border}`,
      color: colors.textMuted
    },
    mealTypeSection: {
      marginBottom: '40px'
    },
    mealTypeHeader: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '20px',
      paddingBottom: '10px',
      borderBottom: `2px solid ${colors.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    menuGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
      gap: '20px'
    },
    menuCard: {
      border: `1px solid ${colors.border}`,
      borderRadius: '16px',
      padding: '24px',
      transition: 'all 0.3s ease',
      position: 'relative',
      backgroundColor: colors.background
    },
    menuHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px'
    },
    menuName: {
      fontWeight: '700',
      color: colors.textDark,
      fontSize: '1.2rem',
      margin: '0 0 8px 0'
    },
    menuDescription: {
      color: colors.textMuted,
      fontSize: '14px',
      marginBottom: '16px',
      lineHeight: '1.5'
    },
    menuDetails: {
      display: 'flex',
      gap: '12px',
      marginBottom: '20px',
      flexWrap: 'wrap'
    },
    detailTag: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600'
    },
    dayTag: {
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '11px',
      fontWeight: '700',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    mealTypeTag: {
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '12px',
      fontWeight: '600',
      textTransform: 'capitalize'
    },
    menuActions: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'flex-end'
    },
    actionButton: {
      padding: '8px 16px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '12px',
      transition: 'all 0.2s ease'
    },
    editButton: {
      backgroundColor: colors.carrot,
      color: colors.background
    },
    deleteButton: {
      backgroundColor: colors.pepper,
      color: colors.background
    },
    formContainer: {
      backgroundColor: colors.background,
      borderRadius: '16px',
      padding: '30px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.border}`,
      marginBottom: '30px'
    },
    formTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '24px'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '20px'
    },
    formGroup: {
      marginBottom: '20px'
    },
    fullWidth: {
      gridColumn: '1 / -1'
    },
    label: {
      display: 'block',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '8px',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '14px',
      backgroundColor: '#f8fafc',
      transition: 'all 0.2s ease'
    },
    textarea: {
      minHeight: '80px',
      resize: 'vertical'
    },
    tagContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px'
    },
    tag: {
      padding: '8px 16px',
      border: `2px solid ${colors.border}`,
      borderRadius: '20px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      fontWeight: '500',
      fontSize: '13px'
    },
    selectedTag: {
      borderColor: colors.primary,
      backgroundColor: `${colors.primary}15`,
      color: colors.primary
    },
    formActions: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'flex-end',
      marginTop: '24px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '40px 20px',
      color: colors.textMuted,
      fontStyle: 'italic'
    },
    stats: {
      display: 'flex',
      gap: '20px',
      marginBottom: '30px',
      flexWrap: 'wrap'
    },
    statCard: {
      backgroundColor: colors.background,
      borderRadius: '12px',
      padding: '20px',
      border: `1px solid ${colors.border}`,
      textAlign: 'center',
      minWidth: '120px'
    },
    statNumber: {
      fontSize: '24px',
      fontWeight: '800',
      color: colors.primary,
      marginBottom: '4px'
    },
    statLabel: {
      color: colors.textMuted,
      fontSize: '12px',
      fontWeight: '600'
    },
    dayIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontSize: '14px',
      color: colors.textMuted,
      marginBottom: '16px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Weekly Menu Management</h1>
        <button
          style={{...styles.button, ...styles.primaryButton}}
          onClick={() => setShowAddForm(true)}
        >
          + Add New Item
        </button>
      </div>

      {/* Menu Statistics */}
      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{menuItems.length}</div>
          <div style={styles.statLabel}>Total Items</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{menuByMealType.breakfast.length}</div>
          <div style={styles.statLabel}>Breakfast</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{menuByMealType.lunch.length}</div>
          <div style={styles.statLabel}>Lunch</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{menuByMealType.dinner.length}</div>
          <div style={styles.statLabel}>Dinner</div>
        </div>
      </div>

      {/* Days Navigation */}
      <div style={styles.daysNavigation}>
        <button
          style={{
            ...styles.dayButton,
            ...(selectedDay === 'all' ? styles.activeDayButton : styles.inactiveDayButton)
          }}
          onClick={() => setSelectedDay('all')}
        >
          All Days
        </button>
        {daysOfWeek.map(day => (
          <button
            key={day.id}
            style={{
              ...styles.dayButton,
              ...(selectedDay === day.id ? styles.activeDayButton : styles.inactiveDayButton)
            }}
            onClick={() => setSelectedDay(day.id)}
          >
            {day.short}
          </button>
        ))}
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>
            {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Item Name *</label>
                <input
                  type="text"
                  style={styles.input}
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Masala Dosa"
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Day *</label>
                <select
                  style={styles.input}
                  value={formData.day}
                  onChange={(e) => handleInputChange('day', e.target.value)}
                  required
                >
                  {daysOfWeek.map(day => (
                    <option key={day.id} value={day.id}>{day.name}</option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Meal Type *</label>
                <select
                  style={styles.input}
                  value={formData.mealType}
                  onChange={(e) => handleInputChange('mealType', e.target.value)}
                  required
                >
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                </select>
              </div>

              <div style={{...styles.formGroup, ...styles.fullWidth}}>
                <label style={styles.label}>Description *</label>
                <textarea
                  style={{...styles.input, ...styles.textarea}}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your dish, including serving details..."
                  required
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Spice Level</label>
                <select
                  style={styles.input}
                  value={formData.spiceLevel}
                  onChange={(e) => handleInputChange('spiceLevel', e.target.value)}
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="spicy">Spicy</option>
                  <option value="very-spicy">Very Spicy</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Dietary Information</label>
                <div style={styles.tagContainer}>
                  {['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Gluten-Free'].map(option => (
                    <div
                      key={option}
                      style={{
                        ...styles.tag,
                        ...(formData.dietary.includes(option) ? styles.selectedTag : {})
                      }}
                      onClick={() => handleArrayToggle('dietary', option)}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={styles.formActions}>
              <button
                type="button"
                style={{...styles.button, ...styles.secondaryButton}}
                onClick={resetForm}
              >
                Cancel
              </button>
              <button
                type="submit"
                style={{...styles.button, ...styles.primaryButton}}
                disabled={isLoading}
              >
                {isLoading ? 'Saving...' : (editingItem ? 'Update Item' : 'Add Item')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Day Indicator */}
      {selectedDay !== 'all' && (
        <div style={styles.dayIndicator}>
          <span>Showing menu for:</span>
          <span style={{
            ...styles.dayTag,
            backgroundColor: `${getDayColor(selectedDay)}20`,
            color: getDayColor(selectedDay)
          }}>
            {daysOfWeek.find(d => d.id === selectedDay)?.name}
          </span>
        </div>
      )}

      {/* Menu Items by Meal Type */}
      {['breakfast', 'lunch', 'dinner'].map(mealType => (
        <div key={mealType} style={styles.mealTypeSection}>
          <h3 style={{
            ...styles.mealTypeHeader,
            borderBottomColor: getMealTypeColor(mealType)
          }}>
            <span style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: `${getMealTypeColor(mealType)}20`,
              color: getMealTypeColor(mealType)
            }}>
              {mealType === 'breakfast' ? '☀️' : mealType === 'lunch' ? '🍽️' : '🌙'}
            </span>
            {mealType.charAt(0).toUpperCase() + mealType.slice(1)} 
            <span style={{color: colors.textMuted, fontSize: '14px', marginLeft: '10px'}}>
              ({menuByMealType[mealType].length} items)
            </span>
          </h3>
          
          {menuByMealType[mealType].length === 0 ? (
            <div style={styles.emptyState}>
              <p>
                {selectedDay === 'all' 
                  ? `No ${mealType} items yet. Add your first ${mealType} dish!`
                  : `No ${mealType} items for ${daysOfWeek.find(d => d.id === selectedDay)?.name}. Add ${mealType} items for this day!`
                }
              </p>
            </div>
          ) : (
            <div style={styles.menuGrid}>
              {menuByMealType[mealType].map(item => (
                <div key={item.id} style={styles.menuCard}>
                  <div style={styles.menuHeader}>
                    <div style={{flex: 1}}>
                      <h4 style={styles.menuName}>{item.name}</h4>
                      <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                        <span style={{
                          ...styles.mealTypeTag,
                          backgroundColor: `${getMealTypeColor(item.mealType)}20`,
                          color: getMealTypeColor(item.mealType)
                        }}>
                          {item.mealType}
                        </span>
                        <span style={{
                          ...styles.dayTag,
                          backgroundColor: `${getDayColor(item.day)}20`,
                          color: getDayColor(item.day)
                        }}>
                          {daysOfWeek.find(d => d.id === item.day)?.short}
                        </span>
                      </div>
                    </div>
                    <div style={{fontSize: '32px'}}>{item.image}</div>
                  </div>
                  
                  <p style={styles.menuDescription}>{item.description}</p>
                  
                  <div style={styles.menuDetails}>
                    <span style={styles.detailTag}>{item.spiceLevel}</span>
                    {item.dietary.map(diet => (
                      <span key={diet} style={styles.detailTag}>{diet}</span>
                    ))}
                  </div>

                  <div style={styles.menuActions}>
                    <button
                      style={{...styles.actionButton, ...styles.editButton}}
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      style={{...styles.actionButton, ...styles.deleteButton}}
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default VendorMenu;