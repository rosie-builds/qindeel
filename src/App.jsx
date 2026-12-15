import { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import { SolutionsPage, ProjectsPage, AboutPage, ContactPage } from './pages/Pages.jsx'
import { useI18n } from './i18n.jsx'

function ScrollTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}

function Title() {
  const { pathname } = useLocation()
  const { t, lang } = useI18n()
  useEffect(() => {
    const map = {
      '/': t.meta.title,
      '/solutions': `${t.pages.solutions.title} — ${t.brand.name}`,
      '/projects': `${t.pages.projects.title} — ${t.brand.name}`,
      '/about': `${t.pages.about.eyebrow} — ${t.brand.name}`,
      '/contact': `${t.pages.contact.eyebrow} — ${t.brand.name}`,
    }
    document.title = map[pathname] || t.meta.title
    const desc = document.querySelector('meta[name=description]')
    if (desc) desc.setAttribute('content', t.meta.desc)
  }, [pathname, lang, t])
  return null
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <a href="#main" className="skip">تخطي إلى المحتوى</a>
      <Header />
      <ScrollTop />
      <Title />
      <main id="main" className="page" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <div className="dark-block">
        <Footer />
      </div>
    </>
  )
}
