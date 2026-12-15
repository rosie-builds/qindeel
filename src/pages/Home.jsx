import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n.jsx'
import { img, Arrow, Reveal, SectionHead } from '../components/ui.jsx'
import { CTABand } from '../components/Footer.jsx'

function Hero() {
  const { t } = useI18n()
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__text">
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1>
            <span>{t.hero.titleA}</span>
            <span className="hero__accent">{t.hero.titleB}</span>
          </h1>
          <p className="hero__sub">{t.hero.sub}</p>
          <div className="hero__actions">
            <a href="#calculator" className="btn btn--solid">
              {t.hero.ctaPrimary}
              <Arrow />
            </a>
            <Link to="/projects" className="btn btn--ghost">
              {t.hero.ctaSecondary}
            </Link>
          </div>
          <ul className="hero__facts">
            {t.hero.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="hero__media">
          <figure className="hero__figure" style={{ margin: 0 }}>
            <img src={img('hero')} alt={t.hero.caption} width="1672" height="941" fetchPriority="high" />
          </figure>
          <div className="hero__caption">
            <span>{t.hero.caption}</span>
            <span className="hero__coords">31.74°N / 31.65°E</span>
          </div>
        </div>
      </div>

      <div className="wrap">
        <dl className="hero__meta">
          {t.hero.meta.map((m) => (
            <div key={m.label}>
              <dt>
                {m.value}
                <small>{m.unit}</small>
              </dt>
              <dd>{m.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Strip() {
  const { t } = useI18n()
  return (
    <div className="strip">
      <div className="wrap strip__inner">
        <span className="strip__label">{t.sectors.label}</span>
        <ul className="strip__items">
          {t.sectors.items.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Solutions() {
  const { t } = useI18n()
  return (
    <section className="section" id="solutions">
      <div className="wrap">
        <Reveal>
          <SectionHead
            eyebrow={t.solutions.eyebrow}
            title={t.solutions.title}
            lead={t.solutions.lead}
            action={
              <Link to="/solutions" className="link-arrow" style={{ whiteSpace: 'nowrap' }}>
                {t.solutions.all}
                <Arrow />
              </Link>
            }
          />
        </Reveal>

        <div className="sol-list">
          {t.solutions.items.map((s, i) => (
            <Reveal key={s.no} delay={i * 40}>
              <Link to="/solutions" className="sol-row">
                <span className="sol-row__no">{s.no}</span>
                <span className="sol-row__title">{s.title}</span>
                <span className="sol-row__desc">{s.desc}</span>
                <span className="sol-row__thumb">
                  <img src={img(s.img)} alt="" loading="lazy" />
                </span>
                <span className="sol-row__arrow">
                  <Arrow size={18} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const { t } = useI18n()
  const max = Math.max(...t.stats.bars.map((b) => b.value))
  return (
    <section className="band">
      <div className="wrap band__inner">
        <div>
          <span className="eyebrow">{t.stats.eyebrow}</span>
          <h2>{t.stats.title}</h2>
          <p>{t.stats.body}</p>
          <Link to="/projects" className="link-arrow" style={{ marginTop: 32, color: 'var(--amber-2)' }}>
            {t.hero.ctaSecondary}
            <Arrow />
          </Link>
        </div>
        <div>
          <dl className="band__nums">
            {t.stats.items.map((s) => (
              <div key={s.label}>
                <dt>
                  {s.value}
                  <small>{s.unit}</small>
                </dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="chart">
            <div className="chart__head">
              <span>{t.stats.chartTitle}</span>
              <span>{t.stats.chartUnit}</span>
            </div>
            {t.stats.bars.map((b) => (
              <div className="chart__row" key={b.name}>
                <span className="chart__name">{b.name}</span>
                <span className="chart__val">{b.value.toFixed(1)}</span>
                <span className="chart__track">
                  <span className="chart__fill" style={{ width: `${(b.value / max) * 100}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Featured() {
  const { t } = useI18n()
  return (
    <section className="section">
      <div className="wrap case">
        <Reveal>
          <figure className="case__fig" style={{ margin: 0 }}>
            <img src={img('farm')} alt={t.featured.title} loading="lazy" />
            <figcaption>Nubaria · 4.1 ha · 4,320 modules</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={80}>
          <span className="eyebrow">{t.featured.eyebrow}</span>
          <h2>{t.featured.title}</h2>
          {t.featured.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <dl>
            {t.featured.specs.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
          <Link to="/projects" className="link-arrow">
            {t.featured.link}
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Calculator() {
  const { t, num } = useI18n()
  const [bill, setBill] = useState(45000)
  const [tariff, setTariff] = useState(2.4)
  const [roof, setRoof] = useState(1200)

  const out = useMemo(() => {
    const yearlyKwh = (bill / tariff) * 12
    const needKw = yearlyKwh / 1700
    const maxKw = roof / 5
    const kw = Math.max(0, Math.min(needKw, maxKw))
    const yearly = kw * 1700
    const savings = yearly * tariff * 0.95
    const cost = kw * 18000
    return {
      kw,
      yearly,
      savings,
      payback: savings > 0 ? cost / savings : 0,
      area: kw * 5,
      capped: needKw > maxKw,
    }
  }, [bill, tariff, roof])

  const rows = [
    { label: t.calc.results.size, value: num(out.kw, 0), unit: t.calc.results.sizeUnit },
    { label: t.calc.results.yearly, value: num(out.yearly / 1000, 1), unit: t.calc.results.yearlyUnit },
    { label: t.calc.results.payback, value: num(out.payback, 1), unit: t.calc.results.paybackUnit },
    { label: t.calc.results.area, value: num(out.area, 0), unit: t.calc.results.areaUnit },
  ]

  return (
    <section className="calc" id="calculator">
      <div className="wrap section--tight" style={{ paddingBlock: 96 }}>
        <Reveal>
          <SectionHead eyebrow={t.calc.eyebrow} title={t.calc.title} lead={t.calc.lead} />
        </Reveal>

        <div className="calc__grid">
          <div className="calc__inputs">
            <div className="field">
              <div className="field__top">
                <label className="field__label" htmlFor="bill">
                  {t.calc.billLabel}
                </label>
                <span className="field__unit">{t.calc.billUnit}</span>
              </div>
              <div className="field__value">
                <input
                  id="bill"
                  type="number"
                  inputMode="numeric"
                  value={bill}
                  min={5000}
                  max={500000}
                  step={1000}
                  onChange={(e) => setBill(Math.min(500000, Math.max(0, Number(e.target.value) || 0)))}
                />
              </div>
              <input
                type="range"
                aria-label={t.calc.billLabel}
                min={5000}
                max={500000}
                step={1000}
                value={bill}
                onChange={(e) => setBill(Number(e.target.value))}
              />
            </div>

            <div className="field">
              <div className="field__top">
                <label className="field__label" htmlFor="tariff">
                  {t.calc.tariffLabel}
                </label>
                <span className="field__unit">{t.calc.tariffUnit}</span>
              </div>
              <div className="field__value">
                <input
                  id="tariff"
                  type="number"
                  inputMode="decimal"
                  value={tariff}
                  min={0.5}
                  max={6}
                  step={0.05}
                  onChange={(e) => setTariff(Math.min(6, Math.max(0.1, Number(e.target.value) || 0)))}
                />
              </div>
              <input
                type="range"
                aria-label={t.calc.tariffLabel}
                min={0.5}
                max={6}
                step={0.05}
                value={tariff}
                onChange={(e) => setTariff(Number(e.target.value))}
              />
            </div>

            <div className="field" style={{ marginBottom: 8 }}>
              <div className="field__top">
                <label className="field__label" htmlFor="roof">
                  {t.calc.roofLabel}
                </label>
                <span className="field__unit">{t.calc.roofUnit}</span>
              </div>
              <div className="field__value">
                <input
                  id="roof"
                  type="number"
                  inputMode="numeric"
                  value={roof}
                  min={100}
                  max={20000}
                  step={50}
                  onChange={(e) => setRoof(Math.min(20000, Math.max(0, Number(e.target.value) || 0)))}
                />
              </div>
              <input
                type="range"
                aria-label={t.calc.roofLabel}
                min={100}
                max={8000}
                step={50}
                value={roof}
                onChange={(e) => setRoof(Number(e.target.value))}
              />
            </div>

            {out.capped && <p className="calc__warn">{t.calc.cap}</p>}
          </div>

          <div className="calc__out">
            <span className="mono">{t.calc.results.save}</span>
            <div className="calc__big">
              <b>{num(out.savings, 0)}</b>
              <span>{t.calc.results.saveUnit}</span>
            </div>
            <div className="calc__grid2">
              {rows.map((r) => (
                <div className="calc__cell" key={r.label}>
                  <em>{r.label}</em>
                  <b>
                    {r.value}
                    <small>{r.unit}</small>
                  </b>
                </div>
              ))}
            </div>
            <p className="calc__note">{t.calc.note}</p>
          </div>
        </div>

        <div className="calc__foot">
          <span className="mono" style={{ color: 'var(--muted)' }}>
            1 kWp → 1,700 kWh / year · EGP 18,000 / kWp · 5 m² per kWp
          </span>
          <Link to="/contact" className="btn btn--solid">
            {t.calc.cta}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}

function Process() {
  const { t } = useI18n()
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <SectionHead eyebrow={t.process.eyebrow} title={t.process.title} lead={t.process.lead} />
        </Reveal>
        <div className="proc">
          {t.process.steps.map((s, i) => (
            <Reveal key={s.no} className="proc__step" delay={i * 60}>
              <span className="proc__no">{s.no}</span>
              <h3 className="proc__title">{s.title}</h3>
              <p className="proc__desc">{s.desc}</p>
              <span className="proc__dur">{s.dur}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Quotes() {
  const { t } = useI18n()
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal>
          <SectionHead eyebrow={t.quotes.eyebrow} title={t.quotes.title} />
        </Reveal>
        <div className="quotes">
          {t.quotes.items.map((q, i) => (
            <Reveal key={q.name} className="quote" delay={i * 70}>
              <span className="quote__mark">”</span>
              <p>{q.text}</p>
              <footer>
                <b>{q.name}</b>
                {q.role}
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Strip />
      <Solutions />
      <Stats />
      <Featured />
      <Calculator />
      <Process />
      <Quotes />
      <div className="dark-block">
        <CTABand />
      </div>
    </>
  )
}
