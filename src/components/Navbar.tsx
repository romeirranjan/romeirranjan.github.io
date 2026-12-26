import { useEffect, useState } from 'react'
import Download from 'lucide-react/dist/esm/icons/download.mjs'
import Menu from 'lucide-react/dist/esm/icons/menu.mjs'
import Moon from 'lucide-react/dist/esm/icons/moon.mjs'
import Sun from 'lucide-react/dist/esm/icons/sun.mjs'
import X from 'lucide-react/dist/esm/icons/x.mjs'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { navigation, resume } from '../portfolioData'

type NavbarProps = { theme: 'light' | 'dark'; onToggleTheme: () => void }

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Romeir Ranjan, home">
        <span className="wordmark__mark">RR</span>
        <span>Romeir Ranjan</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
      </nav>

      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        {resume.available ? (
          <a className="resume-button" href={resume.href} target="_blank" rel="noreferrer"><Download size={15} /> Resume</a>
        ) : (
          <button className="resume-button resume-button--unavailable" type="button" disabled title="Resume PDF not yet available"><Download size={15} /> Resume</button>
        )}
        <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {navigation.map((item) => <a href={item.href} key={item.label} onClick={() => setOpen(false)}>{item.label}</a>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
