import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type Role = { period: string; role: string; organisation: string; location?: string; details: string[] }

const roles: Role[] = [
  { period: 'Feb 2026 — Jul 2026', role: 'Frontend Developer Volunteer', organisation: 'The Owen Smith Charitable Trust', details: ['Developed responsive React interface components aligned with charity project requirements.', 'Investigated implementation issues and iteratively improved usability across screen sizes.', 'Used Git and GitHub to maintain version-controlled project changes.'] },
  { period: 'Jan 2026 — Jul 2026', role: 'Frontend Developer Intern', organisation: 'HOPN UG', location: 'Remote · Germany', details: ['Implemented React application features from assigned requirements.', 'Built reusable interface components and application flows with React and TypeScript.', 'Troubleshot frontend issues and supported iterative testing and code improvements.'] },
  { period: 'Jan 2024 — Present', role: 'Independent Frontend & Full-Stack Developer', organisation: 'Independent Software Projects', details: ['Designed responsive web, PWA and desktop interfaces using React, JavaScript and TypeScript.', 'Built reusable components and application flows, with hooks and state-management solutions.', 'Implemented validation, filtering, local persistence and API integrations across projects.', 'Improved usability through debugging, responsive design and accessibility-focused refinements.'] },
  { period: 'Apr 2023 — Jun 2023', role: 'GIS Intern', organisation: 'Ogun State Ministry of Environment', location: 'Remote · Nigeria', details: ['Automated environmental monitoring and field-data collection workflows with ArcGIS Survey123.', 'Designed a spatial geodatabase using QGIS, PostgreSQL and PostGIS.'] },
  { period: 'Apr 2022 — Sep 2022', role: 'Environmental & Social Safeguard Officer', organisation: 'Ogun State Covid-19 Emergency Response (OG-CARES)', location: 'Nigeria', details: ['Conducted environmental and social impact assessments to identify and address programme risks.', 'Supported inclusion, environmental sanitation, waste-management, pest-control and carbon-reduction initiatives.'] },
  { period: 'Jan 2017 — Jan 2023', role: 'Scientific Officer', organisation: 'Ogun State Ministry of Environment', location: 'Nigeria', details: ['Conducted Environmental Impact Assessments and contributed to environmental policy implementation.', 'Supported pollution-control, biodiversity-conservation and watershed-protection programmes.', 'Contributed to climate-change mitigation and carbon-reduction initiatives.'] },
]

export default function Experience() {
  return (
    <section id="experience" className="section-pad" aria-label="Work experience and career journey">
      <div className="container experience-layout">
        <Reveal><SectionHeading eyebrow="EXPERIENCE" title="A career across software and environmental data." description="Frontend development, geospatial work and environmental programmes have shaped a practical, analytical approach to solving problems." /></Reveal>
        <div className="timeline">{roles.map((item, index) => <Reveal key={`${item.organisation}-${item.period}`} delay={index * 45} className="timeline-item"><div className="timeline-period">{item.period}</div><div className="timeline-marker" aria-hidden="true" /><article className="timeline-content"><h3>{item.role}</h3><p className="timeline-org">{item.organisation}</p>{item.location && <p className="timeline-location">{item.location}</p>}<ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></article></Reveal>)}</div>
      </div>
    </section>
  )
}
