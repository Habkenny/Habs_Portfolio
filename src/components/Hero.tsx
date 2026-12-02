import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'

export default function Hero() {
  return (
    <section id="home" className="hero section-pad" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="availability"><span className="status-dot" aria-hidden="true" /><span>Open to Junior Frontend and React Developer opportunities</span></p>
          <p className="eyebrow">HELLO, I’M HABEEB KEHINDE</p>
          <h1 id="hero-title">Junior Frontend Developer building thoughtful web experiences<span aria-hidden="true">.</span></h1>
          <p className="hero-lede">I build responsive interfaces with React, JavaScript and TypeScript. My Geographic Information Systems and environmental background brings an analytical perspective to data-rich and environmental projects.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="button button-secondary" href="https://habcvhtml.netlify.app/" target="_blank" rel="noopener noreferrer" aria-label="View my CV (opens in a new tab)">View my CV <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="mailto:Habkenny2@gmail.com">Contact me <ArrowDownRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hero-meta"><span><span className="meta-icon" aria-hidden="true">⌖</span>Sheffield, United Kingdom</span><span><span className="meta-icon" aria-hidden="true">&lt;/&gt;</span>React · JavaScript · TypeScript</span></div>
        </Reveal>
        <Reveal className="hero-panel" delay={120}>
          <div className="panel-topline"><span>BUILD / LEARN / IMPROVE</span><span className="panel-mark">HK.</span></div>
          <div className="panel-orbit" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core">&lt;/&gt;</div><span className="orbit-chip chip-react">React</span><span className="orbit-chip chip-ts">TypeScript</span><span className="orbit-chip chip-node">GIS + Data</span></div>
          <div className="panel-bottom"><span>Interfaces with purpose</span><span>FRONTEND + GIS</span></div>
        </Reveal>
      </div>
      <div className="container hero-scroll" aria-hidden="true"><span />Scroll to explore</div>
    </section>
  )
}
