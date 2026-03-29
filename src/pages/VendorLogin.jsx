import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const VendorLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Color Palette matching vendor signup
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

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Mock API call - replace with actual endpoint
      const response = await new Promise(resolve => 
        setTimeout(() => resolve({ success: true }), 1500)
      );

      if (response.success) {
        // Navigate to vendor dashboard
        navigate('/vendor-dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setErrors({ submit: 'Invalid email or password. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    // Navigate to forgot password page
    navigate('/vendor-forgot-password');
  };

  const handleSignupClick = () => {
    navigate('/vendor-signup');
  };

  const styles = {
    container: {
      maxWidth: '480px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: colors.background,
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    card: {
      backgroundColor: colors.background,
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: `1px solid ${colors.border}`,
      width: '100%'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '2rem',
      fontWeight: '800',
      color: colors.textDark,
      marginBottom: '10px'
    },
    subtitle: {
      fontSize: '1rem',
      color: colors.textMuted,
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
      color: colors.textDark
    },
    inputError: {
      borderColor: colors.pepper
    },
    errorText: {
      color: colors.pepper,
      fontSize: '0.875rem',
      marginTop: '6px',
      fontWeight: '500'
    },
    checkboxContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '24px'
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      fontSize: '0.95rem',
      color: colors.textDark
    },
    checkbox: {
      width: '18px',
      height: '18px'
    },
    forgotPassword: {
      background: 'none',
      border: 'none',
      color: colors.primary,
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '0.95rem',
      textDecoration: 'none'
    },
    submitButton: {
      width: '100%',
      padding: '16px',
      backgroundColor: colors.primary,
      color: colors.background,
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      marginBottom: '24px'
    },
    loadingButton: {
      opacity: 0.7,
      cursor: 'not-allowed'
    },
    signupPrompt: {
      textAlign: 'center',
      color: colors.textMuted,
      marginTop: '30px'
    },
    signupLink: {
      color: colors.primary,
      fontWeight: '600',
      textDecoration: 'none',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      padding: 0,
      font: 'inherit'
    },
    divider: {
      display: 'flex',
      alignItems: 'center',
      margin: '30px 0',
      color: colors.textMuted
    },
    dividerLine: {
      flex: 1,
      height: '1px',
      backgroundColor: colors.border
    },
    dividerText: {
      padding: '0 15px',
      fontSize: '0.9rem'
    },
    demoAccounts: {
      marginTop: '30px',
      padding: '20px',
      backgroundColor: '#f8fafc',
      borderRadius: '12px',
      border: `1px solid ${colors.border}`
    },
    demoTitle: {
      fontSize: '0.9rem',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '10px'
    },
    demoAccount: {
      fontSize: '0.85rem',
      color: colors.textMuted,
      marginBottom: '5px',
      fontFamily: 'monospace'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Welcome Back, Chef!</h1>
          <p style={styles.subtitle}>Sign in to your Kitchen Kahani vendor account</p>
        </div>

        <form onSubmit={handleSubmit}>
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
            <label style={styles.label}>Password *</label>
            <input
              type="password"
              style={{
                ...styles.input,
                ...(errors.password ? styles.inputError : {})
              }}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Enter your password"
            />
            {errors.password && <div style={styles.errorText}>{errors.password}</div>}
          </div>

          <div style={styles.checkboxContainer}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                style={styles.checkbox}
                checked={formData.rememberMe}
                onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
              />
              Remember me
            </label>
            <button
              type="button"
              style={styles.forgotPassword}
              onClick={handleForgotPassword}
            >
              Forgot Password?
            </button>
          </div>

          {errors.submit && (
            <div style={{...styles.errorText, textAlign: 'center', marginBottom: '16px'}}>
              {errors.submit}
            </div>
          )}

          <button
            type="submit"
            style={{
              ...styles.submitButton,
              ...(isLoading ? styles.loadingButton : {})
            }}
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div style={styles.divider}>
          <div style={styles.dividerLine}></div>
          <span style={styles.dividerText}>New to Kitchen Kahani?</span>
          <div style={styles.dividerLine}></div>
        </div>

        <div style={styles.signupPrompt}>
          Don't have a vendor account?{' '}
          <button 
            onClick={handleSignupClick}
            style={styles.signupLink}
            type="button"
          >
            Sign up here
          </button>
        </div>

      
      </div>
    </div>
  );
}; 

export default VendorLogin;