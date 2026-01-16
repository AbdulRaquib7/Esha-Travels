import React from 'react'
import { motion } from 'framer-motion'
import { FaRoute, FaUsers, FaCalendarAlt, FaClock, FaMapMarkedAlt, FaCarSide } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: <FaRoute />,
      title: 'Local & Outstation',
      description: 'Travel anywhere within and outside the city with our reliable service.'
    },
    {
      icon: <FaUsers />,
      title: 'Group Travel',
      description: 'Perfect for family trips, corporate outings, and group tours.'
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Daily Rentals',
      description: 'Flexible daily rental packages for your convenience.'
    },
    {
      icon: <FaClock />,
      title: '24/7 Availability',
      description: 'Round-the-clock service to meet your travel needs anytime.'
    },
    {
      icon: <FaMapMarkedAlt />,
      title: 'Tour Packages',
      description: 'Customized tour packages for popular destinations.'
    },
    {
      icon: <FaCarSide />,
      title: 'Airport Transfers',
      description: 'Comfortable and timely airport pickup and drop services.'
    }
  ]

  return (
    <section id="services" className="services section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Services
        </motion.h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
