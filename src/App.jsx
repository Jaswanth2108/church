import { useEffect, useState } from 'react'
import churchExteriorImg from './assets/church-exterior.jpg'
import heroSanctuaryImg from './assets/hero-sanctuary.jpg'
import sermonBibleImg from './assets/sermon-bible.jpg'
import Navbar, { CrossMark } from './components/Navbar'
import Reveal from './components/Reveal'
import {
  CHURCH_INFO,
  CORE_VALUES,
  LATEST_SERMON,
  MINISTRIES,
  SERVICE_TIMES,
  UPCOMING_EVENTS,
} from './data/churchData'

function MinistryIcon({ id }) {
  const cls = 'w-5 h-5'
  switch (id) {
    case 'kids':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <circle cx="12" cy="8" r="3.5" />
          <path strokeLinecap="round" d="M5.5 19.5c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
        </svg>
      )
    case 'youth':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z" />
        </svg>
      )
    case 'groups':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5M5.5 9.5V20h13V9.5" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={cls} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.5s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10.5c0 5.6-7 10-7 10z" />
        </svg>
      )
  }
}

function ArrowUpRight({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5l7-7m0 0H6m5.5 0V10" />
    </svg>
  )
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Events', href: '#events' },
  { label: 'Sermons', href: '#sermons' },
]

const TOTAL_PREVIEW_SECONDS = 34 * 60

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

