import { FaTooth, FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const styles = {
    footer: {
      backgroundColor: '#0a1628',
      color: '#ffffff',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '40px',
      paddingBottom: '50px',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      color: '#4da6e8',
      fontWeight: '800',
      fontSize: '1.4rem',
      marginBottom: '15px',
      textDecoration: 'none',
    },
    logoIcon: { fontSize: '1.5rem' },
    tagline: {
      color: 'var(--footer-faint)',
      fontSize: '0.9rem',
      lineHeight: '1.7',
      marginBottom: '20px',
    },
    socials: {
      display: 'flex',
      gap: '12px',
    },
    socialBtn: {
      width: '40px',
      height: '40px',
      backgroundColor: '#1a6fc4',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#ffffff',
      fontSize: '1rem',
      cursor: 'pointer',
      textDecoration: 'none',
      transition: 'background-color 0.3s, transform 0.2s',
    },
    colTitle: {
      fontWeight: '700',
      fontSize: '1rem',
      color: '#ffffff',
      marginBottom: '20px',
      position: 'relative',
      paddingBottom: '10px',
    },
    titleLine: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '35px',
      height: '3px',
      backgroundColor: '#1a6fc4',
      borderRadius: '2px',
    },
    linkList: { listStyle: 'none' },
    link: {
      display: 'block',
      color: '#94a3b8',
      textDecoration: 'none',
      fontSize: '0.9rem',
      marginBottom: '12px',
      transition: 'color 0.3s, paddingLeft 0.3s',
      cursor: 'pointer',
    },
    contactRow: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '15px',
    },
    contactIcon: {
      color: '#1a6fc4',
      fontSize: '1rem',
      marginTop: '2px',
      flexShrink: 0,
    },
    contactText: {
      color: 'var(--footer-faint)',
      fontSize: '0.9rem',
      lineHeight: '1.6',
    },
    bottom: {
      borderTop: '1px solid #1e293b',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px',
    },
    copyright: {
      color: 'var(--footer-faint)',
      fontSize: '0.85rem',
    },
    bottomLinks: {
      display: 'flex',
      gap: '20px',
    },
    bottomLink: {
      color: 'var(--footer-faint)',
      fontSize: '0.85rem',
      textDecoration: 'none',
      transition: 'color 0.3s',
    },
    scrollBtn: {
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      width: '48px',
      height: '48px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      border: 'none',
      fontSize: '1.1rem',
      boxShadow: '0 5px 20px rgba(26,111,196,0.4)',
      transition: 'all 0.3s',
      zIndex: 999,
    },
  }

  const quickLinks = ['Home', 'About Us', 'Services', 'Consultation', 'Blog', 'Contact']
  const services = ['General Dentistry', 'Teeth Whitening', 'Dental Implants', 'Orthodontics', 'Root Canal', 'Pediatric Dentistry']
  const socials = [
    { icon: <FaFacebook />, href: '#' },
    { icon: <FaInstagram />, href: '#' },
    { icon: <FaTwitter />, href: '#' },
    { icon: <FaYoutube />, href: '#' },
  ]

  return (
    <>
      <footer style={styles.footer} className="site-footer">
        <div style={styles.grid} className="footer-grid">
          {/* Brand */}
          <div>
            <a href="#home" style={styles.logo}>
              <FaTooth style={styles.logoIcon} />
              BrightSmile
            </a>
            <p style={styles.tagline}>
              Your trusted dental partner for over 15 years. We are committed
              to providing excellent dental care with a gentle touch.
            </p>
            <div style={styles.socials} className="footer-socials">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  style={styles.socialBtn}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#4da6e8'
                    e.currentTarget.style.transform = 'scale(1.1)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#1a6fc4'
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={styles.colTitle}>
              Quick Links
              <span style={styles.titleLine}></span>
            </h4>
            <ul style={styles.linkList}>
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    style={styles.link}
                    onMouseEnter={(e) => {
                          e.target.style.color = 'var(--accent-blue)'
                          e.target.style.paddingLeft = '8px'
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.color = 'var(--footer-faint)'
                          e.target.style.paddingLeft = '0'
                        }}
                  >
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={styles.colTitle}>
              Our Services
              <span style={styles.titleLine}></span>
            </h4>
            <ul style={styles.linkList}>
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    style={styles.link}
                    onMouseEnter={(e) => {
                      e.target.style.color = 'var(--accent-blue)'
                      e.target.style.paddingLeft = '8px'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'var(--footer-faint)'
                      e.target.style.paddingLeft = '0'
                    }}
                  >
                    → {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={styles.colTitle}>
              Contact Us
              <span style={styles.titleLine}></span>
            </h4>
            <div style={styles.contactRow}>
              <FaMapMarkerAlt style={styles.contactIcon} />
              <span style={styles.contactText}>
                123 Dental Street, Health City
                <br />
                New York, NY 10001
              </span>
            </div>
            <div style={styles.contactRow}>
              <FaPhoneAlt style={styles.contactIcon} />
              <span style={styles.contactText}>
                +1 (234) 567-8900
                <br />
                +1 (234) 567-8901
              </span>
            </div>
            <div style={styles.contactRow}>
              <FaEnvelope style={styles.contactIcon} />
              <span style={styles.contactText}>
                info@brightsmile.com
                <br />
                appointments@brightsmile.com
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={styles.bottom} className="footer-bottom">
          <p style={styles.copyright}>
            © 2024 BrightSmile Dental Clinic. All rights reserved.
          </p>
          <div style={styles.bottomLinks}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((l) => (
              <a
                key={l}
                href="#"
                style={styles.bottomLink}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent-blue)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--footer-faint)')}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* Scroll to Top */}
      <button
        style={styles.scrollBtn}
        className="scroll-top-btn"
        onClick={scrollToTop}
        title="Back to top"
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#0d4a8a'
          e.currentTarget.style.transform = 'scale(1.1)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#1a6fc4'
          e.currentTarget.style.transform = 'scale(1)'
        }}
      >
        <FaArrowUp />
      </button>
    </>
  )
}

export default Footer