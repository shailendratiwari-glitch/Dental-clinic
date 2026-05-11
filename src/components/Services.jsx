import { useState } from 'react'
import {
  FaTooth,
  FaSmile,
  FaBolt,
  FaShieldAlt,
  FaMicroscope,
  FaBaby,
  FaArrowRight,
} from 'react-icons/fa'

const Services = () => {
  const [hovered, setHovered] = useState(null)

  const services = [
    {
      icon: <FaTooth />,
      title: 'General Dentistry',
      desc: 'Comprehensive dental checkups, cleanings, and preventive care to maintain your oral health.',
      color: '#1a6fc4',
    },
    {
      icon: <FaSmile />,
      title: 'Teeth Whitening',
      desc: 'Professional whitening treatments for a brighter, more confident smile in just one visit.',
      color: '#0d4a8a',
    },
    {
      icon: <FaBolt />,
      title: 'Dental Implants',
      desc: 'Permanent tooth replacement solutions that look, feel, and function like natural teeth.',
      color: '#4da6e8',
    },
    {
      icon: <FaShieldAlt />,
      title: 'Orthodontics',
      desc: 'Braces and clear aligners to straighten teeth and correct bite issues effectively.',
      color: '#1a6fc4',
    },
    {
      icon: <FaMicroscope />,
      title: 'Root Canal',
      desc: 'Pain-free root canal treatments using modern techniques to save your natural tooth.',
      color: '#0d4a8a',
    },
    {
      icon: <FaBaby />,
      title: 'Pediatric Dentistry',
      desc: 'Gentle and fun dental care specially designed for children of all ages.',
      color: '#4da6e8',
    },
  ]

  const styles = {
    section: {
      backgroundColor: '#f5f9ff',
    },
    inner: {
    },
    header: {
      textAlign: 'center',
      marginBottom: '55px',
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
      marginBottom: '15px',
    },
    subText: {
      color: '#555555',
      fontSize: '1rem',
      maxWidth: '500px',
      margin: '0 auto',
      lineHeight: '1.7',
    },
    grid: {
      display: 'grid',
      gap: '25px',
    },
    card: (isHovered, color) => ({
      backgroundColor: isHovered ? color : '#ffffff',
      borderRadius: '20px',
      padding: '35px 28px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: isHovered
        ? `0 20px 50px rgba(26,111,196,0.25)`
        : '0 5px 20px rgba(0,0,0,0.07)',
      transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
      border: `2px solid ${isHovered ? color : '#e8f4fd'}`,
    }),
    iconWrapper: (isHovered, color) => ({
      width: '60px',
      height: '60px',
      backgroundColor: isHovered ? 'rgba(255,255,255,0.2)' : '#e8f4fd',
      borderRadius: '15px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px',
      fontSize: '1.5rem',
      color: isHovered ? '#ffffff' : color,
      transition: 'all 0.3s',
    }),
    cardTitle: (isHovered) => ({
      fontSize: '1.15rem',
      fontWeight: '700',
      color: isHovered ? '#ffffff' : '#111111',
      marginBottom: '10px',
      transition: 'color 0.3s',
    }),
    cardDesc: (isHovered) => ({
      fontSize: '0.9rem',
      color: isHovered ? 'rgba(255,255,255,0.85)' : '#555555',
      lineHeight: '1.7',
      marginBottom: '18px',
      transition: 'color 0.3s',
    }),
    learnMore: (isHovered) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      color: isHovered ? '#ffffff' : '#1a6fc4',
      fontWeight: '600',
      fontSize: '0.9rem',
      transition: 'color 0.3s',
    }),
  }

  return (
    <div className="services-section section-wrapper section-padding" style={styles.section}>
      <div className="services-inner" style={styles.inner}>
        <div style={styles.header}>
          <p style={styles.sectionLabel}>Our Services</p>
          <h2 style={styles.heading}>
            Comprehensive <span style={{ color: '#1a6fc4' }}>Dental Care</span>
          </h2>
          <p style={styles.subText}>
            We offer a full range of dental services to keep your smile healthy
            and beautiful at every stage of life.
          </p>
        </div>

        <div className="services-grid" style={styles.grid}>
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card"
              style={styles.card(hovered === index, service.color)}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={styles.iconWrapper(hovered === index, service.color)}>
                {service.icon}
              </div>
              <h3 style={styles.cardTitle(hovered === index)}>
                {service.title}
              </h3>
              <p style={styles.cardDesc(hovered === index)}>{service.desc}</p>
              <div style={styles.learnMore(hovered === index)}>
                Learn More <FaArrowRight style={{ fontSize: '0.8rem' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
