import { useEffect, useState } from 'react'
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.mjs'
import BookOpen from 'lucide-react/dist/esm/icons/book-open.mjs'
import CheckCircle2 from 'lucide-react/dist/esm/icons/check-circle-2.mjs'
import Code2 from 'lucide-react/dist/esm/icons/code-2.mjs'
import Github from 'lucide-react/dist/esm/icons/git-fork.mjs'
import GraduationCap from 'lucide-react/dist/esm/icons/graduation-cap.mjs'
import Linkedin from 'lucide-react/dist/esm/icons/contact.mjs'
import Mail from 'lucide-react/dist/esm/icons/mail.mjs'
import Search from 'lucide-react/dist/esm/icons/search.mjs'
import Workflow from 'lucide-react/dist/esm/icons/workflow.mjs'
import { motion, useReducedMotion } from 'motion/react'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import {
  achievements,
  coursework,
  leadershipExperience,
  projects,
  skillGroups,
  socialLinks,
  technicalExperience,
} from './portfolioData'
import './App.css'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function SectionIntro({ label, title, description }: { label: string; title: string; description?: string }) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p className="section-intro__description">{description}</p>}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
    root.style.colorScheme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The toggle also works without browser storage.
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07142B' : '#FFFFFF')
  }, [theme])

  const reveal = {
    initial: reduceMotion ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.45 },
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} />

      <main id="main-content">
        <Hero />

        <section className="achievement-strip section-shell" aria-label="Selected achievements">
          {achievements.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
              <p>{item.context}</p>
            </div>
          ))}
        </section>

        <motion.section id="about" className="section section-shell" {...reveal}>
          <SectionIntro label="About" title="Engineering grounded in mathematics and evidence." />
          <div className="about-layout">
            <div className="about-copy">
              <p>I work across applied AI, retrieval systems, and software engineering. I am particularly interested in systems where model quality depends on disciplined data work, meaningful evaluation, and reliable product design.</p>
              <p>At Penn State, I pair a Computer Science education with Mathematics to connect the theory behind intelligent systems to the engineering decisions that make them useful.</p>
            </div>
            <div className="skills" aria-label="Technical skills">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <p>{group.values.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="experience" className="section section--tinted" {...reveal}>
          <div className="section-shell">
            <SectionIntro label="Professional experience" title="Technical work with measurable outcomes." description="Research and industry experience are presented first, with scope, contribution, and results kept explicit." />
            <div className="experience-list">
              {technicalExperience.map((item, index) => (
                <article className="experience-item" key={item.role}>
                  <div className="experience-item__number">0{index + 1}</div>
                  <div className="experience-item__main">
                    <p className="experience-item__organization">{item.organization}</p>
                    <h3>{item.role}</h3>
                    <p className="experience-item__summary">{item.summary}</p>
                    <ul>
                      {item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                    </ul>
                  </div>
                  <div className="experience-item__meta"><span>{item.period}</span><span>{item.location}</span></div>
                </article>
              ))}
            </div>

            <div className="leadership-block">
              <SectionIntro label="Leadership & campus experience" title="Service, teaching, and student leadership." />
              <div className="leadership-grid">
                {leadershipExperience.map((item) => (
                  <article key={`${item.role}-${item.organization}`}>
                    <p>{item.period}</p>
                    <h3>{item.role}</h3>
                    <span>{item.organization}</span>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section id="projects" className="section section-shell" {...reveal}>
          <SectionIntro label="Featured projects" title="Case studies in applied AI and systems engineering." description="Selected work is described through the problem, implementation, and demonstrated capability—not generic project summaries." />
          <div className="project-list">
            {projects.map((project, index) => (
              <article className="project-case" key={project.title}>
                <div className="project-case__heading">
                  <span>{index === 0 ? <Code2 size={22} /> : <Workflow size={22} />}</span>
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.overview}</p>
                  {project.link && <a href={project.link} target="_blank" rel="noreferrer"><Github size={16} /> View source <ArrowUpRight size={15} /></a>}
                </div>
                <div className="project-case__details">
                  <div><h4>Problem</h4><p>{project.problem}</p></div>
                  <div><h4>Technical contribution</h4><p>{project.contribution}</p></div>
                  <div><h4>Capabilities</h4><ul>{project.capabilities.map((capability) => <li key={capability}><CheckCircle2 size={15} />{capability}</li>)}</ul></div>
                  <div><h4>Stack</h4><p className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</p></div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section id="research" className="section research" {...reveal}>
          <div className="section-shell research__inner">
            <div className="research__story">
              <SectionIntro label="Research" title="Multimodal retrieval for educational AI systems." />
              <p>University course materials combine prose, equations, diagrams, tables, and relationships that text-only search can miss. The research team is exploring how text, visual, and graph-based retrieval can bring the right evidence into an educational RAG system.</p>
              <p><strong>My contribution:</strong> I implemented the ColQwen2.5 visual retrieval module within a pipeline that integrates BGE-M3 and LightRAG. I am also designing evaluation methods focused on concept-level evidence completeness, retrieval accuracy, and educational relevance.</p>
              <p className="research__note">This is ongoing research. No publication or completed experimental result is claimed.</p>
            </div>
            <div className="architecture" aria-label="Multimodal retrieval architecture">
              <div className="architecture__source"><BookOpen size={22} /><strong>Course materials</strong><span>Text · diagrams · tables · relationships</span></div>
              <div className="architecture__routes">
                <div><Search size={19} /><strong>BGE-M3</strong><span>Text retrieval</span></div>
                <div><Search size={19} /><strong>ColQwen2.5</strong><span>Visual retrieval · my implementation</span></div>
                <div><Search size={19} /><strong>LightRAG</strong><span>Graph retrieval</span></div>
              </div>
              <div className="architecture__output"><Workflow size={22} /><strong>Hybrid evidence set</strong><span>Evaluated for completeness, accuracy, and relevance</span></div>
            </div>
          </div>
        </motion.section>

        <motion.section id="education" className="section section-shell" {...reveal}>
          <SectionIntro label="Education" title="The Pennsylvania State University" />
          <div className="education-layout">
            <div className="education-degree">
              <GraduationCap size={28} />
              <div><p>College of Engineering &amp; Eberly College of Science</p><h3>Bachelor of Science in Computer Science and Mathematics</h3><span>Expected May 2028 · GPA: 3.72/4.00</span></div>
            </div>
            <div className="coursework"><h3>Relevant coursework</h3><ul>{coursework.map((course) => <li key={course}>{course}</li>)}</ul></div>
          </div>
        </motion.section>

        <section id="contact" className="contact">
          <div className="section-shell contact__inner">
            <p className="eyebrow">Contact</p>
            <h2>Let’s discuss engineering, applied AI, or research opportunities.</h2>
            <p>The fastest way to reach me is by email. You can also review my work and background through GitHub and LinkedIn.</p>
            <div className="contact__actions">
              <a className="button button--light" href={socialLinks.email}><Mail size={17} /> romeirranjan@gmail.com</a>
              <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            </div>
            <footer><span>© {new Date().getFullYear()} Romeir Ranjan</span><a href="#home">Back to top ↑</a></footer>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
