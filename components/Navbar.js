import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Programs', 'Testimonials', 'Contact']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F5F0E8]/95 backdrop-blur-md shadow-sm border-b border-[#2D5016]/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-[#2D5016] rounded-full group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-[3px] border-2 border-[#C9A84C] rounded-full" />
              <span className="absolute inset-0 flex items-center justify-center text-[#C9A84C] font-display font-bold text-sm">V</span>
            </div>
            <div>
              <span className="font-display text-xl font-semibold text-[#1A1A1A] tracking-wide">
                Verdant
              </span>
              <span className="block text-[10px] tracking-[0.2em] text-[#7A9E5E] uppercase font-body font-medium -mt-1">
                Wellness Studio
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="relative text-sm font-body font-medium text-[#1A1A1A]/70 hover:text-[#2D5016] transition-colors duration-300 group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href="#contact"
              className="bg-[#2D5016] text-[#F5F0E8] text-sm font-body font-medium px-6 py-2.5 rounded-full hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
            >
              Book a Session
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-px bg-[#1A1A1A] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-px bg-[#1A1A1A] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-[#1A1A1A] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#F5F0E8] border-t border-[#2D5016]/10 px-6 py-6 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-base font-body font-medium text-[#1A1A1A]/70 hover:text-[#2D5016] transition-colors"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 bg-[#2D5016] text-[#F5F0E8] text-sm font-body font-medium px-6 py-3 rounded-full text-center hover:bg-[#C9A84C] hover:text-[#1A1A1A] transition-all duration-300"
          >
            Book a Session
          </a>
        </div>
      </div>
    </nav>
  )
}
