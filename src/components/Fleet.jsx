import React from 'react'
import { motion } from 'framer-motion'
import { FaCar, FaUsers } from 'react-icons/fa'
import './Fleet.css'

const Fleet = () => {
  const vehicles = [
    {
      name: 'Compact Car',
      image: '/car1.png.jpeg',
      features: ['4 Seater', 'AC', 'Music System', 'Economical'],
      icon: <FaCar />
    },
    {
      name: 'Chevrolet Tavera Neo 3',
      image: '/car2.png.jpeg',
      features: ['4 Seater', 'AC', 'Spacious', 'Comfortable'],
      icon: <FaUsers />
    },
    {
      name: 'Hindustan Ambassador',
      image: '/car3.png.jpeg',
      features: ['4 Seater', 'Classic', 'AC', 'Reliable'],
      icon: <FaCar />
    },
    {
      name: 'Traveller Van (White)',
      image: '/car4.png.jpeg',
      features: ['7-9 Seater', 'AC', 'Well Maintained', 'Comfortable'],
      icon: <FaCar />
    },
    {
      name: 'Creta (White)',
      image: '/car5.png.jpeg',
      features: ['4 Seater', 'AC', 'Well Maintained', 'Comfortable'],
      icon: <FaCar />
    },
    {
      name: 'Hyundai XUV (White)',
      image: '/car6.png.jpeg',
      features: ['4 Seater', 'AC', 'Well Maintained', 'Comfortable'],
      icon: <FaCar />
    }
  ]

  return (
    <section id="fleet" className="fleet section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Fleet
        </motion.h2>

        <motion.p
          className="fleet-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Choose from our well-maintained fleet of vehicles, each designed for comfort and reliability
        </motion.p>

        <div className="fleet-grid">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              className="fleet-card"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10 }}
            >
              <div className="fleet-image-container">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="fleet-image"
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x250?text=' + vehicle.name
                  }}
                />
                <div className="fleet-overlay">
                  <div className="fleet-icon">{vehicle.icon}</div>
                </div>
              </div>
              <div className="fleet-info">
                <h3>{vehicle.name}</h3>
                <ul className="fleet-features">
                  {vehicle.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-check">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Fleet
