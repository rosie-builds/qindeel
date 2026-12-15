import { useEffect, useRef, useState } from 'react'

export const img = (name) => `${import.meta.env.BASE_URL}img/${name}.jpg`

export function Logo({ tone = 'ink' }) {
  const stroke = tone === 'light' ? 'var(--sand)' : 'var(--ink)'
  return (
    <svg className="brand__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 3.2c3.9 2.1 6.2 5.3 6.2 9.1V26H9.8V12.3c0-3.8 2.3-7 6.2-9.1Z"
        fill="none"
        stroke={stroke}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M6.5 26h19" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="16" cy="18.2" r="2.4" fill="var(--amber)" />
      <path d="M16 3.2V.9" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function Arrow({ size = 16 }) {
  return (
    <svg className="arrow-flip" width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M2.5 8h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true)
            io.disconnect()
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'is-in' : ''} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SectionHead({ eyebrow, title, lead, action, id }) {
  return (
    <div className="section-head">
      <div className="section-head__text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2" id={id}>
          {title}
        </h2>
        {lead && <p className="lead" style={{ marginTop: 20 }}>{lead}</p>}
      </div>
      {action}
    </div>
  )
}
