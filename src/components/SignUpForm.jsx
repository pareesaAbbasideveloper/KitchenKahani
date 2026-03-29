import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SignUpForm({ currentStep, onStepComplete, onBack }) {
  const [formData, setFormData] = useState({
    // Step 1
    name: "",
    phone: "",
    email: "",
    address: "",
    latitude: "",
    longitude: "",
    
    // Step 2
    dietaryRestrictions: [],
    allergies: [],
    healthGoals: [],
    spiceLevel: ""
  });

  const styles = {
    form: {
      width: '100%',
    },
    formStep: {
      width: '100%',
    },
    inputGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1.5rem',
      marginBottom: '2rem',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
    },
    fullWidth: {
      gridColumn: '1 / -1',
    },
    inputLabel: {
      display: 'block',
      marginBottom: '0.5rem',
      fontWeight: '500',
      color: '#2D3748',
      fontSize: '0.95rem',
    },
    formInput: {
      width: '100%',
      padding: '0.75rem 1rem',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'all 0.2s ease',
      backgroundColor: '#FFFFFF',
    },
    textarea: {
      resize: 'vertical',
      minHeight: '80px',
      fontFamily: 'inherit',
    },
    locationSuccess: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.75rem 1rem',
      backgroundColor: '#C6F6D5',
      color: '#276749',
      borderRadius: '8px',
      fontSize: '0.9rem',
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
    formActions: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '3rem',
    },
    btnBack: {
      padding: '0.75rem 1.5rem',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      backgroundColor: 'white',
      color: '#4A5568',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '500',
      transition: 'all 0.2s ease',
    },
    btnContinue: {
      padding: '0.75rem 2rem',
      border: 'none',
      borderRadius: '8px',
      backgroundColor: '#6FC13B',
      color: 'white',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'all 0.2s ease',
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
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          }));
        },
        () => console.log("Location access not available")
      );
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckboxChange = (type, value) => {
    setFormData(prev => {
      const currentArray = prev[type];
      if (currentArray.includes(value)) {
        return { ...prev, [type]: currentArray.filter(item => item !== value) };
      } else {
        return { ...prev, [type]: [...currentArray, value] };
      }
    });
  };

  const handleSpiceLevelChange = (value) => {
    setFormData(prev => ({ ...prev, spiceLevel: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (currentStep === 1) {
      if (!formData.name || !formData.phone || !formData.email || !formData.address) {
        alert("Please fill all required fields");
        return;
      }
      onStepComplete(formData);
    } else if (currentStep === 2) {
      if (formData.dietaryRestrictions.length === 0 || formData.allergies.length === 0 || 
          formData.healthGoals.length === 0 || !formData.spiceLevel) {
        alert("Please complete all dietary preference sections");
        return;
      }
      onStepComplete(formData);
    }
  };

  const isStepValid = () => {
    if (currentStep === 1) {
      return formData.name && formData.phone && formData.email && formData.address;
    } else {
      return formData.dietaryRestrictions.length > 0 && 
             formData.allergies.length > 0 && 
             formData.healthGoals.length > 0 && 
             formData.spiceLevel;
    }
  };

  const stepVariants = {
    enter: { opacity: 0, x: 50 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <motion.div
            key="step1"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            style={styles.formStep}
          >
            <div style={styles.inputGrid}>
              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>Full Name *</label>
                <input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.formInput}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.inputLabel}>Phone Number *</label>
                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  style={styles.formInput}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div style={{...styles.inputGroup, ...styles.fullWidth}}>
                <label style={styles.inputLabel}>Email Address *</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={styles.formInput}
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div style={{...styles.inputGroup, ...styles.fullWidth}}>
                <label style={styles.inputLabel}>Delivery Address *</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  style={{...styles.formInput, ...styles.textarea}}
                  placeholder="Enter your complete delivery address"
                  rows="3"
                  required
                />
              </div>
            </div>

            {formData.latitude && (
              <div style={styles.locationSuccess}>
                <span>📍</span>
                Location detected successfully
              </div>
            )}
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="step2"
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            style={styles.formStep}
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
                      checked={formData.dietaryRestrictions.includes(option)}
                      onChange={() => handleCheckboxChange('dietaryRestrictions', option)}
                      style={{display: 'none'}}
                    />
                    <div style={styles.optionContent}>
                      <div style={{
                        ...styles.optionCheck,
                        ...(formData.dietaryRestrictions.includes(option) ? {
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
                      checked={formData.allergies.includes(option)}
                      onChange={() => handleCheckboxChange('allergies', option)}
                      style={{display: 'none'}}
                    />
                    <div style={styles.optionContent}>
                      <div style={{
                        ...styles.optionCheck,
                        ...(formData.allergies.includes(option) ? {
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
                      checked={formData.healthGoals.includes(option)}
                      onChange={() => handleCheckboxChange('healthGoals', option)}
                      style={{display: 'none'}}
                    />
                    <div style={styles.optionContent}>
                      <div style={{
                        ...styles.optionCheck,
                        ...(formData.healthGoals.includes(option) ? {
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
                      ...(formData.spiceLevel === option.value ? styles.selectedSpice : {})
                    }}
                  >
                    <input
                      type="radio"
                      name="spiceLevel"
                      value={option.value}
                      checked={formData.spiceLevel === option.value}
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
          </motion.div>
        )}
      </AnimatePresence>

      <div style={styles.formActions}>
        <button type="button" style={styles.btnBack} onClick={onBack}>
          ← Back
        </button>
        
        <button 
          type="submit" 
          style={{
            ...styles.btnContinue,
            ...(!isStepValid() ? styles.disabledButton : {})
          }}
          disabled={!isStepValid()}
        >
          {currentStep === 1 ? 'Continue to Preferences →' : 'Complete Sign Up'}
        </button>
      </div>
    </form>
  );
}