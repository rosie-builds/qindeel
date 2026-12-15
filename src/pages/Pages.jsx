import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'
import { img, Arrow, Reveal, SectionHead } from '../components/ui.jsx'
import { CTABand } from '../components/Footer.jsx'
import { projects } from '../content.js'

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="phero">
      <div className="wrap phero__inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

export function SolutionsPage() {
  const { t } = useI18n()
  const p = t.pages.solutions
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="section">
        <div className="wrap">
          {t.solutions.items.map((s, i) => (
            <Reveal key={s.no}>
              <article
                className="case"
                style={{ paddingBlock: 48, borderBottom: '1px solid var(--line)', gridTemplateColumns: i % 2 ? 'minmax(0,5fr) minmax(0,7fr)' : undefined }}
              >
                <figure className="case__fig" style={{ margin: 0, order: i % 2 ? 2 : 0 }}>
                  <img src={img(s.img)} alt={s.title} loading="lazy" style={{ height: 360 }} />
                  <figcaption>
                    {s.no} · {s.spec}
                  </figcaption>
                </figure>
                <div style={{ order: i % 2 ? 1 : 0 }}>
                  <span className="mono" style={{ color: 'var(--amber)' }}>{s.spec}</span>
                  <h2 style={{ marginTop: 14 }}>{s.title}</h2>
                  <p>{s.desc}</p>
                  {p.detail.map((d) => (
                    <p key={d.slice(0, 12)} style={{ color: 'var(--muted)', fontSize: 14.5 }}>
                      {d}
                    </p>
                  ))}
                  <Link to="/contact" className="link-arrow">
                    {t.nav.cta}
                    <Arrow />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="dark-block">
        <CTABand />
      </div>
    </>
  )
}

export function ProjectsPage() {
  const { t, lang } = useI18n()
  const p = t.pages.projects
  const [filter, setFilter] = useState('all')
  const list = filter === 'all' ? projects : projects.filter((x) => x.sector === filter)
  const keys = ['all', 'industrial', 'commercial', 'health', 'education', 'agri']
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="section">
        <div className="wrap">
          <div className="filters" role="group" aria-label="filter">
            {keys.map((k) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>
                {p.filters[k]}
                <span className="filters__count">
                  {k === 'all' ? projects.length : projects.filter((x) => x.sector === k).length}
                </span>
              </button>
            ))}
          </div>
          <div className="pgrid">
            {list.map((pr, i) => (
              <Reveal key={pr.id} className="pcard" delay={(i % 2) * 60}>
                <div className="pcard__fig">
                  <img src={img(pr.img)} alt={pr[lang].name} loading="lazy" />
                  <span className="pcard__tag">{p.filters[pr.sector]}</span>
                </div>
                <div className="pcard__meta">
                  <span>{pr[lang].city}</span>
                  <span>{pr.year}</span>
                </div>
                <h3>{pr[lang].name}</h3>
                <p>{pr[`${lang}_blurb`]}</p>
                <div className="pcard__stats">
                  <div>
                    <b>{pr.capacity}</b>
                    {p.unit}
                  </div>
                  <div>
                    <b>{pr.output}</b>
                    MWh / {lang === 'ar' ? 'سنة' : 'yr'}
                  </div>
                  <div>
                    <b>{pr.saving}</b>
                    {lang === 'ar' ? 'خفض الفاتورة' : 'bill cut'}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className="dark-block">
        <CTABand />
      </div>
    </>
  )
}

export function AboutPage() {
  const { t } = useI18n()
  const p = t.pages.about
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} />
      <section className="section">
        <div className="wrap story">
          <Reveal>
            {p.story.map((s) => (
              <p key={s.slice(0, 18)}>{s}</p>
            ))}
            <div className="chips">
              {p.certs.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80}>
            <figure className="story__fig" style={{ margin: 0 }}>
              <img src={img('team')} alt="" loading="lazy" />
              <figcaption>Rooftop survey · 10th of Ramadan · 2025</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow={p.eyebrow} title={p.timelineTitle} />
          <div className="timeline">
            {p.timeline.map((row) => (
              <div className="timeline__row" key={row.y}>
                <span className="timeline__y">{row.y}</span>
                <span className="timeline__t">{row.t}</span>
                <span className="timeline__d">{row.d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead title={p.teamTitle} />
          <div className="team">
            {p.team.map((m) => (
              <div className="team__card" key={m.name}>
                <div className="team__mono">{m.initials}</div>
                <b>{m.name}</b>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead title={p.valuesTitle} />
          <div className="values">
            {p.values.map((v) => (
              <div className="value" key={v.t}>
                <b>{v.t}</b>
                <p>{v.d}</p>
              </div>
            ))}
          </div>
          <div className="partners">
            {p.partners.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="dark-block">
        <CTABand />
      </div>
    </>
  )
}

export function ContactPage() {
  const { t } = useI18n()
  const p = t.pages.contact
  const [sent, setSent] = useState(false)
  const [errs, setErrs] = useState({})

  function submit(e) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const next = {}
    if (!String(fd.get('name') || '').trim()) next.name = p.form.required
    if (!String(fd.get('company') || '').trim()) next.company = p.form.required
    const phone = String(fd.get('phone') || '').trim()
    if (!phone) next.phone = p.form.required
    else if (!/^[0-9+\s-]{8,}$/.test(phone)) next.phone = p.form.phoneInvalid
    setErrs(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
      <section className="section">
        <div className="wrap contact">
          <div>
            {sent ? (
              <div className="form__ok">
                <b>{p.form.success}</b>
                <button className="link-arrow" type="button" onClick={() => setSent(false)}>
                  {p.form.again}
                  <Arrow />
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="form__row">
                  <div className="f">
                    <label htmlFor="name">{p.form.name}</label>
                    <input id="name" name="name" placeholder={p.form.namePh} />
                    {errs.name && <span className="f__err">{errs.name}</span>}
                  </div>
                  <div className="f">
                    <label htmlFor="company">{p.form.company}</label>
                    <input id="company" name="company" placeholder={p.form.companyPh} />
                    {errs.company && <span className="f__err">{errs.company}</span>}
                  </div>
                </div>
                <div className="form__row">
                  <div className="f">
                    <label htmlFor="phone">{p.form.phone}</label>
                    <input id="phone" name="phone" inputMode="tel" placeholder={p.form.phonePh} />
                    {errs.phone && <span className="f__err">{errs.phone}</span>}
                  </div>
                  <div className="f">
                    <label htmlFor="sector">{p.form.sector}</label>
                    <select id="sector" name="sector" defaultValue={p.form.sectorOptions[0]}>
                      {p.form.sectorOptions.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="f">
                  <label htmlFor="bill">{p.form.bill}</label>
                  <input id="bill" name="bill" inputMode="numeric" placeholder={p.form.billPh} />
                </div>
                <div className="f">
                  <label htmlFor="message">{p.form.message}</label>
                  <textarea id="message" name="message" placeholder={p.form.messagePh} />
                </div>
                <button className="btn btn--solid" type="submit">
                  {p.form.submit}
                  <Arrow />
                </button>
              </form>
            )}
          </div>

          <aside>
            <div className="info">
              <div className="info__block">
                <h4>{p.infoTitle}</h4>
                <p>{t.footer.address}</p>
                <p>
                  <a href="tel:+201000000000">{t.footer.phone}</a>
                </p>
                <p>
                  <a href="mailto:info@qindeel.energy">{t.footer.email}</a>
                </p>
              </div>
              <div className="info__block">
                <h4>{p.hoursTitle}</h4>
                <p>{t.footer.hours}</p>
              </div>
              <div className="info__block" style={{ borderBottom: 0 }}>
                <h4>{p.responseTitle}</h4>
                <p>{p.response}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
