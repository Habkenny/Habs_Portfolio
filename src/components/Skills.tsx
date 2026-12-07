import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const groups = [
  { title: 'Frontend development', description: 'Building and styling responsive user interfaces', skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive design', 'Reusable components', 'React hooks', 'Accessibility fundamentals'] },
  { title: 'Application features', description: 'Interactive behaviour and browser-side workflows', skills: ['Forms and validation', 'Filtering', 'Local persistence', 'State management', 'PWA concepts', 'Data visualisation', 'Third-party service integration'] },
  { title: 'Backend foundations', description: 'Server-side application development and data access', skills: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'SQL', 'MongoDB fundamentals', 'Python scripting'] },
  { title: 'GIS and environmental data', description: 'Geospatial tools and field-data workflows', skills: ['ArcGIS Survey123', 'QGIS', 'PostgreSQL', 'PostGIS', 'Environmental monitoring', 'Spatial geodatabases'] },
  { title: 'Tools and workflow', description: 'Version control, debugging and iterative delivery', skills: ['Git', 'GitHub', 'npm', 'Vite', 'Debugging', 'Responsive testing', 'Iterative development'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad section-soft">
      <div className="container">
        <Reveal><SectionHeading eyebrow="TOOLKIT" title="The tools I use to build." description="A practical skill set developed through independent projects, frontend placements, full-stack training and geospatial work." /></Reveal>
        <div className="skills-grid">{groups.map((group, index) => <Reveal key={group.title} delay={index * 55} className="skill-card"><div className="skill-card-top"><span className="skill-index">0{index + 1}</span><span className="skill-arrow" aria-hidden="true">↗</span></div><h3>{group.title}</h3><p>{group.description}</p><ul className="skill-tags">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></Reveal>)}</div>
      </div>
    </section>
  )
}
