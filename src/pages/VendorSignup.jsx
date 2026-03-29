import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const VendorSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // Personal Information
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    
    // Kitchen Information
    kitchenName: '',
    kitchenAddress: '',
    latitude: '',
    longitude: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [locationStatus, setLocationStatus] = useState('idle'); // idle, detecting, success, error
  const [locationError, setLocationError] = useState('');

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

  // Modern location detection like FoodPanda/Swiggy
  const detectUserLocation = () => {
    setLocationStatus('detecting');
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError("Your browser doesn't support location detection. Please update your browser or use a different one.");
      setLocationStatus('error');
      return;
    }

    // Show permission request with clear explanation
    const geolocationOptions = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 600000
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Validate location accuracy
        if (position.coords.accuracy > 100) {
          setLocationError("Location accuracy is low. Please ensure GPS is enabled or try in a better network area.");
          setLocationStatus('error');
          return;
        }

        setFormData(prev => ({
          ...prev,
          latitude: latitude.toFixed(6),
          longitude: longitude.toFixed(6)
        }));
        setLocationStatus('success');
      },
      (error) => {
        let errorMessage = '';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied. Please allow location permissions in your browser settings to automatically detect your kitchen location.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location unavailable. Please check your GPS and network connection.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location detection timed out. Please try again.';
            break;
          default:
            errorMessage = 'Unable to detect location. Please try again or enter coordinates manually.';
            break;
        }
        setLocationError(errorMessage);
        setLocationStatus('error');
      },
      geolocationOptions
    );
  };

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

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email address';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = 'Please enter a valid 10-digit phone number';
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        break;

      case 2:
        if (!formData.kitchenName.trim()) newErrors.kitchenName = 'Kitchen name is required';
        if (!formData.kitchenAddress.trim()) newErrors.kitchenAddress = 'Kitchen address is required';
        if (!formData.latitude.trim()) newErrors.latitude = 'Please set your kitchen location';
        if (!formData.longitude.trim()) newErrors.longitude = 'Please set your kitchen location';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setIsLoading(true);
    try {
      // API call would go here
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/vendor-dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Format phone number as user types
  const handlePhoneChange = (value) => {
    const numbers = value.replace(/\D/g, '');
    const formatted = numbers.slice(0, 10);
    handleInputChange('phone', formatted);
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
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: colors.textDark,
      marginBottom: '10px'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: colors.textMuted,
      marginBottom: '30px'
    },
    progressContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '40px',
      position: 'relative'
    },
    progressStep: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      zIndex: 2
    },
    stepNumber: {
      width: '40px',
      height: '40px',
      borderRadius: '50%',
      backgroundColor: colors.border,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '600',
      color: colors.textMuted,
      marginBottom: '8px'
    },
    activeStep: {
      backgroundColor: colors.primary,
      color: colors.background
    },
    completedStep: {
      backgroundColor: colors.primary,
      color: colors.background
    },
    stepLabel: {
      fontSize: '0.875rem',
      color: colors.textMuted,
      fontWeight: '500'
    },
    activeLabel: {
      color: colors.primary,
      fontWeight: '600'
    },
    progressLine: {
      position: 'absolute',
      top: '20px',
      left: '0',
      right: '0',
      height: '2px',
      backgroundColor: colors.border,
      zIndex: 1
    },
    progressFill: {
      position: 'absolute',
      top: '20px',
      left: '0',
      height: '2px',
      backgroundColor: colors.primary,
      zIndex: 1,
      transition: 'width 0.3s ease'
    },
    formContainer: {
      backgroundColor: colors.background,
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.border}`
    },
    formTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: colors.textDark,
      marginBottom: '30px'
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
      padding: '14px 16px',
      border: `2px solid ${colors.border}`,
      borderRadius: '12px',
      fontSize: '1rem',
      backgroundColor: '#f8fafc',
      transition: 'all 0.2s ease',
      color: colors.textDark,
      boxSizing: 'border-box'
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
    buttonContainer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '40px',
      gap: '16px'
    },
    button: {
      padding: '14px 32px',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.2s ease',
      minWidth: '140px'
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
    locationButton: {
      backgroundColor: colors.carrot,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      padding: '16px 24px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      transition: 'all 0.2s ease',
      marginBottom: '20px',
      width: '100%'
    },
    loadingButton: {
      opacity: 0.7,
      cursor: 'not-allowed'
    },
    loginPrompt: {
      textAlign: 'center',
      marginTop: '30px',
      color: colors.textMuted,
      fontSize: '1rem'
    },
    loginLink: {
      color: colors.primary,
      fontWeight: '600',
      textDecoration: 'none',
      cursor: 'pointer',
      marginLeft: '5px'
    },
    submitError: {
      backgroundColor: `${colors.pepper}15`,
      color: colors.pepper,
      padding: '12px 16px',
      borderRadius: '12px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '500'
    },
    locationSection: {
      backgroundColor: '#f8fafc',
      padding: '24px',
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      marginBottom: '24px'
    },
    coordinatesContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px',
      marginTop: '20px'
    },
    locationInfo: {
      backgroundColor: `${colors.primary}15`,
      color: colors.primary,
      padding: '16px',
      borderRadius: '8px',
      fontSize: '0.9rem',
      marginBottom: '16px',
      textAlign: 'center',
      fontWeight: '500'
    },
    locationError: {
      backgroundColor: `${colors.pepper}15`,
      color: colors.pepper,
      padding: '16px',
      borderRadius: '8px',
      fontSize: '0.9rem',
      marginBottom: '16px',
      textAlign: 'center'
    },
    detectingLocation: {
      backgroundColor: `${colors.banana}15`,
      color: colors.brown,
      padding: '16px',
      borderRadius: '8px',
      fontSize: '0.9rem',
      marginBottom: '16px',
      textAlign: 'center'
    },
    instructions: {
      backgroundColor: '#f0f9ff',
      border: `1px solid ${colors.primary}30`,
      padding: '16px',
      borderRadius: '8px',
      marginBottom: '20px',
      fontSize: '0.9rem',
      color: colors.textDark
    }
  };

  const stepProgress = {
    width: `${((currentStep - 1) / 2) * 100}%`
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Join Our Chef Community</h1>
        <p style={styles.subtitle}>Share your culinary story and start your journey with Kitchen Kahani</p>
      </div>

      {/* Progress Steps */}
      <div style={styles.progressContainer}>
        <div style={styles.progressLine}></div>
        <div style={{...styles.progressFill, width: stepProgress.width}}></div>
        {[1, 2, 3].map(step => (
          <div key={step} style={styles.progressStep}>
            <div style={{
              ...styles.stepNumber,
              ...(currentStep > step ? styles.completedStep : {}),
              ...(currentStep === step ? styles.activeStep : {})
            }}>
              {currentStep > step ? '✓' : step}
            </div>
            <div style={{
              ...styles.stepLabel,
              ...(currentStep === step ? styles.activeLabel : {})
            }}>
              {step === 1 && 'Personal'}
              {step === 2 && 'Location'}
              {step === 3 && 'Review'}
            </div>
          </div>
        ))}
      </div>

      <div style={styles.formContainer}>
        <form onSubmit={handleSubmit}>
          {errors.submit && (
            <div style={styles.submitError}>{errors.submit}</div>
          )}

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div>
              <h2 style={styles.formTitle}>Personal Information</h2>
              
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

              <div style={styles.formGroup}>
                <label style={styles.label}>Phone Number *</label>
                <input
                  type="tel"
                  style={{
                    ...styles.input,
                    ...(errors.phone ? styles.inputError : {})
                  }}
                  value={formData.phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="Enter your 10-digit phone number"
                  maxLength="10"
                />
                {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Password *</label>
                <input
                  type="password"
                  style={{
                    ...styles.input,
                    ...(errors.password ? styles.inputError : {})
                  }}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Create a password (min. 6 characters)"
                />
                {errors.password && <div style={styles.errorText}>{errors.password}</div>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Confirm Password *</label>
                <input
                  type="password"
                  style={{
                    ...styles.input,
                    ...(errors.confirmPassword ? styles.inputError : {})
                  }}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && <div style={styles.errorText}>{errors.confirmPassword}</div>}
              </div>
            </div>
          )}

          {/* Step 2: Location Information */}
          {currentStep === 2 && (
            <div>
              <h2 style={styles.formTitle}>Kitchen Location</h2>
              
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
                  placeholder="e.g., Anya's Kitchen, Spice Route"
                />
                {errors.kitchenName && <div style={styles.errorText}>{errors.kitchenName}</div>}
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Kitchen Address *</label>
                <textarea
                  style={{
                    ...styles.input,
                    ...(errors.kitchenAddress ? styles.inputError : {}),
                    minHeight: '80px',
                    resize: 'vertical'
                  }}
                  value={formData.kitchenAddress}
                  onChange={(e) => handleInputChange('kitchenAddress', e.target.value)}
                  placeholder="Enter your complete kitchen address for delivery purposes"
                />
                {errors.kitchenAddress && <div style={styles.errorText}>{errors.kitchenAddress}</div>}
              </div>

              {/* Modern Location Detection Section */}
              <div style={styles.locationSection}>
                <h3 style={{color: colors.textDark, marginBottom: '16px', fontSize: '1.1rem'}}>
                  Pin Your Kitchen Location
                </h3>
                
                <div style={styles.instructions}>
                  <strong>📍 How to set your location:</strong><br/>
                  1. Click the button below to automatically detect your current location<br/>
                  2. Allow location access when your browser asks for permission<br/>
                  3. Your coordinates will be automatically filled
                </div>

                <button
                  type="button"
                  style={{
                    ...styles.locationButton,
                    ...(locationStatus === 'detecting' ? styles.loadingButton : {})
                  }}
                  onClick={detectUserLocation}
                  disabled={locationStatus === 'detecting'}
                >
                  {locationStatus === 'detecting' ? (
                    <>
                      <div style={{width: '20px', height: '20px', border: '2px solid transparent', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 1s linear infinite'}}></div>
                      Detecting Your Location...
                    </>
                  ) : (
                    <>
                      <span style={{fontSize: '1.2rem'}}>📍</span>
                      Detect My Current Location
                    </>
                  )}
                </button>

                {locationStatus === 'detecting' && (
                  <div style={styles.detectingLocation}>
                    🔍 Detecting your location... Please allow location access if prompted.
                  </div>
                )}

                {locationStatus === 'success' && (
                  <div style={styles.locationInfo}>
                    ✅ Location detected successfully! Coordinates have been automatically set.
                  </div>
                )}

                {locationError && (
                  <div style={styles.locationError}>
                    ❌ {locationError}
                  </div>
                )}

                <div style={styles.coordinatesContainer}>
                  <div>
                    <label style={styles.label}>Latitude *</label>
                    <input
                      type="text"
                      style={{
                        ...styles.input,
                        ...(errors.latitude ? styles.inputError : {}),
                        backgroundColor: formData.latitude ? '#f0fff4' : '#f8fafc'
                      }}
                      value={formData.latitude}
                      onChange={(e) => handleInputChange('latitude', e.target.value)}
                      placeholder="Will be auto-filled"
                    />
                    {errors.latitude && <div style={styles.errorText}>{errors.latitude}</div>}
                  </div>

                  <div>
                    <label style={styles.label}>Longitude *</label>
                    <input
                      type="text"
                      style={{
                        ...styles.input,
                        ...(errors.longitude ? styles.inputError : {}),
                        backgroundColor: formData.longitude ? '#f0fff4' : '#f8fafc'
                      }}
                      value={formData.longitude}
                      onChange={(e) => handleInputChange('longitude', e.target.value)}
                      placeholder="Will be auto-filled"
                    />
                    {errors.longitude && <div style={styles.errorText}>{errors.longitude}</div>}
                  </div>
                </div>

                <div style={{marginTop: '12px', fontSize: '0.85rem', color: colors.textMuted}}>
                  💡 <strong>Tip:</strong> For best accuracy, ensure location services are enabled on your device and you have a stable internet connection.
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review & Submit */}
          {currentStep === 3 && (
            <div>
              <h2 style={styles.formTitle}>Review Your Information</h2>
              
              <div style={styles.formGroup}>
                <h3 style={{color: colors.primary, marginBottom: '15px', fontSize: '1.2rem'}}>Personal Information</h3>
                <div style={{padding: '20px', backgroundColor: '#f8fafc', borderRadius: '12px'}}>
                  <p><strong>Name:</strong> {formData.fullName}</p>
                  <p><strong>Email:</strong> {formData.email}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                </div>
              </div>

              <div style={styles.formGroup}>
                <h3 style={{color: colors.primary, marginBottom: '15px', fontSize: '1.2rem'}}>Kitchen Information</h3>
                <div style={{padding: '20px', backgroundColor: '#f8fafc', borderRadius: '12px'}}>
                  <p><strong>Kitchen Name:</strong> {formData.kitchenName}</p>
                  <p><strong>Address:</strong> {formData.kitchenAddress}</p>
                  <p><strong>Location Coordinates:</strong> {formData.latitude}, {formData.longitude}</p>
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={{display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', padding: '16px', border: `1px solid ${colors.border}`, borderRadius: '12px'}}>
                  <input 
                    type="checkbox" 
                    required 
                    style={{width: '18px', height: '18px', marginTop: '2px'}}
                  />
                  <span style={{fontSize: '0.95rem', color: colors.textDark}}>
                    I agree to the <Link to="/terms" style={{color: colors.primary, fontWeight: '600'}}>Terms of Service</Link> and <Link to="/privacy" style={{color: colors.primary, fontWeight: '600'}}>Privacy Policy</Link>. I confirm that all information provided is accurate and I have the necessary permissions to operate my kitchen.
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={styles.buttonContainer}>
            {currentStep > 1 && (
              <button
                type="button"
                style={{...styles.button, ...styles.secondaryButton}}
                onClick={handlePrevStep}
                disabled={isLoading}
              >
                ← Back
              </button>
            )}
            
            {currentStep < 3 ? (
              <button
                type="button"
                style={{
                  ...styles.button,
                  ...styles.primaryButton,
                  ...(isLoading ? styles.loadingButton : {}),
                  marginLeft: currentStep === 1 ? 'auto' : '0'
                }}
                onClick={handleNextStep}
                disabled={isLoading}
              >
                Next Step →
              </button>
            ) : (
              <button
                type="submit"
                style={{
                  ...styles.button,
                  ...styles.primaryButton,
                  ...(isLoading ? styles.loadingButton : {}),
                  marginLeft: 'auto'
                }}
                disabled={isLoading}
              >
                {isLoading ? 'Submitting...' : 'Complete Registration'}
              </button>
            )}
          </div>
        </form>

        <div style={styles.loginPrompt}>
          Already have an account? 
          <Link 
            to="/vendor-login" 
            style={styles.loginLink}
          >
            Sign in here
          </Link>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default VendorSignup;