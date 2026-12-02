import { ArrowDownRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const projects = [
  {
    name: 'Habs Portfolio',
    type: 'Portfolio · React + TypeScript',
    description: 'A responsive developer portfolio built with React, TypeScript and Vite, with accessible navigation, project filtering patterns, and responsive presentation.',
    stack: ['React', 'TypeScript', 'Vite', 'CSS'],
    repo: 'https://github.com/Habkenny/Habs_Portfolio',
    accent: 'mint',
    featured: true,
  },
  {
    name: 'FocusDesk',
    type: 'Desktop productivity app',
    description: 'A productivity-focused desktop application exploring a React and TypeScript interface with Tauri-based desktop capabilities.',
    stack: ['React', 'TypeScript', 'Tauri', 'Zustand', 'Zod'],
    repo: 'https://github.com/Habkenny/FocusDesk',
    accent: 'blue',
    featured: true,
  },
  {
    name: 'MedSmart Pro',
    type: 'Healthcare technology',
    description: 'A TypeScript healthcare project focused on digital health interfaces and user workflows.',
    stack: ['TypeScript', 'Frontend'],
    repo: 'https://github.com/Habkenny/MedSmart-Pro',
    accent: 'rose',
    featured: true,
  },
  {
    name: 'Saalify',
    type: 'E-commerce platform',
    description: 'A modern e-commerce concept for presenting an online shopping experience, built with web fundamentals and browser storage capabilities.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PWA', 'LocalStorage'],
    live: 'https://saalify-modern-e-commerce-platform.vercel.app/',
    repo: 'https://github.com/Habkenny/Saalify---Modern-E-Commerce-Platform',
    accent: 'sand',
    featured: true,
  },
  {
    name: 'Conference Event Planner',
    type: 'Event planning · JavaScript',
    description: 'An event-planning project centred on organising conference information and user-facing event workflows.',
    stack: ['JavaScript', 'Web development'],
    repo: 'https://github.com/Habkenny/conference_event_planner',
    accent: 'blue',
    featured: true,
  },
  {
    name: 'Vue SaaS Analytics Dashboard',
    type: 'Analytics dashboard',
    description: 'A SaaS analytics dashboard project exploring typed Vue frontend development and data-rich dashboard presentation.',
    stack: ['Vue', 'TypeScript', 'Dashboard UI'],
    live: 'https://vue-saa-s-analytics-dashboard.vercel.app/',
    repo: 'https://github.com/Habkenny/VueSaaSAnalyticsDashboard',
    accent: 'mint',
    featured: true,
  },
  {
    name: 'e-Plant Shopping',
    type: 'E-commerce · JavaScript',
    description: 'An interactive plant-shopping project focused on product browsing and storefront interactions.',
    stack: ['JavaScript', 'E-commerce UI'],
    repo: 'https://github.com/Habkenny/e-plantShopping',
    accent: 'sand',
  },
  {
    name: 'Maths Adventure for Year 2',
    type: 'Education · Python',
    description: 'An educational project designed to make primary-school maths practice engaging for young learners.',
    stack: ['Python', 'Education'],
    repo: 'https://github.com/Habkenny/Maths-Adventure-for-Year-2',
    accent: 'blue',
  },
  {
    name: 'ResearchPilot',
    type: 'Research productivity',
    description: 'A research-focused project exploring digital support for research and information workflows.',
    stack: ['Web application'],
    repo: 'https://github.com/Habkenny/ResearchPilot',
    accent: 'rose',
  },
  {
    name: 'Job Board Website',
    type: 'Job discovery platform',
    description: 'A responsive job-listing experience for browsing employment opportunities.',
    stack: ['JavaScript', 'React', 'Web UI'],
    live: 'https://habkenny.github.io/JobBoardWebsite/',
    repo: 'https://github.com/Habkenny/JobBoardWebsite',
    accent: 'blue',
  },
  {
    name: 'Rokkers Foundation',
    type: 'Charity website',
    description: 'A website project for a charitable organisation, focused on clear presentation of its purpose and information.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    live: 'https://rokkers-foundation-charity.vercel.app/',
    repo: 'https://github.com/Habkenny/Rokkers_Foundation_Charity',
    accent: 'sand',
  },
  {
    name: 'Real Estate E-Commerce Grid',
    type: 'Property discovery interface',
    description: 'An interactive property presentation project combining real-estate listings with an e-commerce-style browsing layout.',
    stack: ['JavaScript', 'React', 'Data visualisation'],
    live: 'https://real-estate-ecommerce-grid.vercel.app/',
    repo: 'https://github.com/Habkenny/RealEstateEcommerceGrid',
    accent: 'mint',
  },
]

const featured = projects.filter((project) => project.featured)
const additional = projects.filter((project) => !project.featured)

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article className="project-card" aria-labelledby={`project-${index}`}>
      <div className={`project-card__visual project-visual--${project.accent}`} aria-hidden="true">
        <div className="project-visual__top"><span className="project-visual__dot" /><span className="project-visual__dot" /><span className="project-visual__dot" /><span className="project-visual__label">{project.type}</span></div>
        <div className="project-visual__body">
          <span className="project-visual__eyebrow">SELECTED WORK</span>
          <strong>{project.name}</strong>
          <div className="project-visual__items">{project.stack.slice(0, 3).map((technology) => <span key={technology}>{technology}</span>)}</div>
        </div>
      </div>
      <div className="project-card__content">
        <p className="project-card__type">{project.type}</p>
        <h3 id={`project-${index}`}>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__stack" aria-label={`${project.name} technologies`}>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        <div className="project-card__links">
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live project <ExternalLink size={15} aria-hidden="true" /></a>}
          <a href={project.repo} target="_blank" rel="noopener noreferrer">Source code <ExternalLink size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="projects-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading headingId="projects-title" eyebrow="SELECTED WORK" title="Projects built around real-world ideas." description="A curated selection of web applications, interfaces and experiments across productivity, healthcare, commerce, education and analytics. Open a live project or explore its source on GitHub." /></Reveal>
        <div className="projects-grid projects-grid--featured">{featured.map((project, index) => <Reveal key={project.name} delay={index * 45}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        <details className="projects-more">
          <summary className="projects-more-toggle">Explore {additional.length} more projects <ArrowDownRight size={18} aria-hidden="true" /></summary>
          <div className="projects-grid projects-grid--more">{additional.map((project, index) => <Reveal key={project.name}><ProjectCard project={project} index={index + featured.length} /></Reveal>)}</div>
        </details>
        <div className="projects-footer"><p>More experiments and source code are available on GitHub.</p><a href="https://github.com/Habkenny" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
