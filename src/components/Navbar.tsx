import { useState } from 'react'

interface NavbarProps {
  currentPage?: 'home' | 'solutions'
  onNavigate?: (page: 'home' | 'solutions', hash?: string) => void
}

const navLinks = [
  { label: 'Solutions', href: '#solutions', page: 'solutions' as const },
  { label: 'Programs',  href: '#Programs',  page: 'home' as const },
  { label: 'Projects',  href: '#projects',  page: 'home' as const },
  { label: 'Values',    href: '#values',    page: 'home' as const },
]

export default function Navbar({ currentPage = 'home', onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: 'home' | 'solutions',
    href: string
  ) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(page, href)
    }
    setMenuOpen(false)
  }

  return (
    <nav
      id="navbar"
      className="fixed top-0 w-full z-50 border-b border-white/10 dark:border-outline-variant/20 shadow-2xl transition-all duration-500 ease-in-out"
      style={{
        background: 'rgba(19,19,20,0.6)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
      }}
      aria-label="Main navigation"
    >
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleNavClick(e, 'home', '#')}
          className="font-headline-md text-headline-md font-bold text-on-surface tracking-tight hover:text-primary transition-colors duration-300"
          aria-label="Tech & Innovation home"
        >
          Technology &amp; Digital Innovation
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive = link.page === 'solutions' && currentPage === 'solutions'
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.page, link.href)}
                className={`font-label-md text-label-md transition-colors duration-300 ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          id="mobile-menu-btn"
          className="md:hidden text-on-surface p-2"
          aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden px-margin-mobile pb-6 border-t border-white/10 flex flex-col gap-4"
          style={{ background: 'rgba(19,19,20,0.9)', backdropFilter: 'blur(24px)' }}
        >
          {navLinks.map((link) => {
            const isActive = link.page === 'solutions' && currentPage === 'solutions'
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-label-md text-label-md transition-colors duration-300 py-2 ${
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
                onClick={(e) => handleNavClick(e, link.page, link.href)}
              >
                {link.label}
              </a>
            )
          })}
        </div>
      )}
    </nav>
  )
}
