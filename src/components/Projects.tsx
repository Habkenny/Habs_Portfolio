import { ArrowDownRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type Project = {
  name: string
  type: string
  description: string
  stack: string[]
  repo: string
  live?: string
  accent: 'mint' | 'sand' | 'blue' | 'rose'
}

const featuredProjects: Project[] = [
  {
    name: 'FocusDesk',
    type: 'Desktop productivity',
    description: 'A productivity-focused desktop application project built with TypeScript.',
    stack: ['TypeScript'],
    repo: 'https://github.com/Habkenny/FocusDesk',
    accent: 'blue',
  },
  {
    name: 'MedSmart Pro',
    type: 'Healthcare technology',
    description: 'A TypeScript project in the healthcare technology space.',
    stack: ['TypeScript'],
    repo: 'https://github.com/Habkenny/MedSmart-Pro',
    accent: 'rose',
  },
  {
    name: 'Saalify',
    type: 'E-commerce platform',
    description: 'An e-commerce website project presenting a modern online shopping concept.',
    stack: ['HTML'],
    live: 'https://saalify-modern-e-commerce-platform.vercel.app/',
    repo: 'https://github.com/Habkenny/Saalify---Modern-E-Commerce-Platform',
    accent: 'sand',
  },
  {
    name: 'Conference Event Planner',
    type: 'Event planning',
    description: 'A JavaScript project focused on conference and event planning.',
    stack: ['JavaScript'],
    repo: 'https://github.com/Habkenny/conference_event_planner',
    accent: 'blue',
  },
  {
    name: 'Vue SaaS Analytics Dashboard',
    type: 'Analytics dashboard',
    description: 'A Vue project exploring a SaaS analytics dashboard interface.',
    stack: ['Vue'],
    live: 'https://vue-saa-s-analytics-dashboard.vercel.app/',
    repo: 'https://github.com/Habkenny/VueSaaSAnalyticsDashboard',
    accent: 'mint',
  },
  {
    name: 'Job Board Website',
    type: 'Job discovery',
    description: 'A JavaScript job-board project for presenting employment opportunities.',
    stack: ['JavaScript'],
    live: 'https://habkenny.github.io/JobBoardWebsite/',
    repo: 'https://github.com/Habkenny/JobBoardWebsite',
    accent: 'blue',
  },
]

const additionalProjects: Project[] = [
  {
    name: 'e-Plant Shopping',
    type: 'E-commerce',
    description: 'An interactive plant-shopping project.',
    stack: ['JavaScript'],
    repo: 'https://github.com/Habkenny/e-plantShopping',
    accent: 'mint',
  },
  {
    name: 'Maths Adventure for Year 2',
    type: 'Educational project',
    description: 'A Python project themed around maths learning for Year 2 pupils.',
    stack: ['Python'],
    repo: 'https://github.com/Habkenny/Maths-Adventure-for-Year-2',
    accent: 'blue',
  },
  {
    name: 'Rokkers Foundation',
    type: 'Charity website',
    description: 'A web project for a charitable organisation.',
    stack: ['JavaScript'],
    live: 'https://rokkers-foundation-charity.vercel.app/',
    repo: 'https://github.com/Habkenny/Rokkers_Foundation_Charity',
    accent: 'sand',
  },
  {
    name: 'Real Estate E-Commerce Grid',
    type: 'Property interface',
    description: 'A JavaScript project combining real-estate content with a grid-style browsing experience.',
    stack: ['JavaScript'],
    live: 'https://real-estate-ecommerce-grid.vercel.app/',
    repo: 'https://github.com/Habkenny/RealEstateEcommerceGrid',
    accent: 'rose',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card" aria-labelledby={`project-title-${index}`}>
      <div className={`project-card__visual project-visual--${project.accent}`} aria-hidden="true">
        <div className="project-visual__top">
          <span className="project-visual__dot" />
          <span className="project-visual__dot" />
          <span className="project-visual__dot" />
          <span className="project-visual__label">{project.type}</span>
        </div>
        <div className="project-visual__body">
          <span className="project-visual__eyebrow">PROJECT {String(index + 1).padStart(2, '0')}</span>
          <strong>{project.name}</strong>
          <div className="project-visual__items">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </div>
      <div className="project-card__content">
        <p className="project-card__type">{project.type}</p>
        <h3 id={`project-title-${index}`}>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__stack" aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-card__links">
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo in a new tab`}>Live demo <ExternalLink size={15} aria-hidden="true" /></a>}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub in a new tab`}>Source code <ExternalLink size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="projects-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading headingId="projects-title" eyebrow="SELECTED WORK" title="Projects built around practical ideas." description="A curated selection of projects across productivity, healthcare, e-commerce, events, analytics and education. Descriptions and technology labels are kept to repository information; open the source for implementation details." /></Reveal>
        <div className="projects-grid projects-grid--featured">
          {featuredProjects.map((project, index) => <Reveal key={project.name} delay={index * 45}><ProjectCard project={project} index={index} /></Reveal>)}
        </div>
        <details className="projects-more">
          <summary className="projects-more-toggle">Explore {additionalProjects.length} more projects <ArrowDownRight size={18} aria-hidden="true" /></summary>
          <div className="projects-grid projects-grid--more">
            {additionalProjects.map((project, index) => <Reveal key={project.name}><ProjectCard project={project} index={index + featuredProjects.length} /></Reveal>)}
          </div>
        </details>
        <div className="projects-footer"><p>Explore more experiments and repositories on GitHub.</p><a href="https://github.com/Habkenny" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
