import { FaArrowRight, FaPhoneAlt, FaStar } from 'react-icons/fa'

// High-quality equal status doctor images (Updated DOC2 with a working, high-res portrait link)
const DOC1 = 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop';
const DOC2 = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop';

const Home = () => {
  const styles = {
    section: {
      minHeight: '100vh',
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
      backgroundColor: 'rgba(0, 120, 248, 0.08)',
      color: '#0078F8',
      padding: '6px 16px',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '600',
      marginBottom: '20px',
      border: '1px solid rgba(0, 120, 248, 0.15)',
      textTransform: 'uppercase',
      letterSpacing: '1px',
    },
    heading: {
      fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
      fontWeight: '700',
      color: '#111111',
      lineHeight: '1.2',
      marginBottom: '20px',
    },
    highlight: {
      color: '#0078F8',
    },
    subText: {
      fontSize: '1.05rem',
      color: '#444444',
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
      backgroundColor: '#0078F8',
      color: '#ffffff',
      padding: '14px 28px',
      borderRadius: '30px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      transition: 'all 0.3s ease',
      border: 'none',
      cursor: 'pointer',
      boxShadow: '0 10px 20px rgba(0, 120, 248, 0.15)',
    },
    secondaryBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: 'transparent',
      color: '#0078F8',
      padding: '14px 28px',
      borderRadius: '30px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '1rem',
      border: '2px solid #0078F8',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    stats: {
      display: 'flex',
      gap: '30px',
      flexWrap: 'wrap',
    },
    statItem: {
      textAlign: 'left',
    },
    statNumber: {
      fontSize: '1.8rem',
      fontWeight: '700',
      color: '#0078F8',
      display: 'block',
    },
    statLabel: {
      fontSize: '0.85rem',
      color: '#555555',
      fontWeight: '500',
    },
    /* ── Two Equal Primary Doctors Structural Layout ── */
    imageBox: {
      flex: '1 1 450px',
      maxWidth: '550px',
    },
    doctorsWrapper: {
      display: 'flex',
      gap: '20px',
      alignItems: 'center',
      justifyContent: 'center',
    },
    doctorFrame: {
      flex: '1',
      textAlign: 'center',
    },
    doctorImage: {
      width: '100%',
      height: '340px',
      objectFit: 'cover',
      borderRadius: '24px',
      boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)',
      backgroundColor: '#f9f9f9',
      display: 'block',
      marginBottom: '12px',
    },
    docName: {
      fontSize: '1.05rem',
      fontWeight: '600',
      color: '#111111',
    },
    docSubtitle: {
      fontSize: '0.85rem',
      color: '#0078F8',
      fontWeight: '500',
    }
  }

  return (
    <div className="hero-section premium-hero-bg section-wrapper section-padding" style={styles.section}>
      
      {/* Left Column Content */}
      <div style={styles.content} className="hero-content">
        <div style={styles.badge}>
          <FaStar style={{ color: '#f59e0b', marginRight: '2px' }} />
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
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0062cc';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#0078F8';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Book Appointment <FaArrowRight />
          </a>
          
          <a
            href="tel:+1234567890"
            style={styles.secondaryBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 120, 248, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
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

      {/* Right Column: Equal Weight Primary Doctors Panel */}
      <div style={styles.imageBox} className="hero-image-box">
        <div style={styles.doctorsWrapper}>
          
          {/* Doctor Column 1 */}
          <div style={styles.doctorFrame}>
            <img src={DOC1} alt="Dr. Alex Rivera" style={styles.doctorImage} />
            <div style={styles.docName}>Dr. Alex Rivera</div>
            <div style={styles.docSubtitle}>Cosmetic Dentist</div>
          </div>

          {/* Doctor Column 2 */}
          <div style={styles.doctorFrame}>
            <img src={DOC2} alt="Dr. Sarah Jenkins" style={styles.doctorImage} />
            <div style={styles.docName}>Dr. Sarah Jenkins</div>
            <div style={styles.docSubtitle}>Orthodontist</div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Home