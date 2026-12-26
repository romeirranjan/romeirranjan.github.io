import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import Download from 'lucide-react/dist/esm/icons/download.mjs'
import Github from 'lucide-react/dist/esm/icons/git-fork.mjs'
import Linkedin from 'lucide-react/dist/esm/icons/contact.mjs'
import Mail from 'lucide-react/dist/esm/icons/mail.mjs'
import { motion, useReducedMotion } from 'motion/react'
import profilePhoto from '../assets/profile-photo.jpg'
import { resume, socialLinks } from '../portfolioData'

export function Hero() {
  const reduceMotion = useReducedMotion()
  const entrance = reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55 } }

  return (
    <section id="home" className="hero section-shell" aria-labelledby="hero-title">
      <motion.div className="hero__content" {...entrance}>
        <p className="eyebrow">Software Engineering &amp; Applied AI</p>
        <h1 id="hero-title">Romeir Ranjan</h1>
        <p className="hero__credential">Computer Science and Mathematics <span aria-hidden="true">·</span> Pennsylvania State University <span aria-hidden="true">·</span> Class of 2028</p>
        <p className="hero__intro">I am a Computer Science and Mathematics undergraduate at Penn State with experience in AI engineering, multimodal retrieval systems, and software development. My work combines mathematical foundations, applied research, and practical engineering to solve complex problems.</p>
        <div className="hero__actions">
          {resume.available ? (
            <a className="button button--primary" href={resume.href} target="_blank" rel="noreferrer"><Download size={17} /> View Resume</a>
          ) : (
            <button className="button button--primary button--unavailable" type="button" disabled title="Resume PDF not yet available"><Download size={17} /> Resume PDF needed</button>
          )}
          <a className="button button--secondary" href="#projects">Explore Projects <ArrowRight size={17} /></a>
          <a className="button button--text" href={socialLinks.email}><Mail size={17} /> Contact Me</a>
        </div>
        <div className="hero__socials" aria-label="Professional profiles">
          <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
        </div>
      </motion.div>

      <motion.figure className="hero__portrait" initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.08 }}>
        <img src={profilePhoto} alt="Romeir Ranjan" width="640" height="640" fetchPriority="high" />
        <figcaption><strong>AI engineering and research</strong><span>University Park, Pennsylvania</span></figcaption>
      </motion.figure>
    </section>
  )
}
