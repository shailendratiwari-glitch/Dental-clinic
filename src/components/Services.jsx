import React from 'react'
import {
  FaTooth,
  FaSmile,
  FaBolt,
  FaShieldAlt,
  FaMicroscope,
  FaBaby,
} from 'react-icons/fa'

const Services = () => {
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
    section: { backgroundColor: '#f5f9ff' },
    inner: {},
    header: { textAlign: 'center', marginBottom: '55px' },
    sectionLabel: {
      color: 'var(--primary-blue)',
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
    grid: { display: 'grid', gap: '25px' },
    card: (color) => ({
      backgroundColor: '#ffffff',
      borderRadius: '20px',
      padding: '35px 28px',
      cursor: 'default',
      transition: 'none',
      boxShadow: '0 5px 20px rgba(0,0,0,0.07)',
      transform: 'none',
      border: '2px solid #e8f4fd',
    }),
    iconWrapper: (color) => ({
      width: '60px',
      height: '60px',
      backgroundColor: '#e8f4fd',
      borderRadius: '15px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px',
      fontSize: '1.5rem',
      color: color,
    }),
    cardTitle: () => ({
      fontSize: '1.15rem',
      fontWeight: '700',
      color: '#111111',
      marginBottom: '10px',
    }),
    cardDesc: () => ({
      fontSize: '0.9rem',
      color: '#555555',
      lineHeight: '1.7',
      marginBottom: '18px',
    }),
    /* Removed learnMore block — static cards without CTA text */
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
              style={styles.card(service.color)}
            >
              <div style={styles.iconWrapper(service.color)}>
                {service.icon}
              </div>
              <h3 style={styles.cardTitle()}>{service.title}</h3>
              <p style={styles.cardDesc()}>{service.desc}</p>
              {/* Learn More removed per request */}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
