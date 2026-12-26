import { useEffect, useRef, useState } from 'react'
import Download from 'lucide-react/dist/esm/icons/download.mjs'
import Menu from 'lucide-react/dist/esm/icons/menu.mjs'
import Moon from 'lucide-react/dist/esm/icons/moon.mjs'
import Sun from 'lucide-react/dist/esm/icons/sun.mjs'
import X from 'lucide-react/dist/esm/icons/x.mjs'
import { navigation, resumeUrl } from '../portfolioData'

type NavbarProps = { theme: 'light' | 'dark'; onToggleTheme: () => void; projectPage?: boolean }

export function Navbar({ theme, onToggleTheme, projectPage }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const home = projectPage ? import.meta.env.BASE_URL : ''

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <a className="wordmark" href={`${home}#home`} aria-label="Romeir Ranjan, home">
        <span className="wordmark__mark">RR</span>
        <span>Romeir Ranjan</span>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {navigation.map((item) => <a href={home + item.href} key={item.label}>{item.label}</a>)}
      </nav>

      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
        <a className="resume-button" href={resumeUrl} target="_blank" rel="noreferrer"><Download size={15} /> Resume</a>
        <button ref={menuButton} className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {navigation.map((item) => (
          <a href={home + item.href} key={item.label} onClick={() => {
            setOpen(false)
            if (!projectPage) document.getElementById(item.href.slice(1))?.focus({ preventScroll: true })
          }}>{item.label}</a>
        ))}
      </nav>
    </header>
  )
}
