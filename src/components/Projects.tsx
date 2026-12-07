import { ArrowDownRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type Project = {
  name: string
  type: string
  description: string
  stack: string[]
  repo: string
  accent: 'mint' | 'sand' | 'blue' | 'rose'
  number: string
  note: string
}

const projects: Project[] = [
  {
    number: '01',
    name: 'FocusDesk',
    type: 'Desktop application',
    description: 'A desktop productivity application built with Tauri, React and TypeScript. The project brings together typed forms, local state and a focused interface.',
    stack: ['Tauri', 'React', 'TypeScript', 'Zustand', 'Zod'],
    repo: 'https://github.com/Habkenny/FocusDesk',
    accent: 'mint',
    note: 'Desktop · Type-safe UI',
  },
  {
    number: '02',
    name: 'Maths Adventure',
    type: 'Education · Progressive Web App',
    description: 'An offline-first maths learning experience for England’s Year 2 curriculum, planned around short activities, hints, explanations and progress rewards.',
    stack: ['React', 'TypeScript', 'Vite', 'PWA', 'IndexedDB'],
    repo: 'https://github.com/Habkenny/Maths-Adventure-for-Year-2',
    accent: 'blue',
    note: 'Learning · Offline-first',
  },
  {
    number: '03',
    name: 'StayHealthy',
    type: 'Healthcare interface',
    description: 'A responsive healthcare appointment website recreation. The project focuses on accessible page flows and clear feedback while keeping the demo boundary explicit: no real accounts or bookings.',
    stack: ['React', 'JavaScript', 'CSS', 'Responsive UI'],
    repo: 'https://github.com/Habkenny/StayHealthy',
    accent: 'rose',
    note: 'Healthcare · UX flows',
  },
  {
    number: '04',
    name: 'Adesola Restaurant',
    type: 'Restaurant website',
    description: 'A restaurant website project focused on presenting the venue clearly and making key information and reservation journeys easy to find.',
    stack: ['Web development', 'Responsive design', 'UI implementation'],
    repo: 'https://github.com/Habkenny/adesola-restaurant',
    accent: 'sand',
    note: 'Hospitality · Responsive web',
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby={`project-title-${project.number}`}>
      <div className={`project-card__visual project-visual--${project.accent}`} aria-hidden="true">
        <div className="project-visual__top">
          <span className="project-visual__dot" /><span className="project-visual__dot" /><span className="project-visual__dot" />
          <span className="project-visual__label">{project.type}</span>
        </div>
        <div className="project-visual__body">
          <span className="project-visual__eyebrow">CASE STUDY / {project.number}</span>
          <strong>{project.name}</strong>
          <div className="project-visual__items">{project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
        </div>
        <span className="project-card__number">{project.number}</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__type">{project.type}</p>
        <h3 id={`project-title-${project.number}`}>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__stack" aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-card__links">
          <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub in a new tab`}><Github size={16} aria-hidden="true" /> View source <ExternalLink size={14} aria-hidden="true" /></a>
          <span className="project-note">{project.note}</span>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className="projects-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading headingId="projects-title" eyebrow="SELECTED WORK" title="A few things I’ve been building." description="A focused selection of projects that demonstrate interface development, application thinking and practical problem-solving." /></Reveal>
        <div className="projects-grid projects-grid--featured">
          {projects.map((project, index) => <Reveal key={project.name} delay={index * 55}><ProjectCard project={project} /></Reveal>)}
        </div>
        <div className="projects-footer"><p>Want to explore more experiments and code?</p><a href="https://github.com/Habkenny" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
