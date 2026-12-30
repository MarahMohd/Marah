import portfolioData from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">
          About Me & Skills
        </h2>

        <div className="about-grid">
          <div>
            <p className="about-text">
              {portfolioData.about}
            </p>
          </div>

          <div>
            <h3 className="skills-heading">
              Technical Skills
            </h3>

            <ul className="skills-list">
              {portfolioData.skills.map((skill) => (
                <li className="skill-tag" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}