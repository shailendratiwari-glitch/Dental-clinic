import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Consult from './components/Consult'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 10000); // 10 seconds
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <Navbar />
      
      <main className="main-content">
        <section id="home"><Home /></section>
        <section id="about"><About /></section>
        <section id="services"><Services /></section>
        <section id="consult"><Consult /></section>
      </main>
      {/* Popup modal (appears after timeout) */}
      {showPopup && (
        <div
          className="popup-modal-backdrop"
          onClick={() => setShowPopup(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="popup-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="popup-modal-close"
              aria-label="Close"
              onClick={() => setShowPopup(false)}
            >
              ×
            </button>
            <h3 style={{ marginBottom: 8 }}>Schedule a free consultation</h3>
            <p style={{ marginBottom: 16 }}>
              Sign up now to receive a priority appointment and a free dental
              checkup voucher.
            </p>
            <a
              href="#consult"
              className="popup-submit-btn"
              onClick={() => setShowPopup(false)}
            >
              Book Now
            </a>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default App