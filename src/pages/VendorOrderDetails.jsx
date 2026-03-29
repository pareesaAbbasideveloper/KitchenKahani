import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const VendorOrderDetails = () => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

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

  useEffect(() => {
    loadOrderDetails();
  }, [orderId]);

  const loadOrderDetails = async () => {
    setIsLoading(true);
    try {
      // Mock order data
      const mockOrder = {
        id: parseInt(orderId),
        customer: {
          name: "Priya Sharma",
          phone: "+91 98765 43210",
          email: "priya@example.com"
        },
        items: [
          { name: "Palak Paneer Combo", quantity: 1, price: 250 },
          { name: "Garlic Naan", quantity: 2, price: 60 },
          { name: "Mango Lassi", quantity: 1, price: 80 }
        ],
        total: 450,
        status: "preparing",
        orderTime: "2024-03-20T10:30:00",
        deliveryTime: "12:30 PM",
        deliveryAddress: "123 Main Street, Apartment 4B, Mumbai, Maharashtra 400001",
        specialInstructions: "Please make it less spicy",
        paymentMethod: "Online Payment",
        paymentStatus: "Paid"
      };
      setOrder(mockOrder);
    } catch (error) {
      console.error('Failed to load order details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    setIsLoading(true);
    try {
      setOrder(prev => ({ ...prev, status: newStatus }));
      showNotificationMessage(`Order status updated to ${newStatus}`);
    } catch (error) {
      console.error('Failed to update order status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const showNotificationMessage = (message) => {
    // Implementation for showing notifications
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return colors.carrot;
      case 'preparing': return colors.banana;
      case 'ready': return colors.primary;
      case 'delivered': return colors.eggplant;
      default: return colors.textMuted;
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case 'pending': return 'preparing';
      case 'preparing': return 'ready';
      case 'ready': return 'delivered';
      default: return null;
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
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: `2px solid ${colors.border}`
    },
    backButton: {
      backgroundColor: 'transparent',
      border: `2px solid ${colors.border}`,
      color: colors.textMuted,
      padding: '10px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px'
    },
    orderId: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: colors.textDark,
      margin: 0
    },
    statusBadge: {
      padding: '8px 16px',
      borderRadius: '20px',
      fontWeight: '600',
      fontSize: '14px',
      textTransform: 'capitalize'
    },
    card: {
      backgroundColor: colors.background,
      borderRadius: '16px',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
      border: `1px solid ${colors.border}`,
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '1.2rem',
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '16px'
    },
    customerInfo: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px'
    },
    infoItem: {
      marginBottom: '12px'
    },
    infoLabel: {
      fontWeight: '600',
      color: colors.textMuted,
      fontSize: '14px',
      marginBottom: '4px'
    },
    infoValue: {
      color: colors.textDark,
      fontSize: '16px'
    },
    orderItem: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 0',
      borderBottom: `1px solid ${colors.border}`
    },
    itemDetails: {
      flex: 1
    },
    itemName: {
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: '4px'
    },
    itemQuantity: {
      color: colors.textMuted,
      fontSize: '14px'
    },
    itemPrice: {
      fontWeight: '600',
      color: colors.textDark
    },
    totalSection: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: '16px',
      borderTop: `2px solid ${colors.border}`,
      marginTop: '16px'
    },
    totalLabel: {
      fontWeight: '600',
      color: colors.textDark,
      fontSize: '1.1rem'
    },
    totalAmount: {
      fontWeight: '700',
      color: colors.primary,
      fontSize: '1.3rem'
    },
    actionButtons: {
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
      marginTop: '30px'
    },
    actionButton: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.2s ease'
    },
    primaryButton: {
      backgroundColor: colors.primary,
      color: colors.background
    },
    loading: {
      textAlign: 'center',
      padding: '100px 20px',
      fontSize: '18px',
      color: colors.textMuted
    }
  };

  if (isLoading && !order) {
    return <div style={styles.loading}>Loading order details...</div>;
  }

  if (!order) {
    return <div style={styles.loading}>Order not found</div>;
  }

  const nextStatus = getNextStatus(order.status);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button 
          style={styles.backButton}
          onClick={() => navigate('/vendor-dashboard')}
        >
          ← Back to Dashboard
        </button>
        <h1 style={styles.orderId}>Order #{order.id}</h1>
        <div style={{
          ...styles.statusBadge,
          backgroundColor: `${getStatusColor(order.status)}20`,
          color: getStatusColor(order.status)
        }}>
          {order.status}
        </div>
      </div>

      {/* Customer Information */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Customer Information</h2>
        <div style={styles.customerInfo}>
          <div style={styles.infoItem}>
            <div style={styles.infoLabel}>Customer Name</div>
            <div style={styles.infoValue}>{order.customer.name}</div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoLabel}>Phone Number</div>
            <div style={styles.infoValue}>{order.customer.phone}</div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoLabel}>Email</div>
            <div style={styles.infoValue}>{order.customer.email}</div>
          </div>
        </div>
      </div>


      {/* Delivery Information */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Delivery Information</h2>
        <div style={styles.infoItem}>
          <div style={styles.infoLabel}>Delivery Address</div>
          <div style={styles.infoValue}>{order.deliveryAddress}</div>
        </div>
        <div style={styles.infoItem}>
          <div style={styles.infoLabel}>Delivery Time</div>
          <div style={styles.infoValue}>{order.deliveryTime}</div>
        </div>
        {order.specialInstructions && (
          <div style={styles.infoItem}>
            <div style={styles.infoLabel}>Special Instructions</div>
            <div style={styles.infoValue}>{order.specialInstructions}</div>
          </div>
        )}
      </div>

      

      {/* Action Buttons */}
      {nextStatus && (
        <div style={styles.actionButtons}>
    
        </div>
      )}
    </div>
  );
};

export default VendorOrderDetails;