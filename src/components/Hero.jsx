import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaMapMarkerAlt, FaArrowDown } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const whatsappLink = `https://wa.me/919952843705`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=New+bus+stand,+NO.+48,+John+Selvaraj+Nagar+Rd,+John+Selvaraj+Nagar,+Kumbakonam,+Tamil+Nadu+612001`

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <img src="/logo1.png." alt="Background" className="hero-bg-logo" />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-logo-container"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <img src="/logo1.png" alt="ESHA TRAVELS" className="hero-logo" />
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Welcome to <span className="highlight">ESHA TRAVELS</span>
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Safe • Reliable • Comfortable
        </motion.p>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          Your trusted travel partner in Kumbakonam
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <FaPhone className="rotate-phone" /> Book Now
          </a>

          <a href="#contact" className="btn btn-secondary">
            <FaMapMarkerAlt /> Get Directions
          </a>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <FaArrowDown />
        </motion.div>
      </div>

      <div className="hero-waves">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,0 C150,100 350,0 600,80 C850,160 1050,40 1200,100 L1200,120 L0,120 Z"
            fill="var(--light-gray)"
          ></path>
        </svg>
      </div>
    </section>
  )
}

export default Hero
