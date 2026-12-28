import { useEffect, useState } from 'react'
import { CHURCH_INFO } from '../data/churchData'

export function CrossMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5v17M7 9h10" />
    </svg>
  )
}

export default function Navbar({ links }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const trackedIds = [...links.map((l) => l.href.replace('#', '')), 'visit'].filter(Boolean)

    const updateActive = () => {
      const marker = window.scrollY + 180
      let current = ''
      for (const id of trackedIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= marker) {
          current = id
        }
      }
      // Clear pill when scrolled to the Plan Your Visit section or footer
      if (current === 'visit') {
        setActiveId('')
      } else {
        setActiveId(current)
      }
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [links])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const elevated = scrolled || menuOpen

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 transition-all duration-500 ease-out pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto transition-all duration-500 ease-out ${
          elevated
            ? 'mt-3 max-w-5xl rounded-full bg-[#fbf9f5]/85 backdrop-blur-xl border border-black/10 shadow-[0_14px_40px_-14px_rgba(17,17,16,0.18)] px-3 sm:px-4 h-16'
            : 'mt-0 max-w-7xl bg-transparent border border-transparent px-2 sm:px-4 h-24'
        } flex items-center justify-between`}
      >
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a97e42] rounded-full pr-2"
        >
          <span
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
              elevated
                ? 'bg-[#111110] text-[#fbf9f5] group-hover:bg-[#a97e42]'
                : 'bg-white/15 backdrop-blur-md text-white border border-white/25 group-hover:bg-[#a97e42] group-hover:border-[#a97e42]'
            }`}
          >
            <CrossMark className="w-4 h-4" />
          </span>
          <span className="flex flex-col leading-none whitespace-nowrap">
            <span
              className={`font-serif text-xl tracking-tight transition-colors ${
                elevated ? 'text-[#111110]' : 'text-white'
              }`}
            >
              {CHURCH_INFO.name}
            </span>
            <span
              className={`mt-0.5 text-[10px] uppercase tracking-[0.22em] font-medium transition-colors ${
                elevated ? 'text-[#686259]' : 'text-white/75'
              }`}
            >
              {CHURCH_INFO.subtitle}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full p-1 transition-colors ${
            elevated ? 'bg-black/[0.04]' : 'bg-white/10 backdrop-blur-md border border-white/15'
          }`}
          aria-label="Primary"
        >
          {links.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
                  elevated
                    ? isActive
                      ? 'bg-[#111110] text-white shadow-xs'
                      : 'text-[#57534e] hover:text-[#111110]'
                    : isActive
                      ? 'bg-white text-[#111110]'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#visit"
            className={`hidden lg:inline-flex whitespace-nowrap items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium transition-all duration-200 ${
              elevated
                ? 'bg-[#111110] text-[#fbf9f5] hover:bg-[#a97e42]'
                : 'bg-white text-[#111110] hover:bg-[#f2eee6]'
            }`}
          >
            Plan Your Visit
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5" />
            </svg>
          </a>

          <button
            type="button"
            className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              elevated
                ? 'text-[#111110] hover:bg-black/5'
                : 'text-white bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
            }`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                <path strokeLinecap="round" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Floating Sheet */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="pointer-events-auto lg:hidden mt-2.5 max-w-5xl mx-auto rounded-3xl bg-[#fbf9f5]/95 backdrop-blur-xl border border-black/10 shadow-[0_20px_50px_-15px_rgba(17,17,16,0.25)] p-4 space-y-1"
        >
          {links.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#111110] text-white'
                    : 'text-[#57534e] hover:bg-black/5 hover:text-[#111110]'
                }`}
              >
                <span>{link.label}</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 opacity-50" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 4l4 4-4 4" />
                </svg>
              </a>
            )
          })}
          <div className="pt-2">
            <a
              href="#visit"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-2xl bg-[#a97e42] text-white text-sm font-medium hover:bg-[#8b6532] transition-colors"
            >
              Plan Your Visit
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-3.5 h-3.5" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8h9m0 0L9 4.5M12.5 8L9 11.5" />
              </svg>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