function App() {
  const [sermonModalOpen, setSermonModalOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    type: 'visit',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!sermonModalOpen || !isPlaying) return
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev + 1 >= TOTAL_PREVIEW_SECONDS) {
          setIsPlaying(false)
          return TOTAL_PREVIEW_SECONDS
        }
        return prev + 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [sermonModalOpen, isPlaying])

  useEffect(() => {
    if (!sermonModalOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsPlaying(false)
        setSermonModalOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [sermonModalOpen])

  const openSermonModal = () => {
    setSermonModalOpen(true)
  }

  const closeSermonModal = () => {
    setIsPlaying(false)
    setSermonModalOpen(false)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      setCopiedEmail(false)
    }
  }

  const handleMinistryInterest = (title) => {
    setSubmitted(false)
    setFormState((prev) => ({
      ...prev,
      type: 'general',
      message: `I'd love to learn more about joining ${title}.`,
    }))
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.email.trim()) return
    setSubmitted(true)
  }

  const progressPct = (elapsedSeconds / TOTAL_PREVIEW_SECONDS) * 100

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f5] text-[#111110]">
      <Navbar links={NAV_LINKS} />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[92svh] flex flex-col justify-between overflow-hidden bg-[#111110] text-white">
          <img
            src={heroSanctuaryImg}
            alt="Sunlit interior of Grace Fellowship Church sanctuary with wooden pews and arched windows"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center animate-hero-zoom"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(100deg, rgba(12, 12, 11, 0.88) 0%, rgba(12, 12, 11, 0.62) 48%, rgba(12, 12, 11, 0.30) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(12, 12, 11, 0.78) 100%)',
            }}
          />

          <div className="relative max-w-7xl w-full mx-auto px-6 pt-36 sm:pt-44 pb-12 my-auto">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-medium text-white/95 mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c9a268] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c9a268]" />
                </span>
                This Sunday &middot; 9:00 AM &amp; 11:00 AM
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-[-0.02em] text-white text-balance">
                A place to <em className="italic text-[#e5c997]">belong</em>, grow &amp; serve.
              </h1>

              <p className="mt-7 text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                A welcoming neighborhood church seeking faith, hope, and love together. Wherever you
                are on your journey, there is always a seat saved for you.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3.5">
                <a
                  href="#visit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#111110] text-sm font-semibold hover:bg-[#e5c997] transition-colors shadow-lg shadow-black/20"
                >
                  Plan Your Visit
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" className="w-4 h-4" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={openSermonModal}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white text-sm font-medium hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-[#c9a268] text-[#111110] flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 ml-0.5" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  </span>
                  Latest Message
                </button>
              </div>
            </div>
          </div>

          {/* Glass Service Times Dock */}
          <div id="services" className="relative max-w-7xl w-full mx-auto px-6 pb-8 sm:pb-10 scroll-mt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 rounded-3xl bg-white/[0.08] backdrop-blur-xl border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 overflow-hidden">
              {SERVICE_TIMES.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 hover:bg-white/[0.06] transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#e5c997] font-semibold">
                      {item.title}
                    </span>
                    <span className="text-[11px] text-white/45 font-medium">0{idx + 1}</span>
                  </div>
                  <p className="mt-2 font-serif text-2xl sm:text-[1.7rem] text-white leading-tight">
                    {item.time}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Bento Grid */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-24 md:py-32 scroll-mt-20">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.22em] text-[#8b6532] font-semibold">
                  Who We Are
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.02em] text-[#111110]">
                  Walking together in <em className="italic text-[#8b6532]">grace</em> and truth
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#686259] max-w-md leading-relaxed">
                A neighborhood congregation committed to loving God wholeheartedly and serving our
                city with quiet humility, week in and week out.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Large Exterior Photo Card */}
            <Reveal className="lg:col-span-7" delay={60}>
              <figure className="group relative overflow-hidden rounded-[2rem] bg-[#111110] aspect-[16/11] h-full min-h-[340px]">
                <img
                  src={churchExteriorImg}
                  alt="Exterior of Grace Fellowship Church surrounded by morning sunlight and mature trees"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 55%, rgba(17, 17, 16, 0.72) 100%)',
                  }}
                />
                <figcaption className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium text-white">
                    {CHURCH_INFO.addressLine1} &middot; {CHURCH_INFO.addressLine2}
                  </div>
                  <span className="px-3.5 py-2 rounded-full bg-[#111110]/70 backdrop-blur-md text-[11px] uppercase tracking-[0.16em] text-[#e5c997] font-semibold">
                    All Are Welcome
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Right Column: Scripture Obsidian Card */}
            <Reveal className="lg:col-span-5" delay={120}>
              <div className="rounded-[2rem] bg-[#111110] text-white p-8 sm:p-10 h-full flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none opacity-25 blur-3xl"
                  style={{ background: '#a97e42' }}
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                    <CrossMark className="w-3.5 h-3.5" />
                    Our Invitation
                  </span>
                  <blockquote className="mt-8 font-serif text-3xl sm:text-4xl leading-[1.2] text-white italic">
                    &ldquo;Come to me, all you who are weary and burdened, and I will give you
                    rest.&rdquo;
                  </blockquote>
                </div>
                <div className="relative mt-10 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-white/60">
                    Matthew 11:28
                  </span>
                  <a
                    href="#visit"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e5c997] hover:text-white transition-colors"
                  >
                    Join us Sunday
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Core Values Row */}
            {CORE_VALUES.map((value, idx) => (
              <Reveal key={value.title} className="lg:col-span-4" delay={idx * 70}>
                <div className="group rounded-[1.75rem] bg-[#f2eee6] border border-[#e4ddd0] p-7 h-full transition-all duration-300 hover:bg-white hover:border-[#c9a268]/60 hover:shadow-[0_16px_40px_-20px_rgba(17,17,16,0.18)]">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl italic text-[#a97e42]">0{idx + 1}</span>
                    <span className="w-8 h-px bg-[#d6ccbc] group-hover:w-12 group-hover:bg-[#a97e42] transition-all duration-300" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#111110]">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#686259]">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Ministries */}
        <section id="ministries" className="bg-[#111110] text-white py-24 md:py-32 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#c9a268] font-semibold">
                    Get Connected
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.02em] text-white">
                    Ministries for every <em className="italic text-[#e5c997]">season</em> of life
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
                  Sunday morning is just the beginning. Find a circle where you can share a meal,
                  ask honest questions, and serve alongside friends.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MINISTRIES.map((ministry, idx) => (
                <Reveal key={ministry.id} delay={idx * 70}>
                  <article className="group rounded-[1.75rem] bg-white/[0.04] border border-white/10 p-7 h-full flex flex-col justify-between transition-all duration-300 hover:bg-white/[0.08] hover:border-[#c9a268]/50 hover:-translate-y-1">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="w-11 h-11 rounded-2xl bg-[#c9a268]/15 border border-[#c9a268]/30 text-[#e5c997] flex items-center justify-center transition-colors group-hover:bg-[#c9a268] group-hover:text-[#111110]">
                          <MinistryIcon id={ministry.id} />
                        </span>
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.06] text-white/65">
                          {ministry.schedule.split(' · ')[0]}
                        </span>
                      </div>

                      <h3 className="mt-7 font-serif text-2xl sm:text-[1.7rem] text-white leading-tight">
                        {ministry.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#c9a268] font-medium">
                        {ministry.schedule}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-white/65">
                        {ministry.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMinistryInterest(ministry.title)}
                      className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-medium text-white/75 group-hover:text-[#e5c997] transition-colors cursor-pointer"
                    >
                      <span>Ask about joining</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Events & Latest Sermon */}
        <section id="events" className="max-w-7xl mx-auto px-6 py-24 md:py-32 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Upcoming Events */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-xs uppercase tracking-[0.22em] text-[#8b6532] font-semibold">
                  Calendar
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-[#111110]">
                  Upcoming <em className="italic text-[#8b6532]">gatherings</em>
                </h2>
              </Reveal>

              <div className="mt-10 space-y-3.5">
                {UPCOMING_EVENTS.map((event, idx) => (
                  <Reveal key={event.id} delay={idx * 70}>
                    <article className="group rounded-[1.75rem] bg-white border border-[#e4ddd0] p-5 sm:p-6 flex flex-col sm:flex-row gap-5 sm:items-center transition-all duration-300 hover:border-[#c9a268]/70 hover:shadow-[0_16px_40px_-20px_rgba(17,17,16,0.14)]">
                      <div className="shrink-0 w-20 h-20 rounded-2xl bg-[#f2eee6] group-hover:bg-[#111110] transition-colors flex flex-col items-center justify-center">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8b6532] group-hover:text-[#e5c997] transition-colors">
                          {event.month}
                        </span>
                        <span className="font-serif text-3xl text-[#111110] group-hover:text-white leading-none mt-0.5 transition-colors">
                          {event.day}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#686259]">
                          <span>{event.time}</span>
                          <span className="w-1 h-1 rounded-full bg-[#c9a268]" />
                          <span>{event.location}</span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-2xl text-[#111110] leading-snug">
                          {event.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#686259]">
                          {event.description}
                        </p>
                      </div>

                      <a
                        href="#visit"
                        aria-label={`RSVP for ${event.title}`}
                        className="shrink-0 self-start sm:self-center w-10 h-10 rounded-full border border-[#e4ddd0] flex items-center justify-center text-[#111110] group-hover:bg-[#111110] group-hover:text-white group-hover:border-[#111110] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Latest Sermon Card */}
            <div id="sermons" className="lg:col-span-5 scroll-mt-24">
              <Reveal delay={100}>
                <div className="group relative overflow-hidden rounded-[2rem] bg-[#111110] text-white aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] flex flex-col justify-between p-7 sm:p-9 shadow-xl shadow-black/10">
                  <img
                    src={sermonBibleImg}
                    alt="Open Bible resting on a wooden table illuminated by warm morning light"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(17, 17, 16, 0.55) 0%, rgba(17, 17, 16, 0.35) 35%, rgba(17, 17, 16, 0.94) 100%)',
                    }}
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] uppercase tracking-[0.18em] text-[#e5c997] font-semibold">
                      Latest Message
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md text-xs text-white/85">
                      {LATEST_SERMON.duration}
                    </span>
                  </div>

                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.16em] text-white/70">
                      {LATEST_SERMON.series} &middot; {LATEST_SERMON.scripture}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl sm:text-4xl leading-[1.1] text-white">
                      {LATEST_SERMON.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">
                      {LATEST_SERMON.summary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-white">{LATEST_SERMON.speaker}</p>
                        <p className="text-xs text-white/60">{LATEST_SERMON.date}</p>
                      </div>
                      <button
                        type="button"
                        onClick={openSermonModal}
                        aria-label="Listen to latest message"
                        className="shrink-0 w-14 h-14 rounded-full bg-[#c9a268] text-[#111110] flex items-center justify-center hover:bg-white transition-colors shadow-lg cursor-pointer"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5" aria-hidden="true">
                          <path d="M8 5.5v13l11-6.5-11-6.5z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Plan Your Visit / Contact */}
        <section id="visit" className="max-w-7xl mx-auto px-6 pb-24 md:pb-32 scroll-mt-20">
          <Reveal>
            <div className="rounded-[2.25rem] overflow-hidden border border-[#e4ddd0] bg-white grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_60px_-30px_rgba(17,17,16,0.16)]">
              {/* Dark Info Side */}
              <div className="lg:col-span-5 bg-[#111110] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full pointer-events-none opacity-20 blur-3xl"
                  style={{ background: '#a97e42' }}
                />
                <div className="relative">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#c9a268] font-semibold">
                    Plan Your Visit
                  </p>
                  <h2 className="mt-3 font-serif text-4xl sm:text-5xl leading-[1.08] text-white">
                    We&rsquo;d love to <em className="italic text-[#e5c997]">welcome</em> you
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    Let us know if you&rsquo;re planning to visit this Sunday or send a prayer
                    request. Every note is read personally by our pastoral team.
                  </p>
                </div>

                <dl className="relative mt-10 space-y-6 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                      Sanctuary
                    </dt>
                    <dd className="mt-1.5 text-white/90">
                      {CHURCH_INFO.addressLine1}
                      <br />
                      {CHURCH_INFO.addressLine2}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                      Contact
                    </dt>
                    <dd className="mt-1.5 space-y-1.5">
                      <p className="text-white/90">{CHURCH_INFO.phone}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${CHURCH_INFO.email}`}
                          className="text-white/90 underline decoration-[#c9a268]/60 underline-offset-4 hover:text-[#e5c997] transition-colors"
                        >
                          {CHURCH_INFO.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] text-white/80 transition-colors cursor-pointer"
                        >
                          {copiedEmail ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                      Office Hours
                    </dt>
                    <dd className="mt-1.5 text-white/70">{CHURCH_INFO.officeHours}</dd>
                  </div>
                </dl>
              </div>

              {/* Light Form Side */}
              <div className="lg:col-span-7 p-8 sm:p-12">
                {submitted ? (
                  <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center py-8">
                    <span className="inline-flex w-14 h-14 rounded-full bg-[#f2eee6] text-[#8b6532] items-center justify-center mb-5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <h3 className="font-serif text-3xl text-[#111110]">
                      Thank you, {formState.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#686259] max-w-md leading-relaxed">
                      We&rsquo;ve received your note and will reply soon at{' '}
                      <span className="font-medium text-[#111110]">{formState.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false)
                        setFormState({ name: '', email: '', type: 'visit', message: '' })
                      }}
                      className="mt-7 px-6 py-2.5 rounded-full bg-[#111110] text-white text-xs font-medium hover:bg-[#a97e42] transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <span className="block text-xs font-medium text-[#686259] mb-2.5">
                        How can we help?
                      </span>
                      <div className="inline-flex flex-wrap p-1 rounded-full bg-[#f2eee6] border border-[#e4ddd0] gap-1">
                        {[
                          { id: 'visit', label: 'Plan a Visit' },
                          { id: 'prayer', label: 'Prayer Request' },
                          { id: 'general', label: 'General Question' },
                        ].map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setFormState((prev) => ({ ...prev, type: option.id }))}
                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                              formState.type === option.id
                                ? 'bg-[#111110] text-white shadow-xs'
                                : 'text-[#686259] hover:text-[#111110]'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-xs font-medium text-[#57534e] mb-2">
                          Full Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Hannah Miller"
                          className="w-full rounded-2xl border border-[#e4ddd0] bg-[#fbf9f5] px-4 py-3.5 text-sm text-[#111110] placeholder:text-[#a8a29e] focus:outline-none focus:bg-white focus:border-[#a97e42] focus:ring-4 focus:ring-[#a97e42]/10 transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-medium text-[#57534e] mb-2">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="hannah@example.com"
                          className="w-full rounded-2xl border border-[#e4ddd0] bg-[#fbf9f5] px-4 py-3.5 text-sm text-[#111110] placeholder:text-[#a8a29e] focus:outline-none focus:bg-white focus:border-[#a97e42] focus:ring-4 focus:ring-[#a97e42]/10 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-xs font-medium text-[#57534e] mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                        placeholder={
                          formState.type === 'prayer'
                            ? 'How can we pray for you this week?'
                            : 'Tell us which service you plan to attend or anything we can prepare for you.'
                        }
                        className="w-full rounded-2xl border border-[#e4ddd0] bg-[#fbf9f5] px-4 py-3.5 text-sm text-[#111110] placeholder:text-[#a8a29e] focus:outline-none focus:bg-white focus:border-[#a97e42] focus:ring-4 focus:ring-[#a97e42]/10 transition-all resize-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#111110] text-white text-sm font-medium hover:bg-[#a97e42] transition-colors cursor-pointer"
                      >
                        Send Message
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" className="w-4 h-4" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5" />
                        </svg>
                      </button>
                      <span className="text-xs text-[#686259]">
                        Usually replies within 1 business day
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Modern Minimal Footer */}
      <footer className="bg-[#111110] text-white/75 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-white/10 text-[#e5c997] flex items-center justify-center">
                  <CrossMark className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-serif text-2xl text-white leading-none">{CHURCH_INFO.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/55 mt-1">
                    {CHURCH_INFO.subtitle}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-sm">
                {CHURCH_INFO.addressLine1}, {CHURCH_INFO.addressLine2}. A welcoming church home in
                the heart of our neighborhood.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                Gatherings
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>Sundays &middot; 9:00 AM &amp; 11:00 AM</li>
                <li>Wednesdays &middot; 7:00 PM Prayer</li>
                <li className="text-white/55">{CHURCH_INFO.officeHours}</li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#c9a268] font-semibold">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#visit" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>
              &copy; {new Date().getFullYear()} {CHURCH_INFO.name} {CHURCH_INFO.subtitle}. All
              rights reserved.
            </p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-white/60 hover:text-[#e5c997] transition-colors"
            >
              Back to top
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12.5v-9m0 0L4.5 7M8 3.5L11.5 7" />
              </svg>
            </a>
          </div>
        </div>
      </footer>

      {/* Modern Sermon Player Modal */}
      {sermonModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeSermonModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sermon-modal-title"
        >
          <div
            className="bg-[#111110] text-white border border-white/10 rounded-[2rem] max-w-xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={sermonBibleImg}
                alt="Open Bible in warm chapel lighting"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(17,17,16,0.35) 0%, rgba(17,17,16,0.95) 100%)',
                }}
              />
              <button
                type="button"
                onClick={closeSermonModal}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-[#111110] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#e5c997] font-semibold">
                  {LATEST_SERMON.series} &middot; {LATEST_SERMON.scripture}
                </p>
                <h3 id="sermon-modal-title" className="mt-1 font-serif text-3xl text-white">
                  {LATEST_SERMON.title}
                </h3>
                <p className="mt-1 text-xs text-white/70">
                  {LATEST_SERMON.speaker} &middot; {LATEST_SERMON.date}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {/* Interactive Preview Scrubber */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-3">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                    className="shrink-0 w-11 h-11 rounded-full bg-[#c9a268] text-[#111110] flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                        <path d="M7 5h3.5v14H7V5zm6.5 0H17v14h-3.5V5z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 ml-0.5" aria-hidden="true">
                        <path d="M8 5.5v13l11-6.5-11-6.5z" />
                      </svg>
                    )}
                  </button>

                  <div className="flex-1">
                    <input
                      type="range"
                      min={0}
                      max={TOTAL_PREVIEW_SECONDS}
                      value={elapsedSeconds}
                      onChange={(e) => setElapsedSeconds(Number(e.target.value))}
                      aria-label="Message progress"
                      className="w-full accent-[#c9a268] cursor-pointer"
                      style={{
                        background: `linear-gradient(90deg, #c9a268 ${progressPct}%, rgba(255,255,255,0.2) ${progressPct}%)`,
                        height: '4px',
                        borderRadius: '9999px',
                      }}
                    />
                    <div className="mt-1.5 flex justify-between text-[11px] text-white/55 tabular-nums">
                      <span>{formatTime(elapsedSeconds)}</span>
                      <span>{formatTime(TOTAL_PREVIEW_SECONDS)}</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-white/45">
                  Interactive player preview — connect your YouTube, Vimeo, or podcast audio URL
                  when ready.
                </p>
              </div>

              <p className="text-sm leading-relaxed text-white/70">{LATEST_SERMON.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
