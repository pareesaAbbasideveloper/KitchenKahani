// pages/Checkout.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { plan, vendor, planType } = location.state || {};

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: '',
    specialInstructions: ''
  });

  const [screenshot, setScreenshot] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dummy payment details
  const paymentDetails = {
    jazzcash: {
      name: 'JazzCash',
      number: '0300-1234567',
      accountTitle: 'Kitchen Kahani',
      instructions: 'Send payment to the JazzCash number above and upload screenshot'
    },
    easypaisa: {
      name: 'EasyPaisa',
      number: '0312-3456789',
      accountTitle: 'Kitchen Kahani',
      instructions: 'Send payment to the EasyPaisa number above and upload screenshot'
    },
    banktransfer: {
      name: 'Bank Transfer',
      bankName: 'Habib Bank Limited (HBL)',
      accountNumber: '12345678901',
      accountTitle: 'Kitchen Kahani',
      iban: 'PK00HABB0012345678901',
      instructions: 'Transfer amount to the bank account above and upload transaction screenshot'
    }
  };

  // Color Palette (same as VendorDetails)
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

  // Redirect if no plan data
  if (!plan || !vendor) {
    navigate('/vendors');
    return null;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setScreenshot(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate payment method and screenshot
    if (!formData.paymentMethod) {
      alert('❌ Please select a payment method');
      return;
    }

    if (!screenshot) {
      alert('❌ Please upload payment screenshot');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate API call for form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to thank you page
      navigate('/thank-you', { 
        state: { 
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          vendor: vendor.name,
          plan: plan.title,
          amount: plan.price
        }
      });
    } catch (error) {
      console.error('Submission failed:', error);
      alert('❌ Submission failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBackToVendor = () => {
    navigate(-1);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <button 
            style={styles.backButton}
            onClick={handleBackToVendor}
            disabled={isProcessing}
          >
            ← Back to Chef
          </button>
          <h1 style={styles.headerTitle}>Checkout</h1>
        </div>
      </header>

      <div style={styles.checkoutGrid}>
        {/* Left Side - Form */}
        <div style={styles.formSection}>
          <div style={styles.formCard}>
            <h2 style={styles.sectionTitle}>Personal Information</h2>
            
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  style={styles.input}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div style={styles.formRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="+92 300 1234567"
                    required
                  />
                </div>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Special Instructions</label>
                <textarea
                  name="specialInstructions"
                  value={formData.specialInstructions}
                  onChange={handleInputChange}
                  style={styles.textarea}
                  placeholder="Any dietary restrictions, allergies, or special requests..."
                  rows="3"
                />
              </div>

              <div style={styles.formGroup}>
                <h3 style={styles.paymentTitle}>Payment Method *</h3>
                <div style={styles.paymentMethods}>
                  <div style={styles.paymentOptions}>
                    <label style={styles.paymentOption}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="jazzcash"
                        onChange={handleInputChange}
                        style={styles.radio}
                        required
                      />
                      <span style={styles.paymentLabel}>📱 JazzCash</span>
                    </label>
                    <label style={styles.paymentOption}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="easypaisa"
                        onChange={handleInputChange}
                        style={styles.radio}
                      />
                      <span style={styles.paymentLabel}>💳 EasyPaisa</span>
                    </label>
                    <label style={styles.paymentOption}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="banktransfer"
                        onChange={handleInputChange}
                        style={styles.radio}
                      />
                      <span style={styles.paymentLabel}>🏦 Bank Transfer</span>
                    </label>
                  </div>
                </div>

                {/* Payment Instructions */}
                {formData.paymentMethod && (
                  <div style={styles.paymentInstructions}>
                    <h4 style={styles.instructionsTitle}>
                      {paymentDetails[formData.paymentMethod].name} Payment Details
                    </h4>
                    <div style={styles.instructionCard}>
                      {formData.paymentMethod === 'jazzcash' && (
                        <>
                          <p><strong>JazzCash Number:</strong> {paymentDetails.jazzcash.number}</p>
                          <p><strong>Account Title:</strong> {paymentDetails.jazzcash.accountTitle}</p>
                          <p style={styles.instructionText}>{paymentDetails.jazzcash.instructions}</p>
                        </>
                      )}
                      {formData.paymentMethod === 'easypaisa' && (
                        <>
                          <p><strong>EasyPaisa Number:</strong> {paymentDetails.easypaisa.number}</p>
                          <p><strong>Account Title:</strong> {paymentDetails.easypaisa.accountTitle}</p>
                          <p style={styles.instructionText}>{paymentDetails.easypaisa.instructions}</p>
                        </>
                      )}
                      {formData.paymentMethod === 'banktransfer' && (
                        <>
                          <p><strong>Bank Name:</strong> {paymentDetails.banktransfer.bankName}</p>
                          <p><strong>Account Title:</strong> {paymentDetails.banktransfer.accountTitle}</p>
                          <p><strong>Account Number:</strong> {paymentDetails.banktransfer.accountNumber}</p>
                          <p><strong>IBAN:</strong> {paymentDetails.banktransfer.iban}</p>
                          <p style={styles.instructionText}>{paymentDetails.banktransfer.instructions}</p>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Screenshot Upload */}
                <div style={styles.formGroup}>
                  <label style={styles.label}>Upload Payment Screenshot *</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={styles.fileInput}
                    required
                  />
                  <p style={styles.helpText}>
                    Please upload a clear screenshot of your payment transaction
                  </p>
                  {screenshot && (
                    <p style={styles.successText}>
                      ✅ File selected: {screenshot.name}
                    </p>
                  )}
                </div>
              </div>

              <button 
                type="submit" 
                style={styles.submitButton}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <>
                    <span style={styles.spinner}>⏳</span> Processing...
                  </>
                ) : (
                  `✅ Submit - ₹${plan.price}`
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div style={styles.summarySection}>
          <div style={styles.summaryCard}>
            <h2 style={styles.sectionTitle}>Order Summary</h2>
            
            {/* Chef Info */}
            <div style={styles.chefInfo}>
              <div style={styles.chefAvatar}>
                <div style={styles.avatarPlaceholder}>{vendor.image}</div>
              </div>
              <div style={styles.chefDetails}>
                <h3 style={styles.chefName}>{vendor.name}</h3>
                <div style={styles.chefRating}>
                  <span style={styles.stars}>★★★★★</span>
                  <span style={styles.ratingText}>{vendor.rating} ({vendor.reviews} reviews)</span>
                </div>
              </div>
            </div>

            {/* Plan Details */}
            <div style={styles.planSummary}>
              <div style={styles.planHeader}>
                <h3 style={styles.planName}>{plan.title}</h3>
                <div style={styles.planBadge}>
                  {planType === 'combo' ? '👑 MOST POPULAR' : '🥕 SELECTED'}
                </div>
              </div>
              
              <div style={styles.priceBreakdown}>
                <div style={styles.priceRow}>
                  <span>Plan Price</span>
                  <span>₹{plan.price}</span>
                </div>
                <div style={styles.priceRow}>
                  <span>Delivery Fee</span>
                  <span style={styles.freeText}>FREE</span>
                </div>
                <div style={styles.priceRow}>
                  <span>Taxes</span>
                  <span>₹{(plan.price * 0.18).toFixed(2)}</span>
                </div>
                <div style={styles.divider}></div>
                <div style={styles.totalRow}>
                  <span><strong>Total Amount</strong></span>
                  <span><strong>₹{(plan.price * 1.18).toFixed(2)}</strong></span>
                </div>
              </div>

              {/* Plan Features */}
              <div style={styles.planFeatures}>
                <h4 style={styles.featuresTitle}>What's Included:</h4>
                <ul style={styles.featuresList}>
                  {plan.features.map((feature, index) => (
                    <li key={index} style={styles.featureItem}>
                      ✅ {feature}
                    </li>
                  ))}
                  <li style={styles.featureItem}>✅ {plan.meals} meals per month</li>
                  <li style={styles.featureItem}>✅ ₹{plan.pricePerMeal} per meal</li>
                  <li style={styles.featureItem}>✅ Save {plan.savings}% vs regular price</li>
                </ul>
              </div>

              {/* Savings Highlight */}
              <div style={styles.savingsCard}>
                <div style={styles.savingsIcon}>💰</div>
                <div style={styles.savingsContent}>
                  <strong>You Save ₹{(plan.originalPrice - plan.price).toFixed(2)}</strong>
                  <span>Compared to individual meal purchases</span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Badge */}
          <div style={styles.securityCard}>
            <div style={styles.securityHeader}>
              <span style={styles.lockIcon}>🔒</span>
              <span style={styles.securityText}>Secure Checkout</span>
            </div>
            <p style={styles.securityDescription}>
              Your personal information is secure. We'll verify your payment and activate your subscription.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#FFFFFF',
    minHeight: '100vh'
  },
  header: {
    marginBottom: '30px',
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  backButton: {
    background: 'rgba(111, 193, 59, 0.1)',
    border: '2px solid #6FC13B',
    color: '#6FC13B',
    padding: '10px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.3s ease'
  },
  headerTitle: {
    margin: 0,
    fontSize: '32px',
    color: '#111217',
    fontWeight: '700'
  },
  checkoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '30px',
    alignItems: 'start'
  },
  formSection: {
    flex: 1
  },
  summarySection: {
    position: 'sticky',
    top: '20px'
  },
  formCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    border: '1px solid #E5E7EB'
  },
  summaryCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08)',
    border: '1px solid #E5E7EB',
    marginBottom: '20px'
  },
  sectionTitle: {
    margin: '0 0 25px 0',
    fontSize: '24px',
    color: '#111217',
    fontWeight: '700',
    borderBottom: '2px solid #F28C2B',
    paddingBottom: '10px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontWeight: '600',
    color: '#111217',
    fontSize: '14px'
  },
  input: {
    padding: '12px 15px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    fontSize: '16px',
    transition: 'all 0.3s ease',
    backgroundColor: '#FBF8F3'
  },
  textarea: {
    padding: '12px 15px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    fontSize: '16px',
    resize: 'vertical',
    minHeight: '80px',
    backgroundColor: '#FBF8F3'
  },
  fileInput: {
    padding: '12px 15px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    fontSize: '16px',
    backgroundColor: '#FBF8F3'
  },
  paymentTitle: {
    margin: '20px 0 15px 0',
    fontSize: '18px',
    color: '#111217',
    fontWeight: '600'
  },
  paymentMethods: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  paymentOptions: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '10px'
  },
  paymentOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '15px',
    border: '2px solid #E5E7EB',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: '#FBF8F3'
  },
  radio: {
    margin: 0
  },
  paymentLabel: {
    fontSize: '14px',
    fontWeight: '500'
  },
  paymentInstructions: {
    marginTop: '20px',
    padding: '20px',
    backgroundColor: 'rgba(111, 193, 59, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(111, 193, 59, 0.2)'
  },
  instructionsTitle: {
    margin: '0 0 15px 0',
    fontSize: '16px',
    color: '#6FC13B',
    fontWeight: '600'
  },
  instructionCard: {
    padding: '15px',
    backgroundColor: 'white',
    borderRadius: '8px',
    border: '1px solid #E5E7EB'
  },
  instructionText: {
    marginTop: '10px',
    padding: '10px',
    backgroundColor: 'rgba(246, 194, 62, 0.1)',
    borderRadius: '5px',
    fontSize: '14px',
    fontStyle: 'italic'
  },
  helpText: {
    fontSize: '12px',
    color: '#6B7280',
    margin: '5px 0 0 0'
  },
  successText: {
    fontSize: '14px',
    color: '#6FC13B',
    fontWeight: '500',
    margin: '5px 0 0 0'
  },
  submitButton: {
    backgroundColor: '#6FC13B',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '18px 20px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '20px',
    boxShadow: '0 4px 15px rgba(111, 193, 59, 0.3)'
  },
  spinner: {
    animation: 'spin 1s linear infinite'
  },
  chefInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '20px',
    backgroundColor: '#FBF8F3',
    borderRadius: '12px',
    marginBottom: '20px'
  },
  chefAvatar: {
    width: '60px',
    height: '60px',
    borderRadius: '15px',
    backgroundColor: 'rgba(111, 193, 59, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    border: `2px solid #6FC13B`
  },
  chefDetails: {
    flex: 1
  },
  chefName: {
    margin: '0 0 5px 0',
    fontSize: '18px',
    color: '#111217',
    fontWeight: '700'
  },
  chefRating: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  stars: {
    color: '#F6C23E',
    fontSize: '14px'
  },
  ratingText: {
    color: '#6B7280',
    fontSize: '12px'
  },
  planSummary: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  planHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  planName: {
    margin: 0,
    fontSize: '20px',
    color: '#111217',
    fontWeight: '700'
  },
  planBadge: {
    backgroundColor: '#F28C2B',
    color: 'white',
    padding: '5px 10px',
    borderRadius: '15px',
    fontSize: '10px',
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  priceBreakdown: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '14px',
    color: '#6B7280'
  },
  freeText: {
    color: '#6FC13B',
    fontWeight: '600'
  },
  divider: {
    height: '1px',
    backgroundColor: '#E5E7EB',
    margin: '10px 0'
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '18px',
    color: '#111217'
  },
  planFeatures: {
    padding: '15px',
    backgroundColor: 'rgba(111, 193, 59, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(111, 193, 59, 0.2)'
  },
  featuresTitle: {
    margin: '0 0 10px 0',
    fontSize: '16px',
    color: '#111217',
    fontWeight: '600'
  },
  featuresList: {
    margin: 0,
    paddingLeft: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  featureItem: {
    fontSize: '14px',
    color: '#6B7280'
  },
  savingsCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    padding: '15px',
    backgroundColor: 'rgba(246, 194, 62, 0.1)',
    borderRadius: '10px',
    border: '1px solid rgba(246, 194, 62, 0.3)'
  },
  savingsIcon: {
    fontSize: '24px'
  },
  savingsContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  securityCard: {
    backgroundColor: 'rgba(111, 193, 59, 0.05)',
    borderRadius: '12px',
    padding: '20px',
    border: '1px solid rgba(111, 193, 59, 0.2)',
    textAlign: 'center'
  },
  securityHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '10px'
  },
  lockIcon: {
    fontSize: '16px'
  },
  securityText: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#6FC13B'
  },
  securityDescription: {
    margin: 0,
    fontSize: '12px',
    color: '#6B7280',
    lineHeight: '1.4'
  }
};

export default Checkout;