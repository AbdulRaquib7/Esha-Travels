import React from 'react'
import { motion } from 'framer-motion'
import { FaUser, FaAward, FaShieldAlt, FaSmile } from 'react-icons/fa'
import './About.css'

const About = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: 'Safe Travel',
      description: 'Your safety is our top priority. All our vehicles are regularly maintained and driven by experienced professionals.'
    },
    {
      icon: <FaAward />,
      title: 'Reliable Service',
      description: 'We pride ourselves on punctuality and reliability. Book with confidence knowing we\'ll be there when you need us.'
    },
    {
      icon: <FaSmile />,
      title: 'Comfortable Journey',
      description: 'Travel in comfort with our well-maintained fleet of vehicles designed for your comfort and convenience.'
    }
  ]

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          About ESHA TRAVELS
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="owner-info">
              <FaUser className="owner-icon" />
              <h3>Owner: AS SYED IBRAHIM</h3>
            </div>
            <p>
              ESHA TRAVELS is a trusted name in the travel industry, serving the Kumbakonam region 
              with excellence and dedication. We specialize in providing safe, reliable, and comfortable 
              car travel services for all your transportation needs.
            </p>
            <p>
              With years of experience and a commitment to customer satisfaction, we ensure that every 
              journey with us is memorable and hassle-free. Our professional drivers and well-maintained 
              fleet guarantee a smooth and enjoyable travel experience.
            </p>
            <p className="location">
              <strong>📍 Location:</strong> New bus stand, NO. 48, John Selvaraj Nagar Rd, 
              John Selvaraj Nagar, Kumbakonam, Tamil Nadu 612001
            </p>
          </motion.div>

          <motion.div
            className="about-features"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
