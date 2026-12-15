import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'
import { Logo } from './ui.jsx'

export function CTABand() {
  const { t } = useI18n()
  return (
    <section className="wrap cta" aria-labelledby="cta-title">
      <div>
        <h2 id="cta-title">{t.cta.title}</h2>
        <p>{t.cta.body}</p>
      </div>
      <div className="cta__actions">
        <Link to="/contact" className="btn btn--amber">
          {t.cta.primary}
        </Link>
        <a href="tel:+201000000000" className="btn btn--light">
          {t.cta.secondary}
        </a>
      </div>
    </section>
  )
}

export default function Footer() {
  const { t } = useI18n()
  const f = t.footer
  const solutionRoutes = ['/solutions', '/solutions', '/solutions', '/solutions', '/solutions', '/solutions']
  const companyRoutes = ['/about', '/projects', '/about', '/about', '/about']

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Link to="/" className="brand">
              <Logo tone="light" />
              <span>
                <span className="brand__name">{t.brand.name}</span>
                <span className="brand__sub">{t.brand.sub}</span>
              </span>
            </Link>
            <p className="footer__blurb">{f.blurb}</p>
          </div>

          {f.cols.map((col, ci) => (
            <div className="footer__col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l, i) => (
                  <li key={l}>
                    <Link to={ci === 0 ? solutionRoutes[i] : companyRoutes[i]}>{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__col">
            <h4>{f.contactTitle}</h4>
            <address className="footer__addr">
              {f.address}
              <br />
              <a href="tel:+201000000000">{f.phone}</a>
              <br />
              <a href="mailto:info@qindeel.energy">{f.email}</a>
              <br />
              <span style={{ fontSize: 12.5 }}>{f.hours}</span>
            </address>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__legal">{f.legal}</span>
          <span className="footer__cert">{f.cert}</span>
          <span className="footer__links">
            {f.legalLinks.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}
