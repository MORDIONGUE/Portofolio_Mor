import './About.css'

function About() {
  return (
    <div className="about">
      <div className="about-container">
        <section className="about-intro">
          <h1 className="page-title">À propos de moi</h1>
          <p className="intro-text">
            Passionné par le développement web et les nouvelles technologies, 
            je suis constamment à la recherche de nouveaux défis et d'opportunités 
            pour améliorer mes compétences.
          </p>
        </section>

        <section className="about-content">
          <div className="about-section">
            <h2>Mon Parcours</h2>
            <p>
              Actuellement étudiant en développement web, j'ai développé une solide 
              expertise dans la création d'applications web modernes et performantes. 
              Mon parcours m'a permis d'acquérir des compétences techniques variées 
              et une approche méthodique de résolution de problèmes.
            </p>
          </div>

          <div className="about-section">
            <h2>Mes Objectifs</h2>
            <p>
              Je recherche un stage qui me permettra de mettre en pratique mes 
              connaissances théoriques dans un environnement professionnel stimulant. 
              Mon objectif est de contribuer activement à des projets concrets tout 
              en continuant à apprendre et à progresser.
            </p>
          </div>

          <div className="about-section">
            <h2>Mes Intérêts</h2>
            <ul className="interests-list">
              <li>Développement Frontend moderne (React, Vue.js)</li>
              <li>Architecture d'applications web</li>
              <li>Design UI/UX et accessibilité</li>
              <li>Performance et optimisation</li>
              <li>Méthodologies Agiles</li>
              <li>Open Source et communauté tech</li>
            </ul>
          </div>

          <div className="about-section">
            <h2>Valeurs Professionnelles</h2>
            <div className="values-grid">
              <div className="value-item">
                <h3>🎯 Rigueur</h3>
                <p>Attention aux détails et code de qualité</p>
              </div>
              <div className="value-item">
                <h3>🤝 Collaboration</h3>
                <p>Travail d'équipe et communication</p>
              </div>
              <div className="value-item">
                <h3>📚 Apprentissage</h3>
                <p>Curiosité et veille technologique</p>
              </div>
              <div className="value-item">
                <h3>🚀 Innovation</h3>
                <p>Solutions créatives et modernes</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default About

