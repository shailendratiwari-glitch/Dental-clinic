import { useState } from 'react'
import { FaCalendarAlt, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Consult = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', phone: '', email: '', service: '', date: '', message: '' })
  }

  const styles = {
    section: {
      backgroundColor: '#ffffff',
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
    grid: {
      display: 'grid',
      gap: '50px',
    },
    infoBox: {
      display: 'flex',
      flexDirection: 'column',
      gap: '25px',
    },
    infoCard: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '18px',
      padding: '22px',
      backgroundColor: '#f5f9ff',
      borderRadius: '15px',
      border: '1px solid #e8f4fd',
    },
    infoIcon: {
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      padding: '14px',
      borderRadius: '12px',
      fontSize: '1.1rem',
      flexShrink: 0,
    },
    infoTitle: {
      fontWeight: '700',
      color: '#111',
      marginBottom: '5px',
      fontSize: '1rem',
    },
    infoText: {
      color: '#555',
      fontSize: '0.9rem',
      lineHeight: '1.6',
    },
    hoursBox: {
      backgroundColor: '#1a6fc4',
      borderRadius: '20px',
      padding: '25px',
      color: '#ffffff',
    },
    hoursTitle: {
      fontWeight: '700',
      fontSize: '1.05rem',
      marginBottom: '15px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    hourRow: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '0.9rem',
      padding: '6px 0',
      borderBottom: '1px solid rgba(255,255,255,0.2)',
    },
    form: {
      backgroundColor: '#f5f9ff',
      borderRadius: '25px',
      padding: '40px',
      boxShadow: '0 10px 40px rgba(26,111,196,0.1)',
    },
    formTitle: {
      fontSize: '1.4rem',
      fontWeight: '700',
      color: '#111',
      marginBottom: '25px',
    },
    formGrid: {
      display: 'grid',
      gap: '15px',
    },
    inputGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      marginBottom: '5px',
    },
    label: {
      fontSize: '0.85rem',
      fontWeight: '600',
      color: '#333',
    },
    input: {
      padding: '12px 16px',
      borderRadius: '10px',
      border: '2px solid #e8f4fd',
      fontSize: '0.95rem',
      outline: 'none',
      backgroundColor: '#ffffff',
      color: '#111',
      transition: 'border-color 0.3s',
      width: '100%',
    },
    select: {
      padding: '12px 16px',
      borderRadius: '10px',
      border: '2px solid #e8f4fd',
      fontSize: '0.95rem',
      outline: 'none',
      backgroundColor: '#ffffff',
      color: '#555',
      width: '100%',
    },
    textarea: {
      padding: '12px 16px',
      borderRadius: '10px',
      border: '2px solid #e8f4fd',
      fontSize: '0.95rem',
      outline: 'none',
      backgroundColor: '#ffffff',
      color: '#111',
      resize: 'vertical',
      minHeight: '100px',
      width: '100%',
    },
    submitBtn: {
      width: '100%',
      padding: '15px',
      backgroundColor: '#1a6fc4',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      fontSize: '1rem',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
      marginTop: '5px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    successMsg: {
      backgroundColor: '#e8f4fd',
      border: '2px solid #1a6fc4',
      color: '#1a6fc4',
      padding: '15px',
      borderRadius: '10px',
      textAlign: 'center',
      fontWeight: '600',
      marginTop: '15px',
    },
  }

  const contactInfo = [
    {
      icon: <FaPhoneAlt />,
      title: 'Phone',
      text: '+1 (234) 567-8900\n+1 (234) 567-8901',
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      text: 'info@brightsmile.com\nappointments@brightsmile.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      text: '123 Dental Street, Health City\nNew York, NY 10001',
    },
  ]

  const hours = [
    { day: 'Mon - Fri', time: '8:00 AM - 7:00 PM' },
    { day: 'Saturday', time: '9:00 AM - 5:00 PM' },
    { day: 'Sunday', time: '10:00 AM - 3:00 PM' },
  ]

  return (
    <div className="consult-section section-wrapper section-padding" style={styles.section}>
      <div className="consult-inner" style={styles.inner}>
        <div style={styles.header}>
          <p style={styles.sectionLabel}>Consultation</p>
          <h2 style={styles.heading}>
            Book Your <span style={{ color: '#1a6fc4' }}>Free Consultation</span>
          </h2>
        </div>

        <div className="consult-grid" style={styles.grid}>
          {/* Left Info */}
          <div className="consult-info-box" style={styles.infoBox}>
            {contactInfo.map((info) => (
              <div key={info.title} style={styles.infoCard} className="info-card">
                <div style={styles.infoIcon}>{info.icon}</div>
                <div>
                  <div style={styles.infoTitle}>{info.title}</div>
                  <div style={styles.infoText}>
                    {info.text.split('\n').map((line, i) => (
                      <span key={i}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Hours */}
            <div style={styles.hoursBox}>
              <div style={styles.hoursTitle}>
                <FaCalendarAlt /> Working Hours
              </div>
              {hours.map((h) => (
                <div key={h.day} style={styles.hourRow}>
                  <span>{h.day}</span>
                  <span style={{ fontWeight: '600' }}>{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div style={styles.form}>
            <h3 style={styles.formTitle}>Schedule an Appointment</h3>

            <form onSubmit={handleSubmit}>
              <div className="consult-form-grid" style={styles.formGrid}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Full Name *</label>
                  <input
                    style={styles.input}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    onFocus={(e) => (e.target.style.borderColor = '#1a6fc4')}
                    onBlur={(e) => (e.target.style.borderColor = '#e8f4fd')}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Phone Number *</label>
                  <input
                    style={styles.input}
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 8900"
                    required
                    onFocus={(e) => (e.target.style.borderColor = '#1a6fc4')}
                    onBlur={(e) => (e.target.style.borderColor = '#e8f4fd')}
                  />
                </div>
              </div>

              <div style={{ ...styles.inputGroup, marginBottom: '15px' }}>
                <label style={styles.label}>Email Address</label>
                <input
                  style={styles.input}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  onFocus={(e) => (e.target.style.borderColor = '#1a6fc4')}
                  onBlur={(e) => (e.target.style.borderColor = '#e8f4fd')}
                />
              </div>

              <div style={styles.formGrid}>
                <div style={{ ...styles.inputGroup, marginBottom: '15px' }}>
                  <label style={styles.label}>Service *</label>
                  <select
                    style={styles.select}
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Service</option>
                    <option>General Checkup</option>
                    <option>Teeth Whitening</option>
                    <option>Dental Implants</option>
                    <option>Orthodontics</option>
                    <option>Root Canal</option>
                    <option>Pediatric Dentistry</option>
                  </select>
                </div>

                <div style={{ ...styles.inputGroup, marginBottom: '15px' }}>
                  <label style={styles.label}>Preferred Date *</label>
                  <input
                    style={styles.input}
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    onFocus={(e) => (e.target.style.borderColor = '#1a6fc4')}
                    onBlur={(e) => (e.target.style.borderColor = '#e8f4fd')}
                  />
                </div>
              </div>

              <div style={{ ...styles.inputGroup, marginBottom: '20px' }}>
                <label style={styles.label}>Message</label>
                <textarea
                  style={styles.textarea}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your concern..."
                  onFocus={(e) => (e.target.style.borderColor = '#1a6fc4')}
                  onBlur={(e) => (e.target.style.borderColor = '#e8f4fd')}
                />
              </div>

              <button
                type="submit"
                style={styles.submitBtn}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = '#0d4a8a')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = '#1a6fc4')
                }
              >
                <FaCalendarAlt /> Book Appointment
              </button>

              {submitted && (
                <div style={styles.successMsg}>
                  ✅ Appointment booked successfully! We'll contact you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Consult