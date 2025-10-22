import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Bonjour, je suis <span className="highlight">Mor Diongue</span>
          </h1>
          <p className="hero-subtitle">
            Développeur Web Full Stack
          </p>
          <p className="hero-description">
            Passionné par la création d'applications web modernes et intuitives.
            Actuellement à la recherche d'un stage pour mettre en pratique mes compétences
            et contribuer à des projets innovants.
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              Voir mes projets <FaArrowRight />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Me contacter
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="/image.jpg" alt="Mor Diongue" className="profile-photo" />
        </div>
      </div>

      <section className="highlights">
        <div className="highlight-card">
          <h3>💼 Recherche de Stage</h3>
          <p>Disponible pour un stage à partir de janvier 2026</p>
        </div>
        <div className="highlight-card">
          <h3>🎓 Formation</h3>
          <p>Étudiant en développement web et applications</p>
        </div>
        <div className="highlight-card">
          <h3>💻 Passion</h3>
          <p>Création d'expériences utilisateur exceptionnelles</p>
        </div>
      </section>
    </div>
  )
}

export default Home

