import { useEffect, useState } from 'react'
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.mjs'
import BookOpen from 'lucide-react/dist/esm/icons/book-open.mjs'
import Github from 'lucide-react/dist/esm/icons/git-fork.mjs'
import GraduationCap from 'lucide-react/dist/esm/icons/graduation-cap.mjs'
import Linkedin from 'lucide-react/dist/esm/icons/contact.mjs'
import Mail from 'lucide-react/dist/esm/icons/mail.mjs'
import Search from 'lucide-react/dist/esm/icons/search.mjs'
import Workflow from 'lucide-react/dist/esm/icons/workflow.mjs'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectPage } from './components/ProjectPage'
import {
  achievements,
  coursework,
  gpa,
  leadershipExperience,
  projects,
  projectUrl,
  skillGroups,
  socialLinks,
  technicalExperience,
} from './portfolioData'
import './App.css'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function SectionIntro({ title }: { title: string }) {
  return (
    <div className="section-intro">
      <h2>{title}</h2>
    </div>
  )
}

function App({ projectSlug }: { projectSlug?: string }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
    root.style.colorScheme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07142B' : '#FFFFFF')
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme still applies for the current page.
    }
  }

  const project = projects.find((item) => item.slug === projectSlug)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} projectPage={Boolean(project)} />

      {project ? <ProjectPage project={project} /> : <HomePage />}
    </div>
  )
}

