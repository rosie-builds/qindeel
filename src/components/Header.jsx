import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'
import { Logo, Arrow } from './ui.jsx'

export default function Header() {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    { to: '/solutions', label: t.nav.solutions },
    { to: '/projects', label: t.nav.projects },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ]

  const Lang = (
    <div className="lang" role="group" aria-label="Language">
      <button type="button" aria-pressed={lang === 'ar'} onClick={() => setLang('ar')} aria-label="العربية">
        ع
      </button>
      <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')} aria-label="English">
        EN
      </button>
    </div>
  )

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="wrap hdr">
          <Link to="/" className="brand" aria-label={t.brand.name}>
            <Logo />
            <span>
              <span className="brand__name">{t.brand.name}</span>
              <span className="brand__sub">{t.brand.sub}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className="nav__link">
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hdr__right">
            {Lang}
            <Link to="/contact" className="btn btn--solid btn--sm">
              {t.nav.cta}
            </Link>
            <button className="burger" type="button" onClick={() => setOpen(true)} aria-label="menu" aria-expanded={open}>
              <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                <path d="M0 1h18M0 7h18M0 13h12" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="sheet" data-open={open} role="dialog" aria-modal="true" aria-label="menu">
        <div className="sheet__top">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <Logo />
            <span>
              <span className="brand__name">{t.brand.name}</span>
              <span className="brand__sub">{t.brand.sub}</span>
            </span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {Lang}
            <button className="burger" type="button" onClick={() => setOpen(false)} aria-label="close">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>
        </div>
        <nav className="sheet__links">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
              <Arrow />
            </Link>
          ))}
        </nav>
        <div className="sheet__foot">
          <Link to="/contact" className="btn btn--solid" onClick={() => setOpen(false)}>
            {t.nav.cta}
          </Link>
          <a href="tel:+201000000000" className="mono">
            {t.footer.phone}
          </a>
        </div>
      </div>
    </>
  )
}
