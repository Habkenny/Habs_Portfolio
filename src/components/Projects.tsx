import * as Dialog from '@radix-ui/react-dialog'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, ArrowUpRight, ExternalLink, Eye, X } from 'lucide-react'
import saalifyScreenshot from '../Snapshots/SaalifyImg.png'
import analyticsScreenshot from '../Snapshots/VueSaaSAnalyticsDashbd.png'
import jobBoardScreenshot from '../Snapshots/JobBoard.png'
import rokkersScreenshot from '../Snapshots/RokkersPics.png'
import realEstateScreenshot from '../Snapshots/RealEstateECommerce.png'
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
  image?: string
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
    description: 'A storefront concept with a shopping-focused hero and clear paths into product collections.',
    stack: ['HTML'],
    live: 'https://saalify-modern-e-commerce-platform.vercel.app/',
    repo: 'https://github.com/Habkenny/Saalify---Modern-E-Commerce-Platform',
    accent: 'sand',
    image: saalifyScreenshot,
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
    description: 'A SaaS dashboard concept with recurring-revenue, retention, activity and churn metrics alongside trend charts.',
    stack: ['Vue'],
    live: 'https://vue-saa-s-analytics-dashboard.vercel.app/',
    repo: 'https://github.com/Habkenny/VueSaaSAnalyticsDashboard',
    accent: 'mint',
    image: analyticsScreenshot,
  },
  {
    name: 'Job Board Website',
    type: 'Job discovery',
    description: 'A job discovery interface with keyword search, filters, sorting, bookmarks and grid/list display controls.',
    stack: ['JavaScript'],
    live: 'https://habkenny.github.io/JobBoardWebsite/',
    repo: 'https://github.com/Habkenny/JobBoardWebsite',
    accent: 'blue',
    image: jobBoardScreenshot,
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
    description: 'A charity landing page organized around the organisation’s mission, impact section and donation call to action.',
    stack: ['JavaScript'],
    live: 'https://rokkers-foundation-charity.vercel.app/',
    repo: 'https://github.com/Habkenny/Rokkers_Foundation_Charity',
    accent: 'sand',
    image: rokkersScreenshot,
  },
  {
    name: 'Real Estate E-Commerce Grid',
    type: 'Property interface',
    description: 'A property-browsing interface with listing cards for property images, prices, locations and key details.',
    stack: ['JavaScript'],
    live: 'https://real-estate-ecommerce-grid.vercel.app/',
    repo: 'https://github.com/Habkenny/RealEstateEcommerceGrid',
    accent: 'rose',
    image: realEstateScreenshot,
  },
]

function ProjectArtwork({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <img
        className="project-card__image"
        src={project.image}
        alt={`${project.name} interface screenshot`}
        loading="lazy"
      />
    )
  }

  return (
    <div className="project-card__mock" aria-hidden="true">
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
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = useReducedMotion()
  const revealOnScroll = !reduceMotion && typeof IntersectionObserver !== 'undefined'

  return (
    <motion.article
      className="project-card"
      aria-labelledby={`project-title-${index}`}
      initial={revealOnScroll ? { opacity: 0, y: 18 } : false}
      whileHover={reduceMotion ? undefined : {
        y: -4,
        scale: 1.01,
        transition: { duration: 0.2 },
      }}
      {...(revealOnScroll ? {
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
      } : {})}
      transition={{ duration: 0.5, delay: index * 0.04, ease: 'easeOut' }}
    >
      <div className={`project-card__visual project-visual--${project.accent}`}>
        <ProjectArtwork project={project} index={index} />
      </div>
      <div className="project-card__content">
        <p className="project-card__type">{project.type}</p>
        <h3 id={`project-title-${index}`}>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__stack" aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="project-card__links">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button className="project-preview-trigger" type="button" aria-label={`Preview ${project.name} details`}>
                Preview <Eye size={15} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="project-dialog-overlay" />
              <Dialog.Content className="project-dialog-content">
                <div className="project-dialog-heading">
                  <div>
                    <p className="project-dialog-type">{project.type}</p>
                    <Dialog.Title className="project-dialog-title">{project.name}</Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button className="project-dialog-close" type="button" aria-label={`Close ${project.name} preview`}>
                      <X size={20} aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <Dialog.Description className="project-dialog-description">
                  {project.description}
                </Dialog.Description>
                <div className={`project-dialog-artwork project-visual--${project.accent}`}>
                  <ProjectArtwork project={project} index={index} />
                </div>
                <ul className="project-dialog-stack" aria-label={`${project.name} technologies`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="project-dialog-links">
                  {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={15} aria-hidden="true" /></a>}
                  <a href={project.repo} target="_blank" rel="noopener noreferrer">Source code <ExternalLink size={15} aria-hidden="true" /></a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo in a new tab`}>Live demo <ExternalLink size={15} aria-hidden="true" /></a>}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub in a new tab`}>Source code <ExternalLink size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section className="projects-section section-pad" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal><SectionHeading headingId="projects-title" eyebrow="SELECTED WORK" title="Projects built around practical ideas." description="A curated selection of projects across productivity, healthcare, e-commerce, events, analytics and education. Descriptions and technology labels are kept to repository information; open the source for implementation details." /></Reveal>
        <div className="projects-grid projects-grid--featured">
          {featuredProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
        </div>
        <details className="projects-more">
          <summary className="projects-more-toggle">Explore {additionalProjects.length} more projects <ArrowDownRight size={18} aria-hidden="true" /></summary>
          <div className="projects-grid projects-grid--more">
            {additionalProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index + featuredProjects.length} />)}
          </div>
        </details>
        <div className="projects-footer"><p>Explore more experiments and repositories on GitHub.</p><a href="https://github.com/Habkenny" target="_blank" rel="noopener noreferrer">Explore GitHub <ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  )
}
