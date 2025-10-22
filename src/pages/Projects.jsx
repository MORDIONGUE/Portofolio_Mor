import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Vente de Livres",
      description: "Plateforme de vente de livres en ligne avec système de recherche et gestion du catalogue.",
      technologies: ["JavaScript", "HTML", "CSS"],
      image: "project1",
      github: "https://github.com/MORDIONGUE/vente-livres",
      demo: null
    },
    {
      id: 2,
      title: "Gestion Médicale",
      description: "Application de gestion médicale pour la gestion des patients, rendez-vous et dossiers médicaux.",
      technologies: ["C#", ".NET", "SQL Server"],
      image: "project2",
      github: "https://github.com/MORDIONGUE/Gestion_Medicale",
      demo: null
    },
    {
      id: 3,
      title: "Architecture Microservices - Boutique en Ligne",
      description: "Architecture microservices pour une boutique en ligne avec différents services (produits, commandes, utilisateurs).",
      technologies: ["C#", "Microservices", "Docker"],
      image: "project3",
      github: "https://github.com/MORDIONGUE/ArchitectureMicroservices_BoutiqueEnLigne",
      demo: null
    },
    {
      id: 4,
      title: "Gestion Rendez-Vous Mécanicien",
      description: "Application de gestion des rendez-vous pour un atelier mécanique.",
      technologies: ["JavaScript", "Node.js", "Express"],
      image: "project4",
      github: "https://github.com/MORDIONGUE/Gestion_RendezVous_Mecanicien",
      demo: null
    },
    {
      id: 5,
      title: "Compagnie Aérienne",
      description: "Système de gestion pour une compagnie aérienne incluant la gestion des vols et réservations.",
      technologies: ["Java", "Spring Boot", "MySQL"],
      image: "project5",
      github: "https://github.com/MORDIONGUE/Compagnie_aerienne",
      demo: null
    }
  ]

  return (
    <div className="projects">
      <div className="projects-container">
        <h1 className="page-title">Mes Projets</h1>
        <p className="page-subtitle">
          Découvrez une sélection de mes réalisations récentes
        </p>

        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className={`project-image ${project.image}`}>
                <div className="project-overlay">
                  <div className="project-links">
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="Voir le code source"
                      >
                        <FaGithub />
                      </a>
                    )}
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="Voir la démo"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects

