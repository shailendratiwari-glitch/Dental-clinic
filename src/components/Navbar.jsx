import { useState, useEffect } from 'react'
import { FaTooth, FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [menuOpen])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Consult', href: '#consult' },
  ]

  const styles = {
    navbar: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      backgroundColor: scrolled ? '#ffffff' : 'rgba(255,255,255,0.95)',
      boxShadow: scrolled
        ? '0 2px 20px rgba(26,111,196,0.2)'
        : '0 1px 10px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease',
      padding: '0 40px',
      height: '70px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    // ── Logo ──────────────────────────────────────────────
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      textDecoration: 'none',
      color: '#1a6fc4',
      fontWeight: '800',
      fontSize: '1.4rem',
      zIndex: 1001,
    },
    logoIcon: {
      fontSize: '1.6rem',
      color: '#1a6fc4',
    },

    // ── Desktop nav list ──────────────────────────────────
    desktopNav: {
      display: 'flex',
      listStyle: 'none',
      gap: '35px',
      alignItems: 'center',
      margin: 0,
      padding: 0,
    },
    link: {
      textDecoration: 'none',
      color: '#111111',
      fontWeight: '500',
      fontSize: '1rem',
      transition: 'color 0.3s',
      cursor: 'pointer',
      position: 'relative',
    },
    ctaBtn: {
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      padding: '10px 22px',
      borderRadius: '25px',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '0.95rem',
      transition: 'background-color 0.3s, transform 0.2s',
      border: 'none',
      cursor: 'pointer',
      display: 'inline-block',
    },

    // ── Hamburger ─────────────────────────────────────────
    hamburger: {
      display: 'none',           // shown via media query class
      fontSize: '1.4rem',
      color: '#1a6fc4',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      zIndex: 1100,
      padding: '6px',
      borderRadius: '8px',
      transition: 'background 0.2s',
    },

    // ── Overlay ───────────────────────────────────────────
    overlay: {
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0,0,0,0.45)',
      zIndex: 1050,
      opacity: menuOpen ? 1 : 0,
      pointerEvents: menuOpen ? 'all' : 'none',
      transition: 'opacity 0.3s ease',
    },

    // ── Sidebar ───────────────────────────────────────────
    sidebar: {
      position: 'fixed',
      top: 0,
      right: menuOpen ? '0' : '-280px',
      width: '270px',
      height: '100vh',
      backgroundColor: '#ffffff',
      boxShadow: '-6px 0 30px rgba(26,111,196,0.15)',
      transition: 'right 0.35s cubic-bezier(0.4,0,0.2,1)',
      zIndex: 1200,
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      overflowY: 'auto',
    },
    sidebarHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 24px',
      borderBottom: '1px solid #e8f4fd',
      backgroundColor: '#f5f9ff',
    },
    sidebarLogo: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      textDecoration: 'none',
      color: '#1a6fc4',
      fontWeight: '800',
      fontSize: '1.2rem',
    },
    closeBtn: {
      background: '#e8f4fd',
      border: 'none',
      borderRadius: '8px',
      width: '34px',
      height: '34px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      color: '#1a6fc4',
      fontSize: '1.1rem',
      transition: 'background 0.2s',
    },
    sidebarNav: {
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 16px',
      gap: '6px',
      flex: 1,
    },
    sidebarLink: {
      textDecoration: 'none',
      color: '#111111',
      fontWeight: '600',
      fontSize: '1rem',
      padding: '13px 16px',
      borderRadius: '12px',
      transition: 'background 0.2s, color 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    sidebarDivider: {
      height: '1px',
      backgroundColor: '#e8f4fd',
      margin: '10px 16px',
    },
    sidebarCta: {
      margin: '10px 16px 30px',
      padding: '14px',
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      borderRadius: '14px',
      textDecoration: 'none',
      fontWeight: '700',
      fontSize: '1rem',
      textAlign: 'center',
      display: 'block',
      transition: 'background 0.3s',
    },
    sidebarBadge: {
      padding: '16px',
      margin: '0 16px 20px',
      backgroundColor: '#e8f4fd',
      borderRadius: '14px',
      textAlign: 'center',
    },
    badgeText: {
      fontSize: '0.8rem',
      color: '#1a6fc4',
      fontWeight: '600',
    },
  }

  const linkIcons = ['🏠', '👨‍⚕️', '🦷', '📅']

  return (
    <>
      {/* ── Top Navbar ── */}
      <nav style={styles.navbar} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Logo */}
        <a href="#home" style={styles.logo} className="logo">
          <FaTooth style={styles.logoIcon} />
          BrightSmile
        </a>

        {/* Desktop Nav (hidden on mobile via CSS class) */}
        <ul style={styles.desktopNav} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.label} style={{ listStyle: 'none' }}>
              <a
                href={link.href}
                style={styles.link}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#1a6fc4')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#111111')}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li style={{ listStyle: 'none' }}>
            <a
              href="#consult"
              style={styles.ctaBtn}
              className="cta-btn"
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0d4a8a'
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1a6fc4'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Book Now
            </a>
          </li>
        </ul>

        {/* Hamburger (shown on mobile via CSS class) */}
        <button
          style={styles.hamburger}
          className="hamburger-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation"
        >
          <FaBars />
        </button>
      </nav>

      {/* ── Dark Overlay ── */}
      <div
        style={styles.overlay}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Sidebar ── */}
      <aside style={styles.sidebar} aria-label="Mobile navigation">

        {/* Sidebar Header */}
        <div style={styles.sidebarHeader}>
          <a
            href="#home"
            style={styles.sidebarLogo}
            className="logo"
            onClick={() => setMenuOpen(false)}
          >
            <FaTooth style={{ fontSize: '1.3rem' }} />
            BrightSmile
          </a>
          <button
            style={styles.closeBtn}
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = '#1a6fc4') &
              (e.currentTarget.style.color = '#fff')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = '#e8f4fd') &
              (e.currentTarget.style.color = '#1a6fc4')
            }
          >
            <FaTimes />
          </button>
        </div>

        {/* Nav Links */}
        <nav style={styles.sidebarNav}>
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              style={styles.sidebarLink}
              onClick={() => setMenuOpen(false)}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e8f4fd'
                e.currentTarget.style.color = '#1a6fc4'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.color = '#111111'
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{linkIcons[index]}</span>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Divider */}
        <div style={styles.sidebarDivider} />

        {/* Info Badge */}
        <div style={styles.sidebarBadge}>
          <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>📞</div>
          <div style={styles.badgeText}>Need help? Call us</div>
          <div
            style={{
              color: '#1a6fc4',
              fontWeight: '800',
              fontSize: '1rem',
              marginTop: '4px',
            }}
          >
            +1 (234) 567-8900
          </div>
        </div>

        {/* CTA Button */}
        <a
          href="#consult"
          style={styles.sidebarCta}
          onClick={() => setMenuOpen(false)}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = '#0d4a8a')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = '#1a6fc4')
          }
        >
          📅 Book Appointment
        </a>
      </aside>
    </>
  )
}

export default Navbar