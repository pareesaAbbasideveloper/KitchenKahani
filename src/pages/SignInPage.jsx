import React from 'react';
import { useNavigate } from 'react-router-dom';
import SignInForm from '../components/SignInForm';

export default function SignInPage() {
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
      maxWidth: '480px',
      width: '100%',
      backgroundColor: 'white',
      borderRadius: '20px',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
      padding: '3rem 2rem',
      textAlign: 'center',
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
    welcomeMessage: {
      marginBottom: '2.5rem',
    },
    welcomeMessageH1: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#1A202C',
      marginBottom: '0.75rem',
    },
    welcomeMessageP: {
      fontSize: '1.125rem',
      color: '#718096',
      lineHeight: 1.6,
      margin: 0,
    },
    formWrapper: {
      marginBottom: '2rem',
    },
    authFooter: {
      textAlign: 'center',
      color: '#718096',
      marginTop: '2rem',
    },
    authLink: {
      background: 'none',
      border: 'none',
      color: '#6FC13B',
      fontWeight: '600',
      cursor: 'pointer',
      marginLeft: '0.5rem',
      fontSize: '1rem',
    },
    statsSection: {
      marginTop: '3rem',
      paddingTop: '2rem',
      borderTop: '1px solid #E2E8F0',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1.5rem',
      marginTop: '1.5rem',
    },
    statItem: {
      textAlign: 'center',
      padding: '1rem',
    },
    statNumber: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#6FC13B',
      marginBottom: '0.5rem',
    },
    statLabel: {
      fontSize: '0.875rem',
      color: '#718096',
      fontWeight: '500',
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Logo */}
        <div style={styles.logoContainer} onClick={() => navigate('/')}>
          <img
            src="/lOGO3.png"
            alt="Kitchen Kahani - Home-cooked meals delivered daily"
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

        {/* Welcome Message */}
        <div style={styles.welcomeMessage}>
          <h1 style={styles.welcomeMessageH1}>Welcome Back</h1>
          <p style={styles.welcomeMessageP}>
            Sign in to continue your culinary journey with personalized meals
          </p>
        </div>

        {/* Sign In Form */}
        <div style={styles.formWrapper}>
          <SignInForm />
        </div>

        {/* Auth Footer */}
        <div style={styles.authFooter}>
          <p>
            New to Kitchen Kahani? 
            <button onClick={() => navigate('/signup')} style={styles.authLink}>
              Create an account
            </button>
          </p>
        </div>

        {/* Stats Section */}
        <div style={styles.statsSection}>
          <div style={styles.statsGrid}>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>10K+</div>
              <div style={styles.statLabel}>Happy Customers</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>500+</div>
              <div style={styles.statLabel}>Expert Chefs</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statNumber}>4.9</div>
              <div style={styles.statLabel}>Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}