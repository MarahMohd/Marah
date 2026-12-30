import { Code2, ExternalLink } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-icon">
        <Code2 size={25} />
      </div>

      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <ul className="project-technologies">
        {project.technologies.map((tech) => (
          <li key={tech} className="tech-tag">
            {tech}
          </li>
        ))}
      </ul>

      {project.url && (
        <a
          className="project-link"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title}`}
        >
          View Project
          <ExternalLink size={16} />
        </a>
      )}
    </article>
  )
}