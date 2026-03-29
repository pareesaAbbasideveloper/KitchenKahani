// VendorProfileSettings Component
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import MapPicker from '../components/MapPicker';

const VendorProfileSettings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    kitchenName: '',
    kitchenAddress: '',
    latitude: '',
    longitude: '',
    cuisine: '',
    description: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [saveStatus, setSaveStatus] = useState('');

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

  // Load vendor data from location state or API
  useEffect(() => {
    if (location.state?.vendorData) {
      setFormData(location.state.vendorData);
    } else {
      // Load from API or localStorage
      const savedData = localStorage.getItem('vendorProfile');
      if (savedData) {
        try {
          setFormData(JSON.parse(savedData));
        } catch (error) {
          console.error('Error parsing saved data:', error);
        }
      }
    }
  }, [location.state]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.kitchenName.trim()) newErrors.kitchenName = 'Kitchen name is required';
    if (!formData.kitchenAddress.trim()) newErrors.kitchenAddress = 'Kitchen address is required';
    if (!formData.latitude.trim()) newErrors.latitude = 'Please set your kitchen location on the map';
    if (!formData.longitude.trim()) newErrors.longitude = 'Please set your kitchen location on the map';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save to localStorage or API
      localStorage.setItem('vendorProfile', JSON.stringify(formData));
      
      setSaveStatus('success');
      setTimeout(() => {
        navigate('/vendor-dashboard');
      }, 2000);
    } catch (error) {
      setSaveStatus('error');
      setErrors({ submit: 'Failed to save profile. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: colors.background,
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: `2px solid ${colors.border}`
    },
    backButton: {
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: colors.textDark,
      padding: '8px',
      borderRadius: '6px',
      transition: 'background-color 0.2s ease',
      ':hover': {
        backgroundColor: colors.border
      }
    },
    title: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: colors.textDark,
      margin: 0
    },
    formContainer: {
      backgroundColor: colors.background,
      borderRadius: '20px',
      padding: '30px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.border}`
    },
    formGroup: {
      marginBottom: '24px'
    },
    label: {
      display: 'block',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '8px',
      fontSize: '0.95rem'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '1rem',
      backgroundColor: '#f8fafc',
      transition: 'all 0.2s ease',
      color: colors.textDark,
      boxSizing: 'border-box',
      ':focus': {
        outline: 'none',
        borderColor: colors.primary,
        backgroundColor: colors.background
      }
    },
    textarea: {
      width: '100%',
      padding: '12px 16px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '1rem',
      backgroundColor: '#f8fafc',
      transition: 'all 0.2s ease',
      color: colors.textDark,
      minHeight: '100px',
      resize: 'vertical',
      fontFamily: 'inherit',
      ':focus': {
        outline: 'none',
        borderColor: colors.primary,
        backgroundColor: colors.background
      }
    },
    inputError: {
      borderColor: colors.pepper,
      backgroundColor: '#FEF2F2'
    },
    errorText: {
      color: colors.pepper,
      fontSize: '0.875rem',
      marginTop: '6px',
      fontWeight: '500'
    },
    locationSection: {
      backgroundColor: '#f8fafc',
      padding: '20px',
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      marginBottom: '24px'
    },
    instructions: {
      backgroundColor: '#f0f9ff',
      border: `1px solid ${colors.primary}30`,
      padding: '12px 16px',
      borderRadius: '8px',
      marginBottom: '16px',
      fontSize: '0.9rem',
      color: colors.textDark
    },
    coordinatesContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginTop: '16px'
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginTop: '30px',
      gap: '16px'
    },
    button: {
      padding: '12px 32px',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.2s ease',
      minWidth: '140px',
      ':disabled': {
        opacity: 0.7,
        cursor: 'not-allowed'
      }
    },
    primaryButton: {
      backgroundColor: colors.primary,
      color: colors.background,
      ':hover:not(:disabled)': {
        backgroundColor: '#5DA832',
        transform: 'translateY(-1px)'
      }
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      border: `2px solid ${colors.border}`,
      color: colors.textMuted,
      ':hover:not(:disabled)': {
        backgroundColor: colors.border,
        transform: 'translateY(-1px)'
      }
    },
    successMessage: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      padding: '12px 16px',
      borderRadius: '12px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '500'
    },
    errorMessage: {
      backgroundColor: `${colors.pepper}15`,
      color: colors.pepper,
      padding: '12px 16px',
      borderRadius: '12px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '500'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button 
          style={styles.backButton}
          onClick={() => navigate('/vendor-dashboard')}
          onMouseOver={(e) => e.target.style.backgroundColor = colors.border}
          onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          ←
        </button>
        <h1 style={styles.title}>Profile Settings</h1>
      </div>

      <div style={styles.formContainer}>
        <form onSubmit={handleSubmit}>
          {saveStatus === 'success' && (
            <div style={styles.successMessage}>
              ✅ Profile updated successfully! Redirecting to dashboard...
            </div>
          )}

          {errors.submit && (
            <div style={styles.errorMessage}>{errors.submit}</div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name *</label>
              <input
                type="text"
                style={{
                  ...styles.input,
                  ...(errors.fullName ? styles.inputError : {})
                }}
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder="Enter your full name"
              />
              {errors.fullName && <div style={styles.errorText}>{errors.fullName}</div>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address *</label>
              <input
                type="email"
                style={{
                  ...styles.input,
                  ...(errors.email ? styles.inputError : {})
                }}
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="Enter your email address"
              />
              {errors.email && <div style={styles.errorText}>{errors.email}</div>}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Phone Number *</label>
              <input
                type="tel"
                style={{
                  ...styles.input,
                  ...(errors.phone ? styles.inputError : {})
                }}
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="Enter your phone number"
              />
              {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Cuisine Type</label>
              <input
                type="text"
                style={styles.input}
                value={formData.cuisine}
                onChange={(e) => handleInputChange('cuisine', e.target.value)}
                placeholder="e.g., North Indian, Chinese"
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Kitchen Name *</label>
            <input
              type="text"
              style={{
                ...styles.input,
                ...(errors.kitchenName ? styles.inputError : {})
              }}
              value={formData.kitchenName}
              onChange={(e) => handleInputChange('kitchenName', e.target.value)}
              placeholder="Enter your kitchen name"
            />
            {errors.kitchenName && <div style={styles.errorText}>{errors.kitchenName}</div>}
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Kitchen Description</label>
            <textarea
              style={styles.textarea}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your kitchen, specialties, and cooking style..."
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Kitchen Address *</label>
            <textarea
              style={{
                ...styles.textarea,
                ...(errors.kitchenAddress ? styles.inputError : {})
              }}
              value={formData.kitchenAddress}
              onChange={(e) => handleInputChange('kitchenAddress', e.target.value)}
              placeholder="Enter your complete kitchen address"
            />
            {errors.kitchenAddress && <div style={styles.errorText}>{errors.kitchenAddress}</div>}
          </div>

          {/* Interactive Map Section */}
          <div style={styles.locationSection}>
            <h3 style={{color: colors.textDark, marginBottom: '16px', fontSize: '1.1rem'}}>
              📍 Update Your Kitchen Location
            </h3>
            
            <div style={styles.instructions}>
              <strong>How to update your location:</strong><br/>
              1. Click "Detect My Current Location" for automatic detection<br/>
              2. Enter coordinates manually for precise location<br/>
              3. Coordinates will be validated automatically
            </div>

            <MapPicker
              initialLat={formData.latitude || 19.0760}
              initialLng={formData.longitude || 72.8777}
              onLocationChange={(lat, lng) => {
                handleInputChange('latitude', lat.toFixed(6));
                handleInputChange('longitude', lng.toFixed(6));
              }}
              height="300px"
            />
          </div>

          <div style={styles.buttonContainer}>
            <button
              type="button"
              style={{...styles.button, ...styles.secondaryButton}}
              onClick={() => navigate('/vendor-dashboard')}
              disabled={isLoading}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              style={{
                ...styles.button,
                ...styles.primaryButton,
                ...(isLoading ? { opacity: 0.7, cursor: 'not-allowed' } : {})
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VendorProfileSettings;