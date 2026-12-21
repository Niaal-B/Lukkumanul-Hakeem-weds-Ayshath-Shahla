import { useEffect, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { invitation as inv } from './invitation.js'

// Pinyon Script's capital C reads like an E, so swap it for Arizonia's
function withAltC(text) {
  return text.split(/(C)/).map((part, i) =>
    part === 'C' ? <span key={i} className="c-alt">C</span> : part,
  )
}

// The script names never wrap, so long names shrink to fit. Both names share
// one size (set by the longer) so they stay balanced. 17 chars fits at full size.
const nameFit = Math.min(1, 17 / Math.max(inv.groom.name.length, inv.bride.name.length))

function Name({ children, as: Tag = 'h1' }) {
  return (
    <Tag className="name" style={{ '--fit': nameFit }}>
      <span className="shine">{withAltC(children)}</span>
      <span className="glow" aria-hidden="true">{withAltC(children)}</span>
    </Tag>
  )
}

// thin gold line – diamond – line
function Divider() {
  return <span className="divider" aria-hidden="true"><i /></span>
}

function Lineage({ lines }) {
  return (
    <p className="lineage">
      {lines.map((line, i) => (
        <span key={i}>{i > 0 && <br />}{line}</span>
      ))}
    </p>
  )
}

export default function App() {
  const skipIntro = typeof location !== 'undefined' && location.hash === '#open'
  const [coverState, setCoverState] = useState(skipIntro ? 'gone' : 'shown') // shown | opening | gone
  const [hintVisible, setHintVisible] = useState(false)
  const scrollerRef = useRef(null)
  const timers = useRef([])

  useEffect(() => {
    const root = document.documentElement
    if (skipIntro) {
      root.classList.add('no-intro')
      root.classList.remove('covered')
    }
    return () => timers.current.forEach(clearTimeout)
  }, [skipIntro])

  function showScrollHint() {
    const s = scrollerRef.current
    if (!s) return
    const more = s.scrollHeight - s.clientHeight
    if (more > 60 && s.scrollTop < 40) setHintVisible(true)
  }

  function open() {
    if (coverState !== 'shown') return
    setCoverState('opening')
    timers.current.push(
      setTimeout(() => document.documentElement.classList.remove('covered'), 1000),
      setTimeout(() => setCoverState('gone'), 1850),
      setTimeout(showScrollHint, 2300),
    )
  }

  function onScroll() {
    if (scrollerRef.current.scrollTop > 40) setHintVisible(false)
  }

  return (
    <>
      {coverState !== 'gone' && (
        <div
          className={'cover' + (coverState === 'opening' ? ' opening' : '')}
          role="button"
          tabIndex={0}
          aria-label="Open the invitation"
          onClick={open}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() }
          }}
        >
          <span className="cover-panel">
            <span className="frame" aria-hidden="true" />
            <span className="cover-title">{inv.cover.title}</span>
            <span className="cover-couple">
              <Name as="span">{inv.groom.name}</Name>
              <span className="cover-and">&amp;</span>
              <Name as="span">{inv.bride.name}</Name>
              <Divider />
              <span className="cover-date">{inv.cover.date}</span>
            </span>
            <span className="cover-foot">
              <span className="cover-name">{inv.cover.family}</span>
              <span className="cover-hint">{inv.cover.hint}</span>
            </span>
          </span>
        </div>
      )}

      <main className="card">
        <div className="frame" aria-hidden="true" />

        <div className="scroller" ref={scrollerRef} onScroll={onScroll}>
          <div className="content">
            <p className="bismillah">{inv.bismillah}</p>
            <Divider />

            <p className="host">
              <strong className="host-name">{inv.host.name}</strong><br />
              {inv.host.place}
              {inv.host.people?.length > 0 && (
                <span className="host-people">
                  {inv.host.people.map((line) => <span key={line}>{line}</span>)}
                </span>
              )}
            </p>

            <p className="invite">{inv.invite}</p>

            <section className="couple">
              <Name>{inv.groom.name}</Name>
              <Lineage lines={inv.groom.lineage} />

              <p className="with">with</p>

              <Name>{inv.bride.name}</Name>
              <Lineage lines={inv.bride.lineage} />
            </section>

            <Divider />
            <section className="details">
              <p>{inv.details.opener}</p>
              <p className="date">
                {inv.details.day} <strong>{inv.details.date}</strong>{' '}
                <span style={{ whiteSpace: 'nowrap' }}>{inv.details.hijri}</span>
              </p>
              <p><strong>{inv.details.event.label}</strong> {inv.details.event.text}</p>
              {inv.details.note && <p>{inv.details.note}</p>}
            </section>

            <p className="contact">
              Contact :{' '}
              {inv.contacts.map((c, i) => (
                <span key={i}>{i > 0 && ' / '}<a href={`tel:${c.tel}`}>{c.label}</a></span>
              ))}
            </p>
          </div>

          <a className="location" href={inv.mapUrl} target="_blank" rel="noopener" aria-label="Open location in Google Maps">
            <span className="label">Location</span>
            <QRCodeSVG value={inv.mapUrl} level="M" bgColor="transparent" fgColor="currentColor" aria-hidden="true" />
          </a>
        </div>

        <div className={'scroll-hint' + (hintVisible ? ' show' : '')} aria-hidden="true">
          <span>Scroll</span><span className="chev" />
        </div>
      </main>
    </>
  )
}
