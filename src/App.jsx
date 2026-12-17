import { useEffect, useRef, useState } from 'react'
import { wedding } from './weddingData.js'

const couple = wedding.couple
const weddingDate = new Date(wedding.date.iso)

function Arrow({ diagonal = false }) {
  return (
    <svg aria-hidden="true" className={`arrow${diagonal ? ' arrow-diagonal' : ''}`} viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function Flower() {
  return (
    <svg aria-hidden="true" className="flower" viewBox="0 0 44 44" fill="none">
      <path d="M22 4c3.5 6.2 4.7 11 0 18-4.7-7-3.5-11.8 0-18Zm0 36c-3.5-6.2-4.7-11 0-18 4.7 7 3.5 11.8 0 18ZM4 22c6.2-3.5 11-4.7 18 0-7 4.7-11.8 3.5-18 0Zm36 0c-6.2 3.5-11 4.7-18 0 7-4.7 11.8-3.5 18 0Z" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="22" cy="22" r="2" fill="currentColor" />
    </svg>
  )
}

function Heart() {
  return (
    <svg aria-hidden="true" className="heart-icon" viewBox="0 0 24 24" fill="none">
      <path d="M20.2 8.8c0 4.1-8.2 10-8.2 10s-8.2-5.9-8.2-10a4.4 4.4 0 0 1 8.2-2.2 4.4 4.4 0 0 1 8.2 2.2Z" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function Countdown({ compact = false }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const left = Math.max(0, weddingDate.getTime() - now)
  const units = [
    [Math.floor(left / 86400000), 'Days'],
    [Math.floor(left / 3600000) % 24, 'Hours'],
    [Math.floor(left / 60000) % 60, 'Minutes'],
    [Math.floor(left / 1000) % 60, 'Seconds'],
  ]
  return (
    <div className={`countdown${compact ? ' compact' : ''}`}>
      {units.map(([value, label]) => (
        <div className="count-unit" key={label}>
          <span className="count-number">{String(value).padStart(2, '0')}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

function Header({ isHome }) {
  const [open, setOpen] = useState(false)
  const links = [['Our story', '/story'], ['The day', '/details'], ['Gallery', '/gallery']]
  return (
    <header className={`site-header${isHome ? '' : ' page-header'}`}>
      <a className="brand" href="/" aria-label={`${couple.initials} home`}>{couple.initials}<Heart /><i>.</i></a>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(!open)}><span /><span /></button>
      <nav className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-rsvp" href="/rsvp" onClick={() => setOpen(false)}>Kindly reply <Heart /></a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow"><Heart /> A celebration of love</span>
        <p className="hero-intro">Together with our families,</p>
        <h1>{couple.firstNameOne}<span>&amp;</span>{couple.firstNameTwo}</h1>
        <p className="hero-message">invite you to join us as we begin<br />our greatest adventure yet.</p>
        <div className="hero-date"><span>{wedding.date.weekday}</span><i />{wedding.date.short}<i /><span>{wedding.location.name}</span></div>
        <a className="button button-dark" href="/rsvp">Save your seat <Arrow /></a>
        <div className="hero-countdown"><span className="count-caption">Counting down to forever</span><Countdown compact /></div>
      </div>
      <div className="hero-portrait">
        <img src={wedding.heroImage} alt="Shayo and Christiana in their wedding attire" fetchPriority="high" />
        <div className="portrait-caption"><span>Two hearts, one beautiful beginning</span><span>{wedding.date.short}</span></div>
        <div className="portrait-stamp"><Flower /><span>With love,</span><strong>{couple.initials}</strong></div>
      </div>
      <a className="scroll-cue" href="/story">Discover our story <i /></a>
    </section>
  )
}

function Story() {
  return (
    <section className="story section-pad" id="story">
      <figure className="story-photo" data-reveal="left"><img src={wedding.storyImage} alt={`A portrait of ${couple.firstNameOne} and ${couple.firstNameTwo}`} loading="lazy" /><figcaption>The beginning of our always</figcaption></figure>
      <div className="story-copy" data-reveal="right">
        <span className="eyebrow"><Heart /> Our story</span>
        <h2>A little bit of fate,<br /><em>a whole lot of love.</em></h2>
        {wedding.story.map((text) => <p key={text}>{text}</p>)}
        <span className="signature">{couple.firstNameOne} &amp; {couple.firstNameTwo}</span>
      </div>
    </section>
  )
}

function EventCard({ event, index }) {
  return (
    <article className="event-card" data-reveal="up" style={{ '--reveal-delay': `${index * 120}ms` }}>
      <span className="event-number">0{index + 1}</span>
      <span className="eyebrow event-label"><i /> {event.label}</span>
      <h3>{event.title}</h3>
      <div className="event-details">
        <p><span className="meta-label">Date</span><span className="event-value">{wedding.date.weekday}, {wedding.date.short}</span></p>
        <p><span className="meta-label">Time</span><span className="event-value">{event.time}</span></p>
        <p><span className="meta-label">Venue</span><span className="event-value">{event.venue}<br /><small>{event.address}</small></span></p>
      </div>
      <a className="text-link" href={event.mapUrl} target="_blank" rel="noreferrer">Get directions <Arrow diagonal /></a>
    </article>
  )
}

function Events() {
  return (
    <section className="events section-pad" id="events">
      <div className="section-heading" data-reveal="up"><span className="eyebrow"><i /> The day</span><h2>One day. A lifetime<br /><em>of memories.</em></h2><p>We would be honoured to have you with us for every moment.</p></div>
      <div className="event-list">{wedding.events.map((event, index) => <EventCard event={event} index={index} key={event.label} />)}</div>
      <div className="event-note" data-reveal="up"><Flower /><p>Come as you are, ready to celebrate.<br />We’ll take care of the rest.</p></div>
    </section>
  )
}

function Gallery() {
  const [active, setActive] = useState(null)
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (!active) return undefined

    closeButtonRef.current?.focus()
    document.body.classList.add('lightbox-open')

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActive(null)
        return
      }

      if (event.key !== 'Tab') return

      const focusable = dialogRef.current?.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('lightbox-open')
      triggerRef.current?.focus()
    }
  }, [active])
  return (
    <section className="gallery section-pad" id="gallery">
      <div className="gallery-heading" data-reveal="up"><div><span className="eyebrow"><Heart /> Little moments, big love</span><h2>Love, in <em>every frame.</em></h2></div><span className="gallery-index">A glimpse into our world&nbsp; · &nbsp;01—06</span></div>
      <div className="gallery-grid">
        {wedding.gallery.map((item, index) => <button type="button" data-reveal="up" style={{ '--reveal-delay': `${(index % 3) * 90}ms` }} className={`gallery-item ${item.className}`} onClick={(event) => { triggerRef.current = event.currentTarget; setActive({ ...item, index }) }} key={item.src} aria-label={`View photo ${index + 1}: ${item.alt}`}><img src={item.src} alt={item.alt} loading="lazy" /><span>0{index + 1}</span></button>)}
      </div>
      {active && <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`Wedding photo: ${active.alt}`} onClick={() => setActive(null)}><button ref={closeButtonRef} type="button" className="lightbox-close" aria-label="Close photo" onClick={() => setActive(null)}>×</button><img src={active.src} alt={active.alt} onClick={(event) => event.stopPropagation()} /><span>{active.alt} &nbsp;·&nbsp; 0{active.index + 1}</span></div>}
    </section>
  )
}

function RSVP() {
  const [sentMessage, setSentMessage] = useState(null)
  const [attendance, setAttendance] = useState('yes')
  function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    window.dispatchEvent(new CustomEvent('wedding-rsvp', { detail: data }))
    const message = [
      `Wedding RSVP — ${couple.firstNameOne} & ${couple.firstNameTwo}`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `Attendance: ${data.attendance === 'yes' ? 'Joyfully accepts' : 'Regretfully declines'}`,
      `Guests: ${data.attendance === 'yes' ? data.guests : '0'}`,
      `Note: ${data.message || '—'}`,
    ].join('\n')
    event.currentTarget.reset()
    setAttendance('yes')
    setSentMessage(message)
  }
  return (
    <section className="rsvp section-pad" id="rsvp">
      <div className="rsvp-intro" data-reveal="left"><span className="eyebrow eyebrow-light"><i /> The best day is better with you</span><h2>Will you join<br />us <em>for always?</em></h2><p>Kindly let us know by {wedding.date.replyBy}. We can’t wait to celebrate with you.</p><Flower /><a className="rsvp-email" href={`mailto:${wedding.contact.email}`}>Questions? Write to us <Arrow diagonal /></a></div>
      <div className="rsvp-form-wrap" data-reveal="right">
        {sentMessage ? <div className="success" role="status" aria-live="polite"><Flower /><span className="eyebrow">From the bottom of our hearts</span><h3>Your reply is ready, <em>with love.</em></h3><p>Choose a WhatsApp contact, then tap Send in WhatsApp. To notify both, send your reply to each number.</p><div className="whatsapp-links">{wedding.contact.whatsappNumbers.map((phone) => <a className="button button-whatsapp" href={`https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(sentMessage)}`} target="_blank" rel="noreferrer" key={phone}>WhatsApp {phone} <Arrow diagonal /></a>)}</div><button className="text-link" type="button" onClick={() => setSentMessage(null)}>Send another reply <Arrow /></button></div> : (
          <form className="rsvp-form" onSubmit={submit}>
            <div className="form-heading"><span className="eyebrow">A little note back</span><h3>Kindly reply</h3></div>
            <label className="field"><span>Your full name <b>*</b></span><input name="name" autoComplete="name" placeholder="As it appears on your invitation" required /></label>
            <label className="field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="Your preferred contact number" required /></label>
            <fieldset className="attendance"><legend>Will you be joining us? <b>*</b></legend>
              <label className={attendance === 'yes' ? 'attendance-option selected' : 'attendance-option'}><input type="radio" name="attendance" value="yes" checked={attendance === 'yes'} onChange={() => setAttendance('yes')} /><span>Joyfully accepts</span></label>
              <label className={attendance === 'no' ? 'attendance-option selected' : 'attendance-option'}><input type="radio" name="attendance" value="no" checked={attendance === 'no'} onChange={() => setAttendance('no')} /><span>Regretfully declines</span></label>
            </fieldset>
            <label className={`field guests${attendance === 'no' ? ' disabled' : ''}`}><span>Number of guests, including you</span><select name="guests" defaultValue="1" disabled={attendance === 'no'}>{[1, 2, 3, 4, 5, 6].map((n) => <option value={n} key={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select></label>
            <label className="field"><span>A note for the couple <small>Optional</small></span><textarea name="message" rows="3" placeholder="A wish, a song request, or a little love…" /></label>
            <button type="submit" className="button button-gold">Prepare WhatsApp reply <Arrow /></button>
            <p className="form-footnote">Your details are shared only after you open WhatsApp and tap Send.</p>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><span className="footer-name">{couple.firstNameOne} <i>&amp;</i> {couple.firstNameTwo}</span><Heart /><a href="/">Back to the beginning ↑</a></div><div className="footer-bottom"><span>{wedding.date.short} &nbsp;·&nbsp; {wedding.location.address}</span><span className="footer-love">Made with love, for love.</span><div><a href={wedding.contact.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={`mailto:${wedding.contact.email}`}>Say hello</a><span>{wedding.contact.hashtag}</span></div></div></footer>
}

export default function App() {
  const appRef = useRef(null)
  const route = window.location.pathname.replace(/\/+$/, '') || '/'
  const isHome = route === '/'

  useEffect(() => {
    const targets = appRef.current?.querySelectorAll('[data-reveal]')
    if (!targets?.length) return undefined

    if (!('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' })

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  let page
  switch (route) {
    case '/story':
      page = <Story />
      break
    case '/details':
      page = <Events />
      break
    case '/gallery':
      page = <Gallery />
      break
    case '/rsvp':
      page = <RSVP />
      break
    default:
      page = <><Hero /><section className="countdown-banner" aria-label="Wedding countdown"><div data-reveal="left"><span className="eyebrow eyebrow-light">The days are getting closer</span><h2>Until our <em>forever begins.</em></h2><a className="banner-link" href="/details">See the celebration details <Arrow /></a></div><div data-reveal="right"><Countdown /></div></section></>
  }

  return <div ref={appRef} className={`site-motion${isHome ? ' home-page' : ' inner-page'}`}><Header isHome={isHome} /><main>{page}</main><Footer /></div>
}
