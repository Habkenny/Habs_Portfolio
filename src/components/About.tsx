import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const principles = [
  { number: '01', title: 'User-first interfaces', text: 'Responsive layouts, clear interactions and accessibility considered from the start.' },
  { number: '02', title: 'Useful, maintainable code', text: 'Reusable components and thoughtful implementation for practical products.' },
  { number: '03', title: 'Cross-disciplinary thinking', text: 'Combining software, GIS and environmental knowledge to approach data problems.' },
]

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container about-layout">
        <Reveal><SectionHeading eyebrow="ABOUT ME" title="Software, data and the environment." /></Reveal>
        <Reveal delay={100}>
          <div className="about-copy">
            <p className="about-lede">I’m Habeeb Kehinde, a full-stack developer who enjoys turning practical needs into approachable digital products.</p>
            <p>My work centres on React, TypeScript, JavaScript, Node.js and Express, from reusable interfaces to backend routes and REST API integration. I focus on readable code, accessible user flows and practical problem-solving. My projects explore productivity, healthcare, education and hospitality.</p>
            <p>Before focusing on software, I built a foundation in environmental management and Geographic Information Systems. That experience informs my interest in geospatial applications, environmental monitoring and useful data experiences.</p>
            <a className="text-link" href="#experience">Explore my experience <span aria-hidden="true">→</span></a>
          </div>
        </Reveal>
      </div>
      <div className="container principle-grid">{principles.map((item, index) => <Reveal key={item.number} delay={index * 70} className="principle-card"><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}</div>
    </section>
  )
}
