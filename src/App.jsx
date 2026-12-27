import { useState } from 'react'
import churchExteriorImg from './assets/church-exterior.jpg'
import heroSanctuaryImg from './assets/hero-sanctuary.jpg'
import sermonBibleImg from './assets/sermon-bible.jpg'
import Navbar, { CrossMark } from './components/Navbar'
import {
  CHURCH_INFO,
  CORE_VALUES,
  LATEST_SERMON,
  MINISTRIES,
  SERVICE_TIMES,
  UPCOMING_EVENTS,
} from './data/churchData'

function MinistryIcon({ id }) {
  const cls = 'w-6 h-6 text-[#96723a]'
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

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Events', href: '#events' },
  { label: 'Sermons', href: '#sermons' },
]

function App() {
  const [sermonModalOpen, setSermonModalOpen] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    type: 'visit',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formState.name.trim() || !formState.email.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#1c1917]">
      <Navbar links={NAV_LINKS} />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#1e293b] text-[#faf8f4]">
          <img
            src={heroSanctuaryImg}
            alt="Sunlit interior of Grace Fellowship Church sanctuary with wooden pews and arched windows"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.68) 48%, rgba(15, 23, 42, 0.28) 100%)',
            }}
          />
          <div className="relative max-w-6xl mx-auto px-6 pt-36 pb-28 md:pt-48 md:pb-40">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#f0d8a8] mb-6">
                <span className="w-6 h-px bg-[#b0894c]" />
                Sundays at 9:00 AM &amp; 11:00 AM
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.1] tracking-tight text-white drop-shadow-sm">
                {CHURCH_INFO.tagline}
              </h1>
              <p className="mt-6 text-lg text-[#e7e5e4] leading-relaxed max-w-xl">
                A welcoming community seeking faith, hope, and love together. Wherever you are on
                your journey, we would be honored to meet you this Sunday.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#visit"
                  className="px-7 py-3.5 rounded-full bg-[#b0894c] text-white text-sm font-medium hover:bg-[#96723a] transition-colors shadow-sm"
                >
                  Plan Your Visit
                </a>
                <a
                  href="#sermons"
                  className="px-7 py-3.5 rounded-full border border-white/50 bg-black/15 backdrop-blur-xs text-[#faf8f4] text-sm font-medium hover:bg-white/15 transition-colors"
                >
                  Latest Sermon
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Service Times Strip */}
        <section id="services" className="relative z-10 max-w-6xl mx-auto px-6 -mt-10 scroll-mt-28">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SERVICE_TIMES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 border border-[#e6dfd2] shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#96723a] font-medium">
                  {item.title}
                </p>
                <p className="mt-2 font-serif text-2xl font-medium text-[#1c1917]">
                  {item.time}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534e]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* About & Mission */}
        <section id="about" className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#96723a] font-medium">
                Who We Are
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium leading-tight text-[#1c1917]">
                Walking together in grace and truth
              </h2>
              <p className="mt-5 text-[#57534e] leading-relaxed">
                Grace Fellowship Church is a neighborhood congregation committed to loving God
                wholeheartedly and serving our city with humility. We gather every week to sing,
                listen to scripture, share communion, and encourage one another.
              </p>
              <blockquote className="mt-8 pl-5 border-l-2 border-[#b0894c] italic font-serif text-lg text-[#44403c]">
                &ldquo;Come to me, all you who are weary and burdened, and I will give you
                rest.&rdquo;
                <footer className="mt-1.5 not-italic font-sans text-xs uppercase tracking-[0.16em] text-[#78716c]">
                  Matthew 11:28
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <figure className="overflow-hidden rounded-3xl border border-[#e6dfd2] shadow-sm bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={churchExteriorImg}
                    alt="Exterior of Grace Fellowship Church surrounded by morning sunlight and mature trees"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-6 py-3.5 text-xs text-[#78716c] flex items-center justify-between">
                  <span>{CHURCH_INFO.addressLine1}, {CHURCH_INFO.addressLine2}</span>
                  <span className="uppercase tracking-[0.14em] text-[#96723a] font-medium">All Are Welcome</span>
                </figcaption>
              </figure>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {CORE_VALUES.map((value, idx) => (
                  <div
                    key={value.title}
                    className="bg-[#f2ede4] rounded-2xl p-5 flex flex-col gap-2"
                  >
                    <span className="font-serif text-xl text-[#96723a] leading-none">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-lg font-medium text-[#1c1917]">
                      {value.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#57534e]">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Ministries */}
        <section id="ministries" className="bg-[#f2ede4] border-y border-[#e6dfd2] py-20 md:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[#96723a] font-medium">
                Get Connected
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#1c1917]">
                Ministries for every stage of life
              </h2>
              <p className="mt-4 text-[#57534e] leading-relaxed">
                Sunday morning is just the beginning. Discover communities where you can build
                real friendships, ask honest questions, and lend a helping hand.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MINISTRIES.map((ministry) => (
                <article
                  key={ministry.id}
                  className="bg-white rounded-2xl p-6 border border-[#e6dfd2] flex flex-col"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#faf8f4] border border-[#e6dfd2] flex items-center justify-center">
                    <MinistryIcon id={ministry.id} />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-[#1c1917]">
                    {ministry.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#96723a]">
                    {ministry.schedule}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534e] flex-1">
                    {ministry.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Events & Latest Sermon */}
        <section id="events" className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Upcoming Events */}
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#96723a] font-medium">
                Calendar
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#1c1917]">
                Upcoming Events
              </h2>

              <div className="mt-8 divide-y divide-[#e6dfd2] border-y border-[#e6dfd2]">
                {UPCOMING_EVENTS.map((event) => (
                  <article key={event.id} className="py-6 flex gap-5 sm:gap-7 items-start">
                    <div className="shrink-0 w-16 rounded-xl bg-[#f2ede4] border border-[#e6dfd2] py-2.5 text-center">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#96723a]">
                        {event.month}
                      </span>
                      <span className="block font-serif text-2xl font-medium text-[#1c1917] leading-tight">
                        {event.day}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-medium text-[#1c1917]">
                        {event.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#78716c]">
                        {event.time} &middot; {event.location}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
                        {event.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Latest Sermon */}
            <div id="sermons" className="lg:col-span-5 scroll-mt-24">
              <div className="bg-[#1e293b] text-[#faf8f4] rounded-3xl overflow-hidden h-full flex flex-col justify-between shadow-sm">
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={sermonBibleImg}
                      alt="Open Bible resting on a wooden table illuminated by warm morning light"
                      className="w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(30, 41, 59, 0.1) 0%, rgba(30, 41, 59, 0.95) 100%)',
                      }}
                    />
                    <p className="absolute bottom-4 left-8 text-xs uppercase tracking-[0.2em] text-[#e6c993] font-medium">
                      Latest Message
                    </p>
                  </div>

                  <div className="px-8 pt-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#cbd5e1]">
                      Series: {LATEST_SERMON.series}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-medium leading-snug text-white">
                      {LATEST_SERMON.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#e6c993] font-medium">
                      {LATEST_SERMON.scripture}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#d6d3d1]">
                      {LATEST_SERMON.summary}
                    </p>
                  </div>
                </div>

                <div className="m-8 pt-6 border-t border-white/15">
                  <div className="flex items-center justify-between text-xs text-[#cbd5e1] mb-5">
                    <span>{LATEST_SERMON.speaker}</span>
                    <span>
                      {LATEST_SERMON.date} &middot; {LATEST_SERMON.duration}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSermonModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#b0894c] text-white text-sm font-medium hover:bg-[#96723a] transition-colors cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                    Listen to Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Plan Your Visit / Contact */}
        <section id="visit" className="bg-[#f2ede4] border-t border-[#e6dfd2] py-20 md:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#96723a] font-medium">
                  Visit or Reach Out
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#1c1917]">
                  We&rsquo;d love to welcome you
                </h2>
                <p className="mt-4 text-[#57534e] leading-relaxed">
                  Let us know if you&rsquo;re planning to visit this Sunday, or send a prayer
                  request. Our pastoral team reads every message personally.
                </p>

                <dl className="mt-8 space-y-5 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#96723a] font-medium">
                      Address
                    </dt>
                    <dd className="mt-1 text-[#1c1917]">
                      {CHURCH_INFO.addressLine1}
                      <br />
                      {CHURCH_INFO.addressLine2}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#96723a] font-medium">
                      Phone &amp; Email
                    </dt>
                    <dd className="mt-1 text-[#1c1917]">
                      {CHURCH_INFO.phone}
                      <br />
                      <a href={`mailto:${CHURCH_INFO.email}`} className="underline decoration-[#b0894c]/60 underline-offset-4 hover:text-[#96723a]">
                        {CHURCH_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.16em] text-[#96723a] font-medium">
                      Office Hours
                    </dt>
                    <dd className="mt-1 text-[#57534e]">{CHURCH_INFO.officeHours}</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e6dfd2] shadow-sm">
                  {submitted ? (
                    <div className="py-10 text-center">
                      <span className="inline-flex w-12 h-12 rounded-full bg-[#f2ede4] text-[#96723a] items-center justify-center mb-4">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <h3 className="font-serif text-2xl font-medium text-[#1c1917]">
                        Thank you, {formState.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#57534e] max-w-md mx-auto">
                        We&rsquo;ve received your message and will be in touch soon at{' '}
                        <span className="font-medium text-[#1c1917]">{formState.email}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setFormState({ name: '', email: '', type: 'visit', message: '' })
                        }}
                        className="mt-6 text-sm font-medium text-[#96723a] hover:underline cursor-pointer"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="flex flex-wrap gap-2">
                        {[
                          { id: 'visit', label: 'Plan a Visit' },
                          { id: 'prayer', label: 'Prayer Request' },
                          { id: 'general', label: 'General Question' },
                        ].map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setFormState((prev) => ({ ...prev, type: option.id }))}
                            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              formState.type === option.id
                                ? 'bg-[#1e293b] text-white border-[#1e293b]'
                                : 'bg-[#faf8f4] text-[#57534e] border-[#e6dfd2] hover:border-[#b0894c]'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-xs font-medium text-[#57534e] mb-1.5">
                            Full Name
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="Hannah Miller"
                            className="w-full rounded-xl border border-[#e6dfd2] bg-[#faf8f4] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b0894c]"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-xs font-medium text-[#57534e] mb-1.5">
                            Email Address
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                            placeholder="hannah@example.com"
                            className="w-full rounded-xl border border-[#e6dfd2] bg-[#faf8f4] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b0894c]"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-xs font-medium text-[#57534e] mb-1.5">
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
                              : 'Tell us a little about how we can help or which service you plan to attend.'
                          }
                          className="w-full rounded-xl border border-[#e6dfd2] bg-[#faf8f4] px-4 py-3 text-sm text-[#1c1917] placeholder:text-[#a8a29e] focus:outline-none focus:border-[#b0894c] resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#1e293b] text-white text-sm font-medium hover:bg-[#96723a] transition-colors cursor-pointer"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1e293b] text-[#d6d3d1] py-14">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-white/10 text-[#e6c993] flex items-center justify-center">
                  <CrossMark className="w-4 h-4" />
                </span>
                <span className="font-serif text-lg text-white">
                  {CHURCH_INFO.name} {CHURCH_INFO.subtitle}
                </span>
              </div>
              <p className="mt-4 text-sm text-[#cbd5e1] leading-relaxed max-w-xs">
                {CHURCH_INFO.addressLine1}, {CHURCH_INFO.addressLine2}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#e6c993] font-medium">
                Gatherings
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#cbd5e1]">
                <li>Sundays: 9:00 AM &amp; 11:00 AM</li>
                <li>Wednesdays: 7:00 PM Prayer</li>
                <li>Office: {CHURCH_INFO.officeHours}</li>
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#e6c993] font-medium">
                Quick Links
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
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

          <p className="mt-8 text-xs text-[#94a3b8]">
            &copy; {new Date().getFullYear()} {CHURCH_INFO.name} {CHURCH_INFO.subtitle}. All rights
            reserved.
          </p>
        </div>
      </footer>

      {/* Sermon Preview Modal */}
      {sermonModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSermonModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sermon-modal-title"
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#96723a] font-medium">
                  {LATEST_SERMON.series}
                </p>
                <h3 id="sermon-modal-title" className="mt-1 font-serif text-2xl font-medium text-[#1c1917]">
                  {LATEST_SERMON.title}
                </h3>
                <p className="mt-1 text-xs text-[#78716c]">
                  {LATEST_SERMON.speaker} &middot; {LATEST_SERMON.scripture}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSermonModalOpen(false)}
                className="p-1.5 rounded-lg text-[#78716c] hover:bg-[#f2ede4] hover:text-[#1c1917] cursor-pointer"
                aria-label="Close modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="mt-6 relative overflow-hidden rounded-2xl aspect-[16/9] bg-[#1e293b]">
              <img
                src={sermonBibleImg}
                alt="Open Bible in warm chapel lighting"
                className="w-full h-full object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-[#0f172a]/50 flex flex-col items-center justify-center p-6 text-center text-[#faf8f4]">
                <span className="w-12 h-12 rounded-full bg-[#b0894c] text-white flex items-center justify-center mb-3 shadow-md">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5" aria-hidden="true">
                    <path d="M8 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                </span>
                <p className="text-sm font-medium text-white">
                  Sermon audio/video embed placeholder ({LATEST_SERMON.duration})
                </p>
                <p className="mt-1 text-xs text-[#cbd5e1]">
                  Connect your YouTube, Vimeo, or podcast audio URL here when ready.
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#57534e]">
              {LATEST_SERMON.summary}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
