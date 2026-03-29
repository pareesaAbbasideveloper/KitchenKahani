import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFindMeal = () => navigate('/signin');
  const handleJoinChef = () => navigate('/vendor-signup');
  const handleSignIn = () => navigate('/signin');

  const go = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  // Inline Styles
  const styles = {
    // Global Styles
    landingPage: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
      lineHeight: 1.6,
      color: '#2D3748',
      backgroundColor: '#FFFFFF',
    },
    
    // Navigation Styles
    navHeader: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #E2E8F0',
      zIndex: 1000,
      padding: '1rem 0',
    },
    navContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    navBrand: {
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
    },
    brandLogoContainer: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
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
    navActions: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
    },
    navLink: {
      background: 'none',
      border: 'none',
      color: '#4A5568',
      fontWeight: '500',
      fontSize: '0.95rem',
      cursor: 'pointer',
      padding: '0.5rem 0',
      transition: 'color 0.2s ease',
    },
    signinBtn: {
      color: '#6FC13B',
    },
    navButtons: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    navButton: {
      padding: '0.75rem 1.5rem',
      borderRadius: '8px',
      border: 'none',
      fontWeight: '600',
      fontSize: '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    primaryBtn: {
      backgroundColor: '#6FC13B',
      color: 'white',
    },
    mobileToggle: {
      display: 'none',
      flexDirection: 'column',
      gap: '4px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0.5rem',
    },
    hamburgerLine: {
      width: '24px',
      height: '2px',
      backgroundColor: '#2D3748',
      transition: 'all 0.3s ease',
    },
    mobileMenu: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: 'white',
      borderBottom: '1px solid #E2E8F0',
      padding: '1rem 1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
    },
    mobileNavLink: {
      background: 'none',
      border: 'none',
      color: '#4A5568',
      fontWeight: '500',
      fontSize: '1rem',
      cursor: 'pointer',
      padding: '0.75rem 0',
      textAlign: 'left',
      width: '100%',
    },
    mobileNavButton: {
      padding: '0.75rem 1rem',
      borderRadius: '8px',
      border: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      backgroundColor: '#6FC13B',
      color: 'white',
      marginTop: '0.5rem',
    },

    // Hero Section
    heroSection: {
      paddingTop: '8rem',
      paddingBottom: '6rem',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#F7FAFC',
    },
    heroContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
      textAlign: 'center',
    },
    heroBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: 'white',
      padding: '0.75rem 1.5rem',
      borderRadius: '50px',
      fontSize: '1rem',
      fontWeight: '600',
      color: '#6FC13B',
      border: '1px solid #E2E8F0',
      marginBottom: '2rem',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: '800',
      lineHeight: 1.1,
      color: '#1A202C',
      margin: '0 0 2rem 0',
      maxWidth: '800px',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    heroHighlight: {
      color: '#6FC13B',
      display: 'block',
    },
    heroDescription: {
      fontSize: '1.5rem',
      color: '#4A5568',
      marginBottom: '3rem',
      lineHeight: 1.6,
      maxWidth: '700px',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    heroActions: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      marginBottom: '4rem',
      flexWrap: 'wrap',
    },
    btnPrimary: {
      backgroundColor: '#6FC13B',
      color: 'white',
      border: 'none',
      padding: '1.25rem 2.5rem',
      borderRadius: '12px',
      fontWeight: '600',
      fontSize: '1.125rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      transition: 'all 0.2s ease',
      boxShadow: '0 4px 6px rgba(111, 193, 59, 0.2)',
    },
    btnSecondary: {
      backgroundColor: 'white',
      color: '#6FC13B',
      border: '2px solid #6FC13B',
      padding: '1.25rem 2.5rem',
      borderRadius: '12px',
      fontWeight: '600',
      fontSize: '1.125rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      transition: 'all 0.2s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    },
    btnIcon: {
      fontSize: '1.5rem',
    },
    heroStats: {
      display: 'flex',
      justifyContent: 'center',
      gap: '4rem',
      flexWrap: 'wrap',
    },
    heroStat: {
      textAlign: 'center',
    },
    heroStatNumber: {
      fontSize: '2.5rem',
      fontWeight: '700',
      color: '#6FC13B',
      marginBottom: '0.5rem',
    },
    heroStatLabel: {
      fontSize: '1rem',
      color: '#4A5568',
      fontWeight: '500',
    },

    // Stats Section
    statsSection: {
      backgroundColor: 'white',
      padding: '5rem 0',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '2rem',
    },
    statCard: {
      textAlign: 'center',
      padding: '2.5rem 1.5rem',
      backgroundColor: '#F7FAFC',
      borderRadius: '16px',
      border: '1px solid #E2E8F0',
    },
    statNumber: {
      fontSize: '3rem',
      fontWeight: '800',
      color: '#6FC13B',
      marginBottom: '1rem',
    },
    statLabel: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#1A202C',
      marginBottom: '0.5rem',
    },
    statDescription: {
      color: '#4A5568',
      fontSize: '1rem',
    },

    // Features Section
    featuresSection: {
      padding: '6rem 0',
      backgroundColor: '#F7FAFC',
    },
    sectionHeader: {
      textAlign: 'center',
      maxWidth: '800px',
      margin: '0 auto 5rem auto',
    },
    sectionTitle: {
      fontSize: '3rem',
      fontWeight: '700',
      color: '#1A202C',
      marginBottom: '1.5rem',
    },
    sectionSubtitle: {
      fontSize: '1.25rem',
      color: '#4A5568',
      lineHeight: 1.6,
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '3rem',
    },
    featureCard: {
      backgroundColor: 'white',
      padding: '3rem 2rem',
      borderRadius: '20px',
      border: '1px solid #E2E8F0',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      position: 'relative',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    },
    featureNumber: {
      position: 'absolute',
      top: '-1rem',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: '#6FC13B',
      color: 'white',
      width: '3rem',
      height: '3rem',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      fontSize: '1.125rem',
    },
    featureIcon: {
      fontSize: '4rem',
      marginBottom: '2rem',
    },
    featureCardH3: {
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#1A202C',
      marginBottom: '1.5rem',
    },
    featureCardP: {
      color: '#4A5568',
      marginBottom: '2rem',
      lineHeight: 1.6,
      fontSize: '1.125rem',
    },
    featureBenefits: {
      textAlign: 'left',
      listStyle: 'none',
      padding: 0,
      margin: 0,
    },
    featureBenefitsLi: {
      padding: '0.75rem 0',
      color: '#4A5568',
      position: 'relative',
      paddingLeft: '2rem',
      fontSize: '1rem',
    },

    // Chefs Section
    chefsSection: {
      padding: '6rem 0',
      backgroundColor: 'white',
    },
    chefsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '3rem',
    },
    chefCard: {
      backgroundColor: '#F7FAFC',
      borderRadius: '20px',
      padding: '3rem 2rem',
      textAlign: 'center',
      border: '1px solid #E2E8F0',
      transition: 'all 0.3s ease',
    },
    chefAvatar: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      margin: '0 auto 2rem auto',
      overflow: 'hidden',
      position: 'relative',
      backgroundColor: '#6FC13B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '3rem',
    },
    chefInfo: {
      textAlign: 'center',
    },
    chefInfoH4: {
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#1A202C',
      marginBottom: '0.75rem',
    },
    chefSpecialty: {
      color: '#6FC13B',
      fontWeight: '500',
      marginBottom: '1rem',
      fontSize: '1.125rem',
    },
    chefRating: {
      color: '#4A5568',
      fontSize: '1rem',
      marginBottom: '1.5rem',
    },
    chefStory: {
      fontStyle: 'italic',
      color: '#4A5568',
      marginBottom: '2rem',
      lineHeight: 1.6,
      fontSize: '1.125rem',
    },
    chefSpecialties: {
      display: 'flex',
      gap: '0.75rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    specialtyTag: {
      backgroundColor: '#E8F5E8',
      color: '#6FC13B',
      padding: '0.5rem 1rem',
      borderRadius: '50px',
      fontSize: '0.875rem',
      fontWeight: '500',
    },

    // Testimonials Section
    testimonialsSection: {
      padding: '6rem 0',
      backgroundColor: '#F7FAFC',
    },
    testimonialsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '3rem',
    },
    testimonialCard: {
      backgroundColor: 'white',
      padding: '3rem 2.5rem',
      borderRadius: '20px',
      border: '1px solid #E2E8F0',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
    },
    testimonialContent: {
      position: 'relative',
    },
    quoteIcon: {
      fontSize: '4rem',
      color: '#6FC13B',
      marginBottom: '1.5rem',
      lineHeight: 1,
    },
    testimonialContentP: {
      fontSize: '1.125rem',
      color: '#4A5568',
      lineHeight: 1.6,
      marginBottom: '2.5rem',
      fontStyle: 'italic',
    },
    testimonialAuthor: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
    },
    authorAvatar: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#6FC13B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
    },
    authorInfo: {
      display: 'flex',
      flexDirection: 'column',
    },
    authorInfoStrong: {
      fontWeight: '600',
      color: '#1A202C',
      fontSize: '1.125rem',
    },
    authorInfoSpan: {
      color: '#4A5568',
      fontSize: '1rem',
    },

    // CTA Section
    ctaSection: {
      padding: '6rem 0',
      backgroundColor: '#1A202C',
      color: 'white',
    },
    ctaContent: {
      maxWidth: '800px',
      margin: '0 auto',
      textAlign: 'center',
    },
    ctaText: {
      marginBottom: '3rem',
    },
    ctaTextH2: {
      fontSize: '3rem',
      fontWeight: '700',
      marginBottom: '1.5rem',
      color: 'white',
    },
    ctaTextP: {
      fontSize: '1.5rem',
      marginBottom: '2.5rem',
      opacity: 0.9,
      lineHeight: 1.6,
    },
    ctaBenefits: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '2rem',
      marginBottom: '3rem',
    },
    ctaBenefit: {
      textAlign: 'center',
      padding: '2rem 1rem',
    },
    ctaBenefitIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
    },
    ctaBenefitText: {
      fontSize: '1.125rem',
      fontWeight: '500',
    },
    ctaActions: {
      display: 'flex',
      gap: '1.5rem',
      justifyContent: 'center',
      flexWrap: 'wrap',
    },
    btnPrimaryLarge: {
      backgroundColor: '#6FC13B',
      color: 'white',
      border: 'none',
      padding: '1.5rem 3rem',
      borderRadius: '12px',
      fontWeight: '600',
      fontSize: '1.25rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },

    // Footer
    mainFooter: {
      backgroundColor: '#2D3748',
      color: 'white',
      padding: '4rem 0 2rem 0',
    },
    footerContent: {
      display: 'grid',
      gridTemplateColumns: '1fr 2fr',
      gap: '4rem',
      marginBottom: '3rem',
    },
    footerBrand: {
      maxWidth: '400px',
    },
    footerBrandText: {
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '1.5rem',
    },
    footerBrandTextH3: {
      fontSize: '1.5rem',
      fontWeight: '700',
      margin: '0 0 0.5rem 0',
      lineHeight: 1.2,
      color: 'white',
    },
    footerTagline: {
      fontSize: '1rem',
      color: '#6FC13B',
      fontWeight: '500',
      margin: 0,
    },
    footerDescription: {
      color: '#CBD5E0',
      marginBottom: '2rem',
      lineHeight: 1.6,
      fontSize: '1rem',
    },
    socialLinks: {
      display: 'flex',
      gap: '1rem',
    },
    socialLink: {
      backgroundColor: 'transparent',
      border: '1px solid #4A5568',
      color: '#CBD5E0',
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: '1.25rem',
      transition: 'all 0.2s ease',
    },
    footerLinks: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '2rem',
    },
    linkGroup: {
      display: 'flex',
      flexDirection: 'column',
    },
    linkGroupH4: {
      fontSize: '1.125rem',
      fontWeight: '600',
      marginBottom: '1.5rem',
      color: 'white',
    },
    linkGroupButton: {
      background: 'none',
      border: 'none',
      color: '#CBD5E0',
      textAlign: 'left',
      padding: '0.5rem 0',
      cursor: 'pointer',
      transition: 'color 0.2s ease',
      fontSize: '1rem',
    },
    footerBottom: {
      borderTop: '1px solid #4A5568',
      paddingTop: '2rem',
    },
    footerLegal: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    legalLinks: {
      display: 'flex',
      gap: '2rem',
    },
    legalLinksButton: {
      background: 'none',
      border: 'none',
      color: '#CBD5E0',
      cursor: 'pointer',
      fontSize: '0.875rem',
    },
  };

  return (
    <div style={styles.landingPage}>
      {/* Navigation Header */}
      <nav style={styles.navHeader} role="navigation" aria-label="Main">
        <div style={styles.navContainer}>
          <div style={styles.navBrand} onClick={() => go('/')}>
            <div style={styles.brandLogoContainer}>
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
                <span style={styles.logoIcon}>🍳</span>
              </div>
              <div style={styles.brandText}>
                <h1 style={styles.brandName}>Kitchen Kahani</h1>
                <div style={styles.brandTagline}>Where Every Meal Tells a Story</div>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div style={styles.navActions}>
            <div style={styles.navLinks}>
              <button 
                style={styles.navLink} 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                How It Works
              </button>
              <button 
                style={styles.navLink} 
                onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Testimonials
              </button>
              <button 
                style={styles.navLink} 
                onClick={() => document.getElementById('chefs')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Our Chefs
              </button>
            </div>

            <div style={styles.navButtons}>
              <button style={{...styles.navLink, ...styles.signinBtn}} onClick={handleSignIn}>
                Sign In
              </button>
              <button style={{...styles.navButton, ...styles.primaryBtn}} onClick={handleFindMeal}>
                Get Started
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              style={styles.mobileToggle}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(s => !s)}
            >
              <span style={styles.hamburgerLine}></span>
              <span style={styles.hamburgerLine}></span>
              <span style={styles.hamburgerLine}></span>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div style={styles.mobileMenu}>
              <button style={styles.mobileNavLink} onClick={() => go('/signin')}>
                Sign In
              </button>
              <button style={styles.mobileNavLink} onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
                How It Works
              </button>
              <button style={styles.mobileNavLink} onClick={() => document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' })}>
                Testimonials
              </button>
              <button style={styles.mobileNavLink} onClick={() => document.getElementById('chefs')?.scrollIntoView({ behavior: 'smooth' })}>
                Our Chefs
              </button>
              <button style={styles.mobileNavButton} onClick={handleFindMeal}>
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.heroSection} aria-labelledby="hero-heading">
        <div style={styles.heroContainer}>
          <div style={styles.heroBadge}>
            <span style={styles.badgeIcon}>🌟</span>
            <span>Trusted by 10,000+ Food Lovers Across Pakistan</span>
          </div>

          <h1 id="hero-heading" style={styles.heroTitle}>
            Savor Authentic Homemade Meals,
            <span style={styles.heroHighlight}> Crafted with Love & Tradition</span>
          </h1>

          <p style={styles.heroDescription}>
            Discover the rich tapestry of home cooking through our network of passionate local chefs. 
            Each meal tells a unique story, preserving family recipes and culinary heritage while delivering 
            exceptional quality and unforgettable flavors to your doorstep.
          </p>

          <div style={styles.heroActions} role="group" aria-label="Primary actions">
            <button
              style={styles.btnPrimary}
              onClick={handleFindMeal}
            >
              <span style={styles.btnIcon} aria-hidden>🍽️</span>
              Sign Up To Discover Your Perfect Meal
            </button>

            <button
              style={styles.btnSecondary}
              onClick={handleJoinChef}
            >
              <span style={styles.btnIcon} aria-hidden>👨‍🍳</span>
              Join As A Chef
            </button>
          </div>

          {/* Hero Stats */}
          <div style={styles.heroStats}>
            <div style={styles.heroStat}>
              <div style={styles.heroStatNumber}>500+</div>
              <div style={styles.heroStatLabel}>Expert Home Chefs</div>
            </div>
            <div style={styles.heroStat}>
              <div style={styles.heroStatNumber}>50+</div>
              <div style={styles.heroStatLabel}>Cities Nationwide</div>
            </div>
            <div style={styles.heroStat}>
              <div style={styles.heroStatNumber}>4.9★</div>
              <div style={styles.heroStatLabel}>Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <div style={styles.container}>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>10K+</div>
              <div style={styles.statLabel}>Satisfied Families</div>
              <div style={styles.statDescription}>Enjoying homemade meals daily across the country</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>100K+</div>
              <div style={styles.statLabel}>Meals Served</div>
              <div style={styles.statDescription}>Preserving culinary traditions one plate at a time</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>95%</div>
              <div style={styles.statLabel}>Chef Retention</div>
              <div style={styles.statDescription}>Building lasting partnerships with our culinary artists</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>24/7</div>
              <div style={styles.statLabel}>Support</div>
              <div style={styles.statDescription}>Dedicated customer care for your dining experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={styles.featuresSection} id="how-it-works">
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Experience Culinary Excellence</h2>
            <p style={styles.sectionSubtitle}>
              Our seamless process connects you with authentic home chefs while preserving the artistry of traditional cooking
            </p>
          </div>

          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureNumber}>01</div>
              <div style={styles.featureIcon}>🎯</div>
              <h3 style={styles.featureCardH3}>Personalized Matching</h3>
              <p style={styles.featureCardP}>
                Share your culinary preferences and dietary requirements. Our intelligent system matches you with chefs 
                who specialize in cuisines that resonate with your palate and lifestyle.
              </p>
              <ul style={styles.featureBenefits}>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Customized chef recommendations</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Dietary preference alignment</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Health-conscious meal planning</li>
              </ul>
            </div>

            <div style={styles.featureCard}>
              <div style={styles.featureNumber}>02</div>
              <div style={styles.featureIcon}>👨‍🍳</div>
              <h3 style={styles.featureCardH3}>Chef Discovery</h3>
              <p style={styles.featureCardP}>
                Explore our curated network of home chefs, each with unique culinary backgrounds and family recipes 
                passed down through generations. Read their stories and discover their specialties.
              </p>
              <ul style={styles.featureBenefits}>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Verified culinary expertise</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Authentic family recipes</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Transparent chef ratings</li>
              </ul>
            </div>

            <div style={styles.featureCard}>
              <div style={styles.featureNumber}>03</div>
              <div style={styles.featureIcon}>📦</div>
              <h3 style={styles.featureCardH3}>Premium Delivery</h3>
              <p style={styles.featureCardP}>
                Experience restaurant-quality delivery with our temperature-controlled packaging that ensures 
                every meal arrives fresh, flavorful, and ready to enjoy, just as the chef intended.
              </p>
              <ul style={styles.featureBenefits}>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Temperature-controlled packaging</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Eco-friendly containers</li>
                <li style={{...styles.featureBenefitsLi, '::before': { content: '"✓"', color: '#6FC13B', fontWeight: 'bold', position: 'absolute', left: 0 }}}>Flexible delivery scheduling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Chefs Section */}
      <section style={styles.chefsSection} id="chefs">
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Meet Our Culinary Storytellers</h2>
            <p style={styles.sectionSubtitle}>
              Each chef brings generations of family recipes and personal culinary journeys to your table
            </p>
          </div>

          <div style={styles.chefsGrid}>
            <div style={styles.chefCard}>
              <div style={styles.chefAvatar}>👩‍🍳</div>
              <div style={styles.chefInfo}>
                <h4 style={styles.chefInfoH4}>Chef Ananya Sharma</h4>
                <p style={styles.chefSpecialty}>Cuisine Specialist</p>
                <div style={styles.chefRating}>⭐ 4.9 • 8 years culinary heritage</div>
                <p style={styles.chefStory}>
                  "My grandmother's recipes from Punjab, perfected over three generations and adapted for modern health-conscious families."
                </p>
                <div style={styles.chefSpecialties}>
                  <span style={styles.specialtyTag}>Butter Chicken</span>
                  <span style={styles.specialtyTag}>Dal Makhani</span>
                  <span style={styles.specialtyTag}>Rogan Josh</span>
                </div>
              </div>
            </div>

            <div style={styles.chefCard}>
              <div style={styles.chefAvatar}>👨‍🍳</div>
              <div style={styles.chefInfo}>
                <h4 style={styles.chefInfoH4}>Chef Rajesh Kumar</h4>
                <p style={styles.chefSpecialty}>South Indian Tradition Bearer</p>
                <div style={styles.chefRating}>⭐ 4.8 • 12 years authentic experience</div>
                <p style={styles.chefStory}>
                  "Bringing the authentic flavors of Chennai to your home, preserving the delicate balance of spices and traditional cooking methods."
                </p>
                <div style={styles.chefSpecialties}>
                  <span style={styles.specialtyTag}>Masala Dosa</span>
                  <span style={styles.specialtyTag}>Chettinad Chicken</span>
                  <span style={styles.specialtyTag}>Filter Coffee</span>
                </div>
              </div>
            </div>

            <div style={styles.chefCard}>
              <div style={styles.chefAvatar}>👩‍🍳</div>
              <div style={styles.chefInfo}>
                <h4 style={styles.chefInfoH4}>Chef Maria Fernandes</h4>
                <p style={styles.chefSpecialty}>Goan Culinary Heritage</p>
                <div style={styles.chefRating}>⭐ 4.7 • 15 years family tradition</div>
                <p style={styles.chefStory}>
                  "Traditional Goan Catholic recipes passed down through my family, capturing the perfect blend of Portuguese and Indian influences."
                </p>
                <div style={styles.chefSpecialties}>
                  <span style={styles.specialtyTag}>Fish Curry</span>
                  <span style={styles.specialtyTag}>Sorpotel</span>
                  <span style={styles.specialtyTag}>Bebinca</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={styles.testimonialsSection} id="testimonials">
        <div style={styles.container}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Voices from Our Community</h2>
            <p style={styles.sectionSubtitle}>
              Discover how Kitchen Kahani is transforming dining experiences and preserving culinary heritage
            </p>
          </div>

          <div style={styles.testimonialsGrid}>
            <div style={styles.testimonialCard}>
              <div style={styles.testimonialContent}>
                <div style={styles.quoteIcon}>❝</div>
                <p style={styles.testimonialContentP}>
                  "Kitchen Kahani has revolutionized our family dinners. Chef Ananya's meals taste exactly like my mother's cooking. 
                  The authenticity and love in every bite is truly remarkable. We've been loyal customers for over a year!"
                </p>
                <div style={styles.testimonialAuthor}>
                  <div style={styles.authorAvatar}>👩‍💼</div>
                  <div style={styles.authorInfo}>
                    <strong style={styles.authorInfoStrong}>Priya Mehta</strong>
                    <span style={styles.authorInfoSpan}>Software Engineer, Hyderabad</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.testimonialCard}>
              <div style={styles.testimonialContent}>
                <div style={styles.quoteIcon}>❝</div>
                <p style={styles.testimonialContentP}>
                  "As a home chef, Kitchen Kahani has given me the platform to share my family's culinary legacy while earning 
                  a sustainable income. The support and community here have been life-changing for my small business."
                </p>
                <div style={styles.testimonialAuthor}>
                  <div style={styles.authorAvatar}>👨‍🍳</div>
                  <div style={styles.authorInfo}>
                    <strong style={styles.authorInfoStrong}>Rajesh Nair</strong>
                    <span style={styles.authorInfoSpan}>Home Chef, Karachi</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={styles.testimonialCard}>
              <div style={styles.testimonialContent}>
                <div style={styles.quoteIcon}>❝</div>
                <p style={styles.testimonialContentP}>
                  "Living with specific dietary requirements made finding good food challenging. Kitchen Kahani connected me 
                  with chefs who understand gluten-free cooking while maintaining authentic flavors. It's been transformative!"
                </p>
                <div style={styles.testimonialAuthor}>
                  <div style={styles.authorAvatar}>👨‍🎓</div>
                  <div style={styles.authorInfo}>
                    <strong style={styles.authorInfoStrong}>Arjun Kapoor</strong>
                    <span style={styles.authorInfoSpan}>University Student, Lahore</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.ctaSection}>
        <div style={styles.container}>
          <div style={styles.ctaContent}>
            <div style={styles.ctaText}>
              <h2 style={styles.ctaTextH2}>Begin Your Culinary Journey</h2>
              <p style={styles.ctaTextP}>
                Join thousands who have rediscovered the joy of authentic homemade meals. 
                Experience the perfect blend of tradition, flavor, and convenience.
              </p>
              
              <div style={styles.ctaBenefits}>
                <div style={styles.ctaBenefit}>
                  <div style={styles.ctaBenefitIcon}>🏆</div>
                  <div style={styles.ctaBenefitText}>Premium Quality Ingredients</div>
                </div>
                <div style={styles.ctaBenefit}>
                  <div style={styles.ctaBenefitIcon}>🌱</div>
                  <div style={styles.ctaBenefitText}>Eco-Friendly Packaging</div>
                </div>
                <div style={styles.ctaBenefit}>
                  <div style={styles.ctaBenefitIcon}>💫</div>
                  <div style={styles.ctaBenefitText}>Flexible Subscription Plans</div>
                </div>
              </div>
            </div>

          
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.mainFooter}>
        <div style={styles.container}>
          <div style={styles.footerContent}>
            <div style={styles.footerBrand}>
              <div style={styles.footerBrandText}>
                <h3 style={styles.footerBrandTextH3}>Kitchen Kahani</h3>
                <p style={styles.footerTagline}>Where Every Meal Tells a Story</p>
              </div>
              <p style={styles.footerDescription}>
                Preserving Pakistan's rich culinary heritage by connecting food lovers with passionate home chefs. 
                Experience authentic homemade meals that tell stories of tradition, culture, and family.
              </p>
              
            
            </div>

            <div style={styles.footerLinks}>
              <div style={styles.linkGroup}>
                <h4 style={styles.linkGroupH4}>For Food Lovers</h4>
                <button style={styles.linkGroupButton} onClick={handleFindMeal}>Explore Meals</button>
                <button style={styles.linkGroupButton} onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>How It Works</button>
                <button style={styles.linkGroupButton} onClick={() => document.getElementById('chefs')?.scrollIntoView({ behavior: 'smooth' })}>Meet Our Chefs</button>
                <button style={styles.linkGroupButton}>Meal Plans</button>
              </div>

              <div style={styles.linkGroup}>
                <h4 style={styles.linkGroupH4}>For Chefs</h4>
                <button style={styles.linkGroupButton} onClick={handleJoinChef}>Join Our Network</button>
                <button style={styles.linkGroupButton}>Chef Resources</button>
                <button style={styles.linkGroupButton}>Success Stories</button>
                <button style={styles.linkGroupButton}>Community Forum</button>
              </div>

              <div style={styles.linkGroup}>
                <h4 style={styles.linkGroupH4}>Company</h4>
                <button style={styles.linkGroupButton}>Our Story</button>
                <button style={styles.linkGroupButton}>Press & Media</button>
                <button style={styles.linkGroupButton}>Careers</button>
                <button style={styles.linkGroupButton}>Contact Us</button>
              </div>

              <div style={styles.linkGroup}>
                <h4 style={styles.linkGroupH4}>Support</h4>
                <button style={styles.linkGroupButton}>Help Center</button>
                <button style={styles.linkGroupButton}>FAQs</button>
                <button style={styles.linkGroupButton}>Delivery Areas</button>
                <button style={styles.linkGroupButton}>Customer Care</button>
              </div>
            </div>
          </div>

          <div style={styles.footerBottom}>
            <div style={styles.footerLegal}>
              <p>&copy; {new Date().getFullYear()} Kitchen Kahani. All rights reserved.</p>
              <div style={styles.legalLinks}>
                <button style={styles.legalLinksButton}>Privacy Policy</button>
                <button style={styles.legalLinksButton}>Terms of Service</button>
                <button style={styles.legalLinksButton}>Cookie Policy</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}