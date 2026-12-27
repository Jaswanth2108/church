import { useEffect, useState } from 'react'
import { CHURCH_INFO } from '../data/churchData'

export function CrossMark({ className = 'w-6 h-6' }) {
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
      <path d="M12 3v18M6.5 8.5h11" />
    </svg>
  )
}

export default function Navbar({ links }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.replace('#', '')).filter(Boolean)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [links])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        solid
          ? 'bg-[#faf8f4]/95 backdrop-blur-md border-b border-[#e6dfd2] shadow-xs'
          : 'bg-gradient-to-b from-slate-950/60 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b0894c] rounded-full pr-2"
        >
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              solid
                ? 'bg-[#1e293b] text-[#e6dfd2] group-hover:bg-[#96723a] group-hover:text-white'
                : 'bg-white/15 backdrop-blur-xs text-[#f0d8a8] border border-white/25 group-hover:bg-[#b0894c] group-hover:text-white group-hover:border-[#b0894c]'
            }`}
          >
            <CrossMark className="w-5 h-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className={`font-serif text-lg font-semibold tracking-tight transition-colors ${
                solid ? 'text-[#1c1917]' : 'text-white'
              }`}
            >
              {CHURCH_INFO.name}
            </span>
            <span
              className={`text-[11px] uppercase tracking-[0.2em] transition-colors ${
                solid ? 'text-[#78716c]' : 'text-[#e7e5e4]/85'
              }`}
            >
              {CHURCH_INFO.subtitle}
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {links.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  solid
                    ? isActive
                      ? 'text-[#1c1917]'
                      : 'text-[#57534e] hover:text-[#1c1917]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#b0894c] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}

          <a
            href="#visit"
            className={`ml-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-xs ${
              solid
                ? 'bg-[#1e293b] text-[#faf8f4] hover:bg-[#96723a]'
                : 'bg-[#b0894c] text-white hover:bg-[#96723a]'
            }`}
          >
            Plan Your Visit
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
            solid
              ? 'text-[#1c1917] hover:bg-[#f2ede4]'
              : 'text-white hover:bg-white/15'
          }`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="md:hidden border-t border-[#e6dfd2] bg-[#faf8f4] px-6 py-5 space-y-1 shadow-lg"
        >
          {links.map((link) => {
            const isActive = activeId === link.href.replace('#', '')
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#f2ede4] text-[#96723a]'
                    : 'text-[#57534e] hover:bg-[#f2ede4]/60 hover:text-[#1c1917]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href="#visit"
            onClick={() => setMenuOpen(false)}
            className="block mt-3 text-center px-5 py-3 rounded-full bg-[#1e293b] text-[#faf8f4] text-sm font-medium hover:bg-[#96723a] transition-colors"
          >
            Plan Your Visit
          </a>
        </nav>
      )}
    </header>
  )
}
