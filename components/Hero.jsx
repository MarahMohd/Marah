import { ArrowRight, Mail, GraduationCap } from 'lucide-react'
import portfolioData from '../data/portfolioData'

export default function Hero() {
  return (
    <section id="home" className="container hero">
      <div className="hero-content">
        <div className="hero-badge">
          <GraduationCap size={17} />
          {portfolioData.badge}
        </div>

        <h1>
          Hi, I'm{' '}
          <span className="accent-text">
            {portfolioData.name}
          </span>
        </h1>

        <p className="hero-role">
          {portfolioData.role}
        </p>

        <p className="hero-bio">
          {portfolioData.bio}
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            View Projects
            <ArrowRight size={18} />
          </a>

          <a href="#contact" className="button button-secondary">
            <Mail size={18} />
            Contact Me
          </a>
        </div>
      </div>

      <div
        className="avatar"
        role="img"
        aria-label={`${portfolioData.name} initials`}
      >
        {portfolioData.initials}
      </div>
    </section>
  )
}