import { FaArrowRight, FaPhoneAlt, FaStar } from 'react-icons/fa'

const Home = () => {
  const styles = {
    section: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ffffff 0%, #e8f4fd 50%, #ffffff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '60px',
      flexWrap: 'wrap',
    },
    content: {
      maxWidth: '580px',
      flex: '1 1 400px',
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#e8f4fd',
      color: '#1a6fc4',
      padding: '8px 18px',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: '600',
      marginBottom: '20px',
      border: '1px solid #4da6e8',
    },
    heading: {
      fontSize: 'clamp(2rem, 5vw, 3.2rem)',
      fontWeight: '800',
      color: '#111111',
      lineHeight: '1.2',
      marginBottom: '20px',
    },
    highlight: {
      color: '#1a6fc4',
    },
    subText: {
      fontSize: '1.05rem',
      color: '#555555',
      marginBottom: '35px',
      lineHeight: '1.8',
    },
    btnGroup: {
      display: 'flex',
      gap: '15px',
      flexWrap: 'wrap',
      marginBottom: '40px',
    },
    primaryBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      padding: '14px 28px',
      borderRadius: '30px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      transition: 'all 0.3s',
      border: 'none',
      cursor: 'pointer',
    },
    secondaryBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: 'transparent',
      color: '#1a6fc4',
      padding: '14px 28px',
      borderRadius: '30px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      border: '2px solid #1a6fc4',
      transition: 'all 0.3s',
      cursor: 'pointer',
    },
    stats: {
      display: 'flex',
      gap: '30px',
      flexWrap: 'wrap',
    },
    statItem: {
      textAlign: 'center',
    },
    statNumber: {
      fontSize: '1.8rem',
      fontWeight: '800',
      color: '#1a6fc4',
      display: 'block',
    },
    statLabel: {
      fontSize: '0.85rem',
      color: '#555555',
      fontWeight: '500',
    },
    imageBox: {
      flex: '1 1 300px',
      maxWidth: '450px',
      position: 'relative',
    },
    imageWrapper: {
      backgroundColor: '#e8f4fd',
      borderRadius: '30px',
      padding: '30px',
      textAlign: 'center',
      position: 'relative',
      boxShadow: '0 20px 60px rgba(26,111,196,0.15)',
    },
    floatCard: {
      position: 'absolute',
      backgroundColor: '#ffffff',
      borderRadius: '15px',
      padding: '12px 18px',
      boxShadow: '0 8px 25px rgba(0,0,0,0.12)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    emoji: {
      fontSize: '4rem',
      display: 'block',
      marginBottom: '10px',
    },
    doctorImage: {
      fontSize: '8rem',
      lineHeight: '1',
    },
  }

  return (
    <div className="hero-section section-wrapper section-padding" style={styles.section}>
      {/* Left Content */}
      <div style={styles.content} className="hero-content">
        <div style={styles.badge}>
          <FaStar style={{ color: '#f59e0b' }} />
          Rated #1 Dental Clinic 2024
        </div>

        <h1 style={styles.heading}>
          Your Perfect <span style={styles.highlight}>Smile</span> Starts
          <br /> Right Here
        </h1>

        <p style={styles.subText}>
          Experience world-class dental care with our team of expert dentists.
          We use the latest technology to ensure your comfort and give you the
          smile you've always dreamed of.
        </p>

        <div style={styles.btnGroup} className="hero-btn-group">
          <a
            href="#consult"
            style={styles.primaryBtn}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = '#0d4a8a')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = '#1a6fc4')
            }
          >
            Book Appointment <FaArrowRight />
          </a>
          <a
            href="tel:+1234567890"
            style={styles.secondaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#1a6fc4'
              e.currentTarget.style.color = '#ffffff'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent'
              e.currentTarget.style.color = '#1a6fc4'
            }}
          >
            <FaPhoneAlt /> Call Us Now
          </a>
        </div>

        <div style={styles.stats} className="hero-stats">
          {[
            { number: '5000+', label: 'Happy Patients' },
            { number: '15+', label: 'Years Experience' },
            { number: '20+', label: 'Expert Dentists' },
            { number: '98%', label: 'Success Rate' },
          ].map((stat) => (
            <div key={stat.label} style={styles.statItem} className="hero-stat">
              <span style={styles.statNumber}>{stat.number}</span>
              <span style={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Image Box */}
      <div style={styles.imageBox} className="hero-image-box">
        <div style={styles.imageWrapper} className="hero-image-wrapper">
          <div style={styles.doctorImage}>🦷</div>
          <p style={{ color: '#1a6fc4', fontWeight: '600', marginTop: '15px' }}>
            Advanced Dental Technology
          </p>
          <p style={{ color: '#555', fontSize: '0.9rem', marginTop: '8px' }}>
            Painless & Modern Treatment
          </p>

          {/* Float Cards */}
          <div
            className="hero-float-card top-right"
            style={styles.floatCard}
          >
            <span style={{ fontSize: '1.5rem' }}>⭐</span>
            <div>
              <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>
                4.9 / 5.0
              </div>
              <div style={{ fontSize: '0.75rem', color: '#555' }}>
                Patient Rating
              </div>
            </div>
          </div>

          <div
            className="hero-float-card bottom-left"
            style={styles.floatCard}
          >
            <span style={{ fontSize: '1.5rem' }}>✅</span>
            <div>
              <div style={{ fontWeight: '700', fontSize: '0.85rem' }}>
                ISO Certified
              </div>
              <div style={{ fontSize: '0.75rem', color: '#555' }}>
                Clinic Standards
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
