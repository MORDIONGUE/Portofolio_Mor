import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaFigma,
  FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaJava 
} from 'react-icons/fa'
import { 
  SiTypescript, SiMongodb, SiPostgresql, SiTailwindcss,
  SiExpress, SiNextdotjs, SiFirebase, SiRedux, SiCsharp,
  SiDotnet, SiSpringboot, SiDocker, SiMicrosoftsqlserver
} from 'react-icons/si'
import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <FaReact />, level: 90 },
        { name: "JavaScript", icon: <FaJs />, level: 85 },
        { name: "TypeScript", icon: <SiTypescript />, level: 75 },
        { name: "HTML5", icon: <FaHtml5 />, level: 95 },
        { name: "CSS3", icon: <FaCss3Alt />, level: 90 },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 85 },
        { name: "Next.js", icon: <SiNextdotjs />, level: 70 },
        { name: "Redux", icon: <SiRedux />, level: 75 }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "C#", icon: <SiCsharp />, level: 85 },
        { name: ".NET", icon: <SiDotnet />, level: 80 },
        { name: "Java", icon: <FaJava />, level: 75 },
        { name: "Spring Boot", icon: <SiSpringboot />, level: 75 },
        { name: "Node.js", icon: <FaNodeJs />, level: 80 },
        { name: "Express", icon: <SiExpress />, level: 80 },
        { name: "SQL Server", icon: <SiMicrosoftsqlserver />, level: 80 },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: 75 },
        { name: "Docker", icon: <SiDocker />, level: 70 }
      ]
    },
    {
      title: "Outils & Autres",
      skills: [
        { name: "Git", icon: <FaGitAlt />, level: 85 },
        { name: "Figma", icon: <FaFigma />, level: 75 },
        { name: "REST API", icon: <FaDatabase />, level: 80 }
      ]
    }
  ]

  const softSkills = [
    {
      title: "Communication",
      description: "Capacité à expliquer clairement des concepts techniques"
    },
    {
      title: "Résolution de problèmes",
      description: "Approche analytique et créative face aux défis"
    },
    {
      title: "Travail d'équipe",
      description: "Collaboration efficace et esprit d'équipe"
    },
    {
      title: "Autonomie",
      description: "Capacité à travailler de manière indépendante"
    },
    {
      title: "Adaptabilité",
      description: "Flexibilité face aux nouvelles technologies"
    },
    {
      title: "Gestion du temps",
      description: "Organisation et respect des délais"
    }
  ]

  return (
    <div className="skills">
      <div className="skills-container">
        <h1 className="page-title">Mes Compétences</h1>
        <p className="page-subtitle">
          Technologies et outils que je maîtrise
        </p>

        <section className="technical-skills">
          <h2 className="section-title">Compétences Techniques</h2>
          <div className="skills-categories">
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-category">
                <h3 className="category-title">{category.title}</h3>
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="skill-item">
                      <div className="skill-header">
                        <div className="skill-name">
                          <span className="skill-icon">{skill.icon}</span>
                          <span>{skill.name}</span>
                        </div>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="soft-skills-section">
          <h2 className="section-title">Compétences Comportementales</h2>
          <div className="soft-skills-grid">
            {softSkills.map((skill, index) => (
              <div key={index} className="soft-skill-card">
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default Skills

