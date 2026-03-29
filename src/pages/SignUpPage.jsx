import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SignUpForm from '../components/SignUpForm';

export default function SignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const styles = {
    page: {
      minHeight: '100vh',
      backgroundColor: '#F7FAFC',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    },
    container: {
      maxWidth: '600px',
      width: '100%',
      backgroundColor: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      padding: '3rem 2rem',
    },
    logoContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      marginBottom: '2rem',
      cursor: 'pointer',
    },
    brandLogo: {
      height: '48px',
      width: '48px',
      objectFit: 'contain',
    },
    logoFallback: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '48px',
      width: '48px',
      backgroundColor: '#6FC13B',
      borderRadius: '8px',
      fontSize: '24px',
    },
    brandText: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
    },
    brandName: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#2D3748',
      margin: 0,
      lineHeight: 1.2,
    },
    brandTagline: {
      fontSize: '0.875rem',
      color: '#6FC13B',
      fontWeight: '500',
      margin: 0,
    },
    stepProgress: {
      marginBottom: '2.5rem',
    },
    progressBar: {
      width: '100%',
      height: '6px',
      backgroundColor: '#E2E8F0',
      borderRadius: '3px',
      marginBottom: '0.75rem',
    },
    progressFill: {
      height: '100%',
      backgroundColor: '#6FC13B',
      borderRadius: '3px',
      transition: 'width 0.3s ease',
    },
    stepLabels: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '0.9rem',
      color: '#718096',
    },
    activeStep: {
      color: '#6FC13B',
      fontWeight: '600',
    },
    formTitle: {
      textAlign: 'center',
      marginBottom: '2.5rem',
    },
    formTitleH1: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#1A202C',
      marginBottom: '0.75rem',
    },
    formTitleP: {
      fontSize: '1.125rem',
      color: '#718096',
      lineHeight: 1.6,
      margin: 0,
    },
    formContent: {
      marginBottom: '2rem',
    },
    benefitsSection: {
      marginTop: '3rem',
      paddingTop: '2rem',
      borderTop: '1px solid #E2E8F0',
    },
    benefitsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1.5rem',
      marginTop: '1.5rem',
    },
    benefitItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: '#F7FAFC',
      borderRadius: '8px',
    },
    benefitIcon: {
      fontSize: '1.5rem',
    },
    benefitText: {
      fontSize: '0.9rem',
      fontWeight: '500',
      color: '#2D3748',
    },
  };

  const handleStepComplete = (stepData) => {
    if (currentStep === 1) {
      localStorage.setItem('userBasicInfo', JSON.stringify(stepData));
      setCurrentStep(2);
    } else if (currentStep === 2) {
      const basicInfo = JSON.parse(localStorage.getItem('userBasicInfo') || '{}');
      const completeData = {
        ...basicInfo,
        preferences: {
          dietaryRestrictions: stepData.dietaryRestrictions,
          allergies: stepData.allergies,
          healthGoals: stepData.healthGoals,
          spiceLevel: stepData.spiceLevel
        }
      };
      
      handleSignUp(completeData);
    }
  };

  const handleSignUp = async (userData) => {
    try {
      // Simulate API call
      console.log('Submitting user data:', userData);
      
      // For demo purposes, simulate successful registration
      setTimeout(() => {
        localStorage.setItem('tempUser', JSON.stringify(userData));
        navigate('/signin');
      }, 1000);
      
    } catch (error) {
      console.error('Error during registration:', error);
    }
  };

  const handleBack = () => {
    if (currentStep === 1) {
      navigate('/');
    } else {
      setCurrentStep(1);
    }
  };

  const getProgressWidth = () => {
    return currentStep === 1 ? '50%' : '100%';
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logoContainer} onClick={() => navigate('/')}>
          <img
            src="/lOGO3.png"
            alt="Kitchen Kahani - Home cooked meals delivered daily"
            style={styles.brandLogo}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div style={{...styles.logoFallback, display: 'none'}}>
            <span>🍳</span>
          </div>
          <div style={styles.brandText}>
            <h1 style={styles.brandName}>Kitchen Kahani</h1>
            <div style={styles.brandTagline}>Where Every Meal Tells a Story</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={styles.stepProgress}>
          <div style={styles.progressBar}>
            <div 
              style={{...styles.progressFill, width: getProgressWidth()}}
            ></div>
          </div>
          <div style={styles.stepLabels}>
            <span style={currentStep >= 1 ? styles.activeStep : {}}>Basic Information</span>
            <span style={currentStep >= 2 ? styles.activeStep : {}}>Preferences</span>
          </div>
        </div>

        {/* Form Title */}
        <div style={styles.formTitle}>
          <h1 style={styles.formTitleH1}>Join Our Culinary Community</h1>
          <p style={styles.formTitleP}>
            {currentStep === 1 
              ? 'Tell us about yourself to begin your personalized food journey' 
              : 'Customize your preferences for the perfect meal experience'
            }
          </p>
        </div>

        {/* Sign Up Form */}
        <div style={styles.formContent}>
          <SignUpForm 
            currentStep={currentStep}
            onStepComplete={handleStepComplete}
            onBack={handleBack}
          />
        </div>

        {/* Benefits Section */}
        <div style={styles.benefitsSection}>
          <div style={styles.benefitsGrid}>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>🎯</span>
              <span style={styles.benefitText}>Personalized Chef Matching</span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>🌱</span>
              <span style={styles.benefitText}>Dietary Need Accommodation</span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>🚚</span>
              <span style={styles.benefitText}>Fresh Daily Deliveries</span>
            </div>
            <div style={styles.benefitItem}>
              <span style={styles.benefitIcon}>⭐</span>
              <span style={styles.benefitText}>Verified Culinary Experts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}