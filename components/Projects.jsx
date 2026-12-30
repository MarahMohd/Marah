import ProjectCard from './ProjectCard'
import portfolioData from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">
          My Projects
        </h2>

        <div className="projects-grid">
          {portfolioData.projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  )
}