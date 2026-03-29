// pages/ThankYou.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ThankYou = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { name, email, phone, vendor, plan, amount } = location.state || {};

  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '40px 20px',
      textAlign: 'center',
      backgroundColor: '#FFFFFF',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    },
    successIcon: {
      fontSize: '80px',
      marginBottom: '30px'
    },
    title: {
      fontSize: '48px',
      color: '#6FC13B',
      fontWeight: '700',
      marginBottom: '20px'
    },
    subtitle: {
      fontSize: '24px',
      color: '#111217',
      marginBottom: '30px',
      lineHeight: '1.5'
    },
    message: {
      fontSize: '18px',
      color: '#6B7280',
      marginBottom: '40px',
      lineHeight: '1.6',
      maxWidth: '600px'
    },
    orderDetails: {
      backgroundColor: '#FBF8F3',
      padding: '30px',
      borderRadius: '15px',
      border: '2px solid #F28C2B',
      marginBottom: '40px',
      width: '100%',
      maxWidth: '500px'
    },
    detailRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px',
      fontSize: '16px'
    },
    detailLabel: {
      fontWeight: '600',
      color: '#111217'
    },
    detailValue: {
      color: '#6B7280'
    },
    nextSteps: {
      backgroundColor: 'rgba(111, 193, 59, 0.1)',
      padding: '25px',
      borderRadius: '12px',
      border: '1px solid rgba(111, 193, 59, 0.3)',
      marginBottom: '40px',
      width: '100%',
      maxWidth: '500px'
    },
    nextStepsTitle: {
      fontSize: '20px',
      color: '#6FC13B',
      fontWeight: '600',
      marginBottom: '15px'
    },
    stepsList: {
      textAlign: 'left',
      fontSize: '16px',
      color: '#6B7280',
      lineHeight: '1.8'
    },
    button: {
      backgroundColor: '#6FC13B',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '15px 30px',
      fontSize: '18px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(111, 193, 59, 0.3)'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.successIcon}>🎉</div>
      
      <h1 style={styles.title}>Thank You for Your Order!</h1>
      
      <h2 style={styles.subtitle}>
        Welcome to the Kitchen Kahani Family, {name || 'Valued Customer'}!
      </h2>
      
      <p style={styles.message}>
        Thank you for trusting <strong>Kitchen Kahani</strong> with your meal experience. 
        Your order is currently being processed and we'll contact you shortly via your 
        registered email and phone number.
      </p>

      {name && vendor && plan && (
        <div style={styles.orderDetails}>
          <h3 style={{ marginBottom: '20px', color: '#F28C2B' }}>Order Summary</h3>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Customer Name:</span>
            <span style={styles.detailValue}>{name}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Email:</span>
            <span style={styles.detailValue}>{email}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Phone:</span>
            <span style={styles.detailValue}>{phone}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Chef:</span>
            <span style={styles.detailValue}>{vendor}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Plan:</span>
            <span style={styles.detailValue}>{plan}</span>
          </div>
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Amount Paid:</span>
            <span style={styles.detailValue}>₹{amount}</span>
          </div>
        </div>
      )}

      <div style={styles.nextSteps}>
        <h3 style={styles.nextStepsTitle}>What Happens Next?</h3>
        <div style={styles.stepsList}>
          <p>✅ <strong>Payment Verification:</strong> We'll verify your payment within 24 hours</p>
          <p>✅ <strong>Confirmation:</strong> You'll receive SMS & email confirmation</p>
          <p>✅ <strong>Meal Schedule:</strong> We'll share your weekly meal schedule</p>
          <p>✅ <strong>First Delivery:</strong> Get ready for your first delicious meal!</p>
        </div>
      </div>

      <button 
        style={styles.button}
        onClick={() => navigate('/')}
      >
        Return to Homepage
      </button>
    </div>
  );
};

export default ThankYou;