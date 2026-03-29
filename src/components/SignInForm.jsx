import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function SignInForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const styles = {
    form: {
      width: '100%',
      maxWidth: '400px',
      margin: '0 auto',
    },
    inputGroup: {
      marginBottom: '1.5rem',
      textAlign: 'left',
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
    errorMessage: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.75rem 1rem',
      backgroundColor: '#FED7D7',
      color: '#C53030',
      borderRadius: '8px',
      marginBottom: '1rem',
      fontSize: '0.9rem',
    },
    formOptions: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem',
    },
    checkboxOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.9rem',
      color: '#4A5568',
      cursor: 'pointer',
    },
    forgotPassword: {
      background: 'none',
      border: 'none',
      color: '#6FC13B',
      fontSize: '0.9rem',
      cursor: 'pointer',
      fontWeight: '500',
    },
    signinButton: {
      width: '100%',
      padding: '1rem 2rem',
      backgroundColor: '#6FC13B',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      transition: 'all 0.2s ease',
      marginBottom: '2rem',
    },
    loadingButton: {
      opacity: 0.7,
      cursor: 'not-allowed',
    },
    spinner: {
      width: '16px',
      height: '16px',
      border: '2px solid transparent',
      borderTop: '2px solid white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
    divider: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '2rem',
      color: '#718096',
      fontSize: '0.9rem',
    },
    dividerLine: {
      flex: 1,
      height: '1px',
      backgroundColor: '#E2E8F0',
    },
    dividerText: {
      padding: '0 1rem',
    },
    socialButtons: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '1rem',
    },
    socialButton: {
      padding: '0.75rem 1rem',
      border: '1px solid #E2E8F0',
      borderRadius: '8px',
      backgroundColor: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      fontSize: '0.9rem',
      fontWeight: '500',
      transition: 'all 0.2s ease',
    },
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Simulate API call
      console.log('Signing in with:', formData);
      
      // For demo purposes, simulate successful login
      setTimeout(() => {
        localStorage.setItem('user', JSON.stringify({ email: formData.email }));
        navigate('/userdashboard');
      }, 1000);
      
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={styles.form}
    >
      <div style={styles.inputGroup}>
        <label style={styles.inputLabel}>Email Address</label>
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

      <div style={styles.inputGroup}>
        <label style={styles.inputLabel}>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          style={styles.formInput}
          placeholder="Enter your password"
          required
        />
      </div>

      {error && (
        <div style={styles.errorMessage}>
          <span>⚠️</span>
          {error}
        </div>
      )}

      <div style={styles.formOptions}>
        <label style={styles.checkboxOption}>
          <input type="checkbox" />
          <span style={{marginLeft: '0.5rem'}}>Remember me</span>
        </label>
        <button type="button" style={styles.forgotPassword}>
          Forgot password?
        </button>
      </div>

      <button
        type="submit"
        style={{
          ...styles.signinButton,
          ...(loading ? styles.loadingButton : {})
        }}
        disabled={loading}
      >
        {loading ? (
          <>
            <div style={styles.spinner}></div>
            Signing In...
          </>
        ) : (
          'Sign In to Kitchen Kahani'
        )}
      </button>

      <div style={styles.divider}>
        <div style={styles.dividerLine}></div>
        <span style={styles.dividerText}>or continue with</span>
        <div style={styles.dividerLine}></div>
      </div>

      <div style={styles.socialButtons}>
        <button type="button" style={styles.socialButton}>
          <span>🔍</span>
          Google
        </button>
        <button type="button" style={styles.socialButton}>
          <span>👤</span>
          Facebook
        </button>
      </div>
    </motion.form>
  );
}