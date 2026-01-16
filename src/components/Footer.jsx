import React from 'react'
import { motion } from 'framer-motion'
import {
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaEnvelope
} from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const whatsappLink = `https://wa.me/919952843706`
  const phoneLink = `tel:+919952843706`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=New+bus+stand,+NO.+48,+John+Selvaraj+Nagar+Rd,+John+Selvaraj+Nagar,+Kumbakonam,+Tamil+Nadu+612001`

  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Logo Section */}
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="footer-logo">
              <img src="/logo1.png" alt="ESHA TRAVELS" />
              <h3>ESHA TRAVELS</h3>
              <p>Safe • Reliable • Comfortable</p>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#fleet">Our Fleet</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4>Contact Info</h4>
            <ul>
              <li>
                <a href={phoneLink}>
                  <FaPhone className="rotate-phone" /> 9952843706
                </a>
              </li>
              <li>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp /> WhatsApp
                </a>
              </li>
              <li>
                <a href={phoneLink}>
                  <FaPhone className="rotate-phone" /> 8610651527 (Alt)
                </a>
              </li>
              <li>
                <a href={mapLink} target="_blank" rel="noopener noreferrer">
                  <FaMapMarkerAlt /> Kumbakonam, Tamil Nadu
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Owner */}
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4>Owner</h4>
            <p className="owner-name">AS SYED IBRAHIM</p>
            <div className="social-links">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a href={phoneLink} aria-label="Phone">
                <FaPhone className="rotate-phone" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} ESHA TRAVELS. All rights reserved.</p>
          <p>Designed with ❤️ for your comfort</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
