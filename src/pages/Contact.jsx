import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simuler l'envoi du formulaire
    setStatus('sending')
    
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      setTimeout(() => {
        setStatus('')
      }, 3000)
    }, 1500)
  }

  return (
    <div className="contact">
      <div className="contact-container">
        <h1 className="page-title">Contactez-moi</h1>
        <p className="page-subtitle">
          N'hésitez pas à me contacter pour toute opportunité de stage ou collaboration
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Informations de contact</h2>
            
            <div className="info-item">
              <FaEnvelope className="info-icon" />
              <div>
                <h3>Email</h3>
                <a href="mailto:mordiongue100@gmail.com">mordiongue100@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <FaPhone className="info-icon" />
              <div>
                <h3>Téléphone</h3>
                <a href="tel:+15817778172">+1 581 777 8172</a>
              </div>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt className="info-icon" />
              <div>
                <h3>Localisation</h3>
                <p>Québec, Canada</p>
              </div>
            </div>

            <div className="social-links-contact">
              <h3>Réseaux sociaux</h3>
              <div className="social-buttons">
                <a 
                  href="https://linkedin.com/in/mor-diongue" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <FaLinkedin /> LinkedIn
                </a>
                <a 
                  href="https://github.com/MORDIONGUE" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-button"
                >
                  <FaGithub /> GitHub
                </a>
              </div>
            </div>

            <div className="availability">
              <h3>Disponibilité</h3>
              <p>🟢 Disponible pour un stage à partir de janvier 2026</p>
              <p>Durée : 3 à 6 mois</p>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h2>Envoyez-moi un message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nom complet *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Votre nom"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="votre.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Sujet de votre message"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Votre message..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
              </button>

              {status === 'success' && (
                <div className="success-message">
                  ✅ Message envoyé avec succès ! Je vous répondrai bientôt.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact

