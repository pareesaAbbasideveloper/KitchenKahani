// pages/Preferences.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Preferences = ({ userData, onUpdatePreferences }) => {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    dietaryRestrictions: [],
    spiceLevel: '',
    healthGoals: [],
    allergies: [],
    preferredCuisines: []
  });
  const [isLoading, setIsLoading] = useState(false);

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#FBF8F3',
      minHeight: '100vh'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      marginBottom: '30px'
    },
    backButton: {
      background: 'none',
      border: 'none',
      fontSize: '18px',
      cursor: 'pointer',
      color: '#6B7280',
      padding: '10px 15px',
      borderRadius: '8px',
      backgroundColor: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    title: {
      margin: '0',
      fontSize: '32px',
      color: '#111217',
      fontWeight: '700'
    },
    content: {
      backgroundColor: 'white',
      borderRadius: '15px',
      padding: '30px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginBottom: '20px'
    },
    preferenceSection: {
      marginBottom: '3rem',
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#1A202C',
      marginBottom: '0.5rem',
    },
    sectionDescription: {
      color: '#718096',
      marginBottom: '1.5rem',
      fontSize: '0.95rem',
    },
    optionsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
    },
    healthGoals: {
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    },
    optionCard: {
      display: 'block',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      padding: '1rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: '#FFFFFF',
    },
    healthGoal: {
      padding: '1.25rem 1rem',
    },
    optionContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
    },
    optionCheck: {
      width: '18px',
      height: '18px',
      border: '2px solid #CBD5E0',
      borderRadius: '4px',
      transition: 'all 0.2s ease',
    },
    spiceOptions: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem',
    },
    spiceOption: {
      border: '2px solid #E2E8F0',
      borderRadius: '12px',
      padding: '1.5rem 1rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      backgroundColor: '#FFFFFF',
    },
    selectedSpice: {
      borderColor: '#6FC13B',
      backgroundColor: '#F0FFF4',
    },
    spiceContent: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    spiceEmoji: {
      fontSize: '2rem',
    },
    spiceInfo: {
      flex: 1,
    },
    spiceLabel: {
      fontWeight: '600',
      color: '#1A202C',
      marginBottom: '0.25rem',
    },
    spiceDesc: {
      color: '#718096',
      fontSize: '0.9rem',
    },
    saveBtn: {
      backgroundColor: '#6FC13B',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      padding: '15px 30px',
      fontWeight: '700',
      cursor: 'pointer',
      fontSize: '16px',
      width: '100%',
      marginTop: '20px'
    },
    disabledButton: {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  };

  const dietaryOptions = [
    "Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", 
    "Keto", "Paleo", "Low-Carb", "No Restrictions"
  ];

  const allergyOptions = [
    "Nuts", "Dairy", "Eggs", "Shellfish", 
    "Wheat", "Soy", "Fish", "None"
  ];

  const healthGoalOptions = [
    "Weight Loss", "Muscle Gain", "Maintain Weight", 
    "Improve Digestion", "Boost Energy", "Heart Health", 
    "Diabetes Management", "General Wellness"
  ];

  const spiceLevelOptions = [
    { value: "mild", label: "🌱 Mild", description: "Little to no spice" },
    { value: "medium", label: "🌶️ Medium", description: "Moderate spice" },
    { value: "spicy", label: "🌶️🌶️ Spicy", description: "I enjoy heat" },
    { value: "very-spicy", label: "🌶️🌶️🌶️ Very Spicy", description: "I love intense heat" }
  ];

  useEffect(() => {
    if (userData) {
      setPreferences({
        dietaryRestrictions: userData.dietaryRestrictions || [],
        spiceLevel: userData.spiceLevel || '',
        healthGoals: userData.healthGoals || [],
        allergies: userData.allergies || [],
        preferredCuisines: userData.preferredCuisines || []
      });
    }
  }, [userData]);

  const handleCheckboxChange = (type, value) => {
    setPreferences(prev => {
      const currentArray = prev[type];
      if (currentArray.includes(value)) {
        return { ...prev, [type]: currentArray.filter(item => item !== value) };
      } else {
        return { ...prev, [type]: [...currentArray, value] };
      }
    });
  };

  const handleSpiceLevelChange = (value) => {
    setPreferences(prev => ({ ...prev, spiceLevel: value }));
  };

  const handleSavePreferences = async () => {
    if (preferences.dietaryRestrictions.length === 0 || 
        preferences.allergies.length === 0 || 
        preferences.healthGoals.length === 0 || 
        !preferences.spiceLevel) {
      alert("Please complete all dietary preference sections");
      return;
    }

    setIsLoading(true);
    try {
      if (onUpdatePreferences) {
        await onUpdatePreferences(preferences);
      }
      navigate(-1); // Go back to previous page
    } catch (error) {
      console.error('Failed to save preferences:', error);
      alert('Failed to save preferences. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () => {
    return preferences.dietaryRestrictions.length > 0 && 
           preferences.allergies.length > 0 && 
           preferences.healthGoals.length > 0 && 
           preferences.spiceLevel;
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <button style={styles.backButton} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1 style={styles.title}>⚙️ Edit Your Preferences</h1>
      </header>

      <motion.div
        style={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Dietary Restrictions */}
        <div style={styles.preferenceSection}>
          <h3 style={styles.sectionTitle}>Dietary Restrictions</h3>
          <p style={styles.sectionDescription}>Select all that apply to you</p>
          <div style={styles.optionsGrid}>
            {dietaryOptions.map(option => (
              <label key={option} style={styles.optionCard}>
                <input
                  type="checkbox"
                  checked={preferences.dietaryRestrictions.includes(option)}
                  onChange={() => handleCheckboxChange('dietaryRestrictions', option)}
                  style={{display: 'none'}}
                />
                <div style={styles.optionContent}>
                  <div style={{
                    ...styles.optionCheck,
                    ...(preferences.dietaryRestrictions.includes(option) ? {
                      backgroundColor: '#6FC13B',
                      borderColor: '#6FC13B',
                    } : {})
                  }}></div>
                  <span>{option}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Allergies */}
        <div style={styles.preferenceSection}>
          <h3 style={styles.sectionTitle}>Allergies</h3>
          <p style={styles.sectionDescription}>Select all that you're allergic to</p>
          <div style={styles.optionsGrid}>
            {allergyOptions.map(option => (
              <label key={option} style={styles.optionCard}>
                <input
                  type="checkbox"
                  checked={preferences.allergies.includes(option)}
                  onChange={() => handleCheckboxChange('allergies', option)}
                  style={{display: 'none'}}
                />
                <div style={styles.optionContent}>
                  <div style={{
                    ...styles.optionCheck,
                    ...(preferences.allergies.includes(option) ? {
                      backgroundColor: '#6FC13B',
                      borderColor: '#6FC13B',
                    } : {})
                  }}></div>
                  <span>{option}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Health Goals */}
        <div style={styles.preferenceSection}>
          <h3 style={styles.sectionTitle}>Health Goals</h3>
          <p style={styles.sectionDescription}>What are your primary health objectives?</p>
          <div style={{...styles.optionsGrid, ...styles.healthGoals}}>
            {healthGoalOptions.map(option => (
              <label key={option} style={{...styles.optionCard, ...styles.healthGoal}}>
                <input
                  type="checkbox"
                  checked={preferences.healthGoals.includes(option)}
                  onChange={() => handleCheckboxChange('healthGoals', option)}
                  style={{display: 'none'}}
                />
                <div style={styles.optionContent}>
                  <div style={{
                    ...styles.optionCheck,
                    ...(preferences.healthGoals.includes(option) ? {
                      backgroundColor: '#6FC13B',
                      borderColor: '#6FC13B',
                    } : {})
                  }}></div>
                  <span>{option}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Spice Level */}
        <div style={styles.preferenceSection}>
          <h3 style={styles.sectionTitle}>Preferred Spice Level</h3>
          <p style={styles.sectionDescription}>How spicy do you like your food?</p>
          <div style={styles.spiceOptions}>
            {spiceLevelOptions.map(option => (
              <label 
                key={option.value} 
                style={{
                  ...styles.spiceOption,
                  ...(preferences.spiceLevel === option.value ? styles.selectedSpice : {})
                }}
              >
                <input
                  type="radio"
                  name="spiceLevel"
                  value={option.value}
                  checked={preferences.spiceLevel === option.value}
                  onChange={() => handleSpiceLevelChange(option.value)}
                  style={{display: 'none'}}
                />
                <div style={styles.spiceContent}>
                  <div style={styles.spiceEmoji}>{option.label.split(' ')[0]}</div>
                  <div style={styles.spiceInfo}>
                    <div style={styles.spiceLabel}>{option.label.split(' ').slice(1).join(' ')}</div>
                    <div style={styles.spiceDesc}>{option.description}</div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button 
          style={{
            ...styles.saveBtn,
            ...(!isFormValid() ? styles.disabledButton : {})
          }}
          onClick={handleSavePreferences}
          disabled={!isFormValid() || isLoading}
        >
          {isLoading ? '💾 Saving...' : '💾 Save Preferences'}
        </button>
      </motion.div>
    </div>
  );
};

export default Preferences;