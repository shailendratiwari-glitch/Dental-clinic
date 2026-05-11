import { FaCheckCircle, FaAward, FaUserMd, FaHeart } from 'react-icons/fa'

const About = () => {
  const styles = {
    section: {
      backgroundColor: '#ffffff',
    },
    grid: {
      display: 'grid',
      gap: '60px',
      alignItems: 'center',
    },
    imageBox: {
      backgroundColor: '#e8f4fd',
      borderRadius: '30px',
      padding: '50px 40px',
      textAlign: 'center',
      position: 'relative',
      boxShadow: '0 15px 40px rgba(26,111,196,0.1)',
    },
    bigEmoji: {
      fontSize: '6rem',
      display: 'block',
      marginBottom: '20px',
    },
    imageLabel: {
      color: '#1a6fc4',
      fontWeight: '700',
      fontSize: '1.1rem',
    },
    tag: {
      position: 'absolute',
      top: '-15px',
      right: '-15px',
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      padding: '10px 18px',
      borderRadius: '20px',
      fontSize: '0.8rem',
      fontWeight: '700',
    },
    sectionLabel: {
      color: '#1a6fc4',
      fontWeight: '700',
      fontSize: '0.9rem',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      marginBottom: '12px',
    },
    heading: {
      fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
      fontWeight: '800',
      color: '#111111',
      marginBottom: '16px',
      lineHeight: '1.3',
    },
    description: {
      color: '#555555',
      fontSize: '1rem',
      lineHeight: '1.8',
      marginBottom: '25px',
    },
    checkList: {
      listStyle: 'none',
      marginBottom: '30px',
    },
    checkItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '12px',
      color: '#111111',
      fontSize: '0.95rem',
      fontWeight: '500',
    },
    checkIcon: {
      color: '#1a6fc4',
      fontSize: '1.1rem',
      flexShrink: 0,
    },
    valueCards: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px',
      marginTop: '10px',
    },
    valueCard: {
      backgroundColor: '#e8f4fd',
      borderRadius: '15px',
      padding: '18px',
      textAlign: 'center',
    },
    valueIcon: {
      fontSize: '1.8rem',
      color: '#1a6fc4',
      marginBottom: '8px',
    },
    valueTitle: {
      fontWeight: '700',
      fontSize: '0.9rem',
      color: '#111',
    },
    valueSub: {
      fontSize: '0.78rem',
      color: '#555',
      marginTop: '4px',
    },
  }

  const checks = [
    'State-of-the-art dental equipment',
    'Experienced & certified dentists',
    'Comfortable & hygienic environment',
    'Affordable treatment packages',
  ]

  const values = [
    { icon: <FaAward />, title: 'Award Winning', sub: 'Best Clinic 2023' },
    { icon: <FaUserMd />, title: 'Expert Team', sub: '20+ Specialists' },
    { icon: <FaHeart />, title: 'Patient Care', sub: 'Always First' },
    { icon: <FaCheckCircle />, title: 'ISO Certified', sub: 'Quality Assured' },
  ]

  return (
    <div className="about-section section-wrapper section-padding" style={styles.section}>
      <div className="about-grid" style={styles.grid}>
        {/* Left Image */}
        <div className="about-image-box" style={styles.imageBox}>
          <span style={styles.bigEmoji}>👨‍⚕️</span>
          <p style={styles.imageLabel}>Dr. Michael Smith</p>
          <p style={{ color: '#555', fontSize: '0.9rem', marginTop: '5px' }}>
            Chief Dental Officer
          </p>
          <div style={styles.tag}>15+ Years Exp.</div>
        </div>

        {/* Right Content */}
        <div>
          <p style={styles.sectionLabel}>About Us</p>
          <h2 style={styles.heading}>
            Dedicated to Your
            <span style={{ color: '#1a6fc4' }}> Oral Health</span>
          </h2>
          <p style={styles.description}>
            At BrightSmile Dental Clinic, we believe everyone deserves a
            healthy, beautiful smile. Our team of experienced professionals
            is committed to providing personalized care using the latest
            dental technology in a warm, welcoming environment.
          </p>

          <ul style={styles.checkList}>
            {checks.map((item) => (
              <li key={item} style={styles.checkItem}>
                <FaCheckCircle style={styles.checkIcon} />
                {item}
              </li>
            ))}
          </ul>

          <div className="about-values" style={styles.valueCards}>
            {values.map((v) => (
              <div key={v.title} style={styles.valueCard}>
                <div style={styles.valueIcon}>{v.icon}</div>
                <div style={styles.valueTitle}>{v.title}</div>
                <div style={styles.valueSub}>{v.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About