function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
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

      <section id="about" tabIndex={-1} className="section section-shell about-layout">
        <SectionIntro title="About me" />
        <p className="about-copy">At Penn State, I study computer science and mathematics and build visual retrieval for course materials. At Solytics Partners, I benchmarked RAG pipelines and built AI workflows for document editing, generation, and Q&amp;A.</p>
      </section>

      <section id="experience" tabIndex={-1} className="section section--tinted">
        <div className="section-shell">
          <SectionIntro title="Professional experience" />
          <div className="experience-list">
            {technicalExperience.map((item) => (
              <article className="experience-item" key={item.role}>
                <div className="experience-item__main">
                  <p className="experience-item__organization">{item.organization}</p>
                  <h3>{item.role}</h3>
                  <ul>
                    {item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                  </ul>
                </div>
                <div className="experience-item__meta"><span>{item.period}</span><span>{item.location}</span></div>
              </article>
            ))}
          </div>

        </div>
      </section>

      <section id="projects" tabIndex={-1} className="section section-shell">
        <SectionIntro title="Selected projects" />
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-case" key={project.title}>
              <div className="project-case__heading">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.overview}</p>
                <ul className="project-facts">{project.capabilities.slice(0, 3).map((capability) => <li key={capability}>{capability}</li>)}</ul>
                <p className="project-stack">{project.stack.join(' · ')}</p>
                <div className="project-actions">
                  <a className="button button--secondary" href={projectUrl(project.slug)} aria-label={`View project: ${project.title}`}>View Project <ArrowUpRight size={16} /></a>
                  {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="research" tabIndex={-1} className="section research">
        <div className="section-shell research__inner">
          <div className="research__story">
            <p className="eyebrow">Research · Penn State College of Engineering</p>
            <SectionIntro title="Multimodal retrieval for educational AI" />
            <p>Text-only search can miss evidence in diagrams, equations, code, and structured lecture materials. Our team combines text and visual retrieval to find relevant course evidence for educational AI.</p>
            <p><strong>My implementation:</strong> I built and integrated the ColQwen2.5 visual retrieval module, using multi-vector embeddings and late-interaction scoring to rank course pages.</p>
            <p><strong>Preliminary team findings:</strong> In the Penn State team’s initial evaluation of structured course materials, visual retrieval found at least one directly relevant page among the top five results in 90%+ of evaluated queries and achieved about 2× the ranking performance of the text-only baseline. These figures measure retrieval performance.</p>
            <p><strong>Ongoing research:</strong> We’re studying how the relevance and coverage of retrieved evidence affect AI-assisted learning.</p>
          </div>
          <figure className="architecture">
            <figcaption>Multimodal retrieval architecture</figcaption>
            <div className="architecture__stage">
              <BookOpen size={20} aria-hidden="true" />
              <strong>Educational course materials</strong>
            </div>
            <div className="architecture__connector" aria-hidden="true" />
            <div className="architecture__stage">
              <strong>Document processing</strong>
              <span>PDF text extraction, page rendering, and shared page IDs</span>
            </div>
            <div className="architecture__junction" aria-hidden="true" />
            <ul className="architecture__routes" role="list" aria-label="Parallel retrieval branches">
              <li>
                <Search size={17} aria-hidden="true" />
                <strong>BGE-M3</strong>
                <span>Text retrieval</span>
                <span>Dense and sparse representations</span>
              </li>
              <li className="architecture__route--visual">
                <Search size={17} aria-hidden="true" />
                <strong>ColQwen2.5</strong>
                <span>Visual retrieval</span>
                <span>Multi-vector embeddings and late interaction</span>
                <span className="architecture__credit">My implementation</span>
              </li>
            </ul>
            <div className="architecture__junction architecture__junction--merge" aria-hidden="true" />
            <div className="architecture__stage">
              <Workflow size={20} aria-hidden="true" />
              <strong>Reciprocal Rank Fusion (RRF)</strong>
              <span>Combines text and visual rankings</span>
            </div>
            <div className="architecture__connector" aria-hidden="true" />
            <div className="architecture__stage">
              <strong>Ranked course evidence</strong>
              <span>Relevant pages with source provenance</span>
            </div>
          </figure>
        </div>

        <article className="section-shell research__study" aria-labelledby="classroom-readiness-title">
          <p className="eyebrow">Research Study Contributor · Penn State University · <time dateTime="2026-09">September 2026</time></p>
          <h3 id="classroom-readiness-title">Classroom Readiness of AI-Generated Computing Videos: A Matched Evaluation</h3>
          <p>I participated in a study led by Dr. Suman Saha that compared AI-generated and human-created instructional videos using quantitative ratings and qualitative feedback.</p>
          <p>The study was accepted for poster presentation at ACM SIGCSE TS 2027 in Sacramento, California.</p>
          <a className="research__study-link" href="https://2027.sigcse-ts.acm.org/profile/sumansaha">
            Conference listing <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </section>

      <section id="education" tabIndex={-1} className="section section-shell">
        <SectionIntro title="Education" />
        <div className="education-layout">
          <div className="education-degree">
            <GraduationCap size={28} />
            <div>
              <h3>The Pennsylvania State University</h3>
              <p>College of Engineering &amp; Eberly College of Science</p>
              <p className="education-degree__program">Bachelor of Science in Computer Science and Mathematics</p>
              <span>Expected May 2028 · GPA: {gpa}</span>
            </div>
          </div>
          <div className="coursework"><h3>Relevant coursework</h3><ul>{coursework.map((course) => <li key={course}>{course}</li>)}</ul></div>
        </div>
      </section>

      <section id="leadership" className="section section--tinted">
        <div className="section-shell">
          <SectionIntro title="Leadership & campus involvement" />
          <div className="leadership-grid">
            {leadershipExperience.map((item) => (
              <article key={item.role}>
                <h3>{item.role}</h3>
                <span>{item.organization}</span>
                <p className="leadership-period">{item.period}</p>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section section-shell">
        <SectionIntro title="Technical skills" />
        <div className="skills">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.values.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" tabIndex={-1} className="contact">
        <div className="section-shell contact__inner">
          <h2>Contact</h2>
          <div className="contact__actions">
            <a className="button button--light" href={socialLinks.email}><Mail size={17} /> romeirranjan@gmail.com</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
          </div>
          <footer><span>© {new Date().getFullYear()} Romeir Ranjan</span><a href="#home">Back to top ↑</a></footer>
        </div>
      </section>
    </main>
  )
}

export default App
