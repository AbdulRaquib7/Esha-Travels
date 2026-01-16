import React from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const whatsappLink = `https://wa.me/919952843706`
  const phoneLink = `tel:+919952843706`
  const altPhoneLink = `tel:+918610651527`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=New+bus+stand,+NO.+48,+John+Selvaraj+Nagar+Rd,+John+Selvaraj+Nagar,+Kumbakonam,+Tamil+Nadu+612001`

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Primary Contact',
      value: '9952843706',
      link: phoneLink,
      color: 'var(--primary-blue)',
      rotate: true
    },
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      value: '9952843706',
      link: whatsappLink,
      color: '#25D366',
      isExternal: true
    },
    {
      icon: <FaPhone />,
      title: 'Alternate Contact',
      value: '8610651527',
      link: altPhoneLink,
      color: 'var(--primary-orange)',
      rotate: true
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      value:
        'New bus stand, NO. 48, John Selvaraj Nagar Rd, John Selvaraj Nagar, Kumbakonam, Tamil Nadu 612001',
      link: mapLink,
      color: 'var(--primary-orange)',
      isExternal: true
    }
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Contact Us
        </motion.h2>

        <div className="contact-content">
          <div className="contact-info-section">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.isExternal ? '_blank' : '_self'}
                rel={info.isExternal ? 'noopener noreferrer' : ''}
                className="contact-card"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, x: 10 }}
              >
                <div
                  className={`contact-icon ${
                    info.rotate ? 'rotate-phone' : ''
                  }`}
                  style={{ color: info.color }}
                >
                  {info.icon}
                </div>

                <div className="contact-details">
                  <h3>{info.title}</h3>
                  <p>{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            className="map-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Find Us on Map</h3>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps?q=New+bus+stand,+NO.+48,+John+Selvaraj+Nagar+Rd,+John+Selvaraj+Nagar,+Kumbakonam,+Tamil+Nadu+612001&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ESHA TRAVELS Location"
              ></iframe>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link-btn"
              >
                <FaMapMarkerAlt /> Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <h3>Ready to Book Your Journey?</h3>
          <p>Contact us now for the best travel experience</p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary cta-btn"
          >
            <FaWhatsapp /> Book via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
