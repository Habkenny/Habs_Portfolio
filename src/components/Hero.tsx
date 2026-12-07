import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="hero section-pad" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="availability"><span className="status-dot" aria-hidden="true" /><span>Open to remote software engineering internships</span></p>
          <p className="eyebrow">HELLO, I’M HABEEB KEHINDE</p>
          <h1 id="hero-title">I build thoughtful digital products with <span>React</span> and TypeScript.</h1>
          <p className="hero-lede">Full-stack developer working across responsive interfaces, application features and REST APIs. I enjoy turning practical problems into clear, accessible web experiences, with a background in GIS and environmental data.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore selected work <ArrowDownRight size={17} aria-hidden="true" /></a>
            <a className="button button-secondary" href="https://habcvhtml.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="View my CV in a new tab">View CV <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-icon" aria-hidden="true">⌖</span>Sheffield, United Kingdom</span>
            <span><span className="meta-icon" aria-hidden="true">&lt;/&gt;</span>React · TypeScript · Node.js</span>
          </div>
        </Reveal>
        <Reveal className="hero-panel" delay={120}>
          <div className="panel-topline"><span>SELECTED TECHNOLOGIES</span><span className="panel-mark">HK.</span></div>
          <div className="panel-orbit" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="orbit-core">{"{ }"}</div>
            <span className="orbit-chip chip-react">React</span>
            <span className="orbit-chip chip-ts">TypeScript</span>
            <span className="orbit-chip chip-node">Node.js</span>
          </div>
          <div className="panel-bottom"><span>Frontend · Backend · Product thinking</span><span>01 / 03</span></div>
        </Reveal>
      </div>
      <div className="container hero-scroll" aria-hidden="true"><span />Scroll to explore</div>
    </section>
  )
}
