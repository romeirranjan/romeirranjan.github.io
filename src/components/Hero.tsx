import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import Download from 'lucide-react/dist/esm/icons/download.mjs'
import Github from 'lucide-react/dist/esm/icons/git-fork.mjs'
import Linkedin from 'lucide-react/dist/esm/icons/contact.mjs'
import Mail from 'lucide-react/dist/esm/icons/mail.mjs'
import { motion, useReducedMotion } from 'motion/react'
import { resumeUrl, socialLinks } from '../portfolioData'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55 } }

  return (
    <section id="home" tabIndex={-1} className="hero section-shell" aria-labelledby="hero-title">
      <motion.div className="hero__content" {...entrance}>
        <p className="eyebrow">Software Engineering <span> / </span> Applied AI <span> / </span> Data Science</p>
        <h1 id="hero-title">Romeir Ranjan</h1>
        <p className="hero__credential">Computer Science &amp; Mathematics · Penn State · Class of 2028</p>
        <p className="hero__intro">I build intelligent software, multimodal retrieval systems, and AI-powered applications.</p>
        <p className="hero__availability">Seeking Summer 2027 internships in software engineering, AI/ML, and data science.</p>
        <div className="hero__actions">
          <a className="button button--primary" href={resumeUrl} target="_blank" rel="noreferrer"><Download size={17} /> View Resume</a>
          <a className="button button--secondary" href="#projects">Explore Projects <ArrowRight size={17} /></a>
          <a className="button button--text" href="#contact"><Mail size={17} /> Contact Me</a>
        </div>
        <div className="hero__socials" aria-label="Professional profiles">
          <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
        </div>
      </motion.div>

      <div className="hero__portrait">
        <img src={`${import.meta.env.BASE_URL}media/romeir-ranjan.jpg`} alt="Portrait of Romeir Ranjan" width="720" height="720" fetchPriority="high" />
      </div>
    </section>
  )
}
