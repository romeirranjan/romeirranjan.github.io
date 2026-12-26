import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs'
import ArrowUpRight from 'lucide-react/dist/esm/icons/arrow-up-right.mjs'
import type { Project } from '../portfolioData'

export function ProjectPage({ project }: { project: Project }) {
  const home = import.meta.env.BASE_URL

  return (
    <main id="main-content" tabIndex={-1} className="section section-shell case-study">
      <a className="text-link" href={`${home}#projects`}><ArrowLeft size={16} /> Selected projects</a>
      <header className="case-study__header">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p>{project.overview}</p>
        {project.link && (
          <a className="button button--secondary" href={project.link} target="_blank" rel="noreferrer">
            View GitHub repository <ArrowUpRight size={16} />
          </a>
        )}
      </header>
      <div className="case-study__layout">
        <div className="case-study__sections">
          {project.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
        <aside className="case-study__facts" aria-label="Project details">
          <h2>System capabilities</h2>
          <ul>{project.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
          <h2>Technology stack</h2>
          <p>{project.stack.join(' · ')}</p>
        </aside>
      </div>
      <a className="text-link case-study__back" href={`${home}#projects`}><ArrowLeft size={16} /> Back to selected projects</a>
    </main>
  )
}
