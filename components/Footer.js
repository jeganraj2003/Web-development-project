export default function Footer() {
  const links = {
    Studio: ['About Us', 'Our Instructors', 'Schedule', 'Gallery', 'Blog'],
    Programs: ['Morning Flow', 'Deep Stillness', 'Pranayama Lab', 'Power Ashtanga', 'Sound & Silence'],
    Support: ['FAQ', 'Pricing', 'Contact Us', 'Privacy Policy', 'Terms of Service'],
  }

  return (
    <footer className="bg-[#1A1A1A] text-[#F5F0E8]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-[#2D5016] rounded-full" />
                <div className="absolute inset-[3px] border-2 border-[#C9A84C] rounded-full" />
                <span className="absolute inset-0 flex items-center justify-center text-[#C9A84C] font-display font-bold text-sm">V</span>
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-[#F5F0E8]">Verdant</span>
                <span className="block text-[10px] tracking-[0.2em] text-[#7A9E5E] uppercase font-body font-medium -mt-1">Wellness Studio</span>
              </div>
            </div>
            <p className="font-body text-sm text-[#F5F0E8]/50 leading-relaxed mb-6">
              A sanctuary for the modern soul. Where ancient practice meets present-day life.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {['instagram', 'youtube', 'facebook'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full border border-[#F5F0E8]/10 flex items-center justify-center text-[#F5F0E8]/40 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
                >
                  {social === 'instagram' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  )}
                  {social === 'youtube' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  )}
                  {social === 'facebook' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-mono text-xs tracking-[0.2em] text-[#7A9E5E] uppercase mb-5">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => {
                  const href = 
                    item === 'About Us' ? '#about' :
                    item === 'Schedule' ? '#programs' :
                    item === 'Contact Us' ? '#contact' :
                    category === 'Programs' ? '#programs' : '#';
                  
                  return (
                    <li key={item}>
                      <a href={href} className="font-body text-sm text-[#F5F0E8]/50 hover:text-[#F5F0E8] transition-colors duration-200">
                        {item}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Studio Info */}
        <div className="border-t border-[#F5F0E8]/08 pt-10 grid md:grid-cols-3 gap-6">
          <div>
            <div className="font-mono text-xs text-[#7A9E5E] tracking-widest uppercase mb-2">Location</div>
            <div className="font-body text-sm text-[#F5F0E8]/60">12, Sankey Road, Sadashivanagar<br />Bangalore, Karnataka 560080</div>
          </div>
          <div>
            <div className="font-mono text-xs text-[#7A9E5E] tracking-widest uppercase mb-2">Hours</div>
            <div className="font-body text-sm text-[#F5F0E8]/60">Mon–Sat: 6:00 AM – 9:00 PM<br />Sunday: 7:00 AM – 1:00 PM</div>
          </div>
          <div>
            <div className="font-mono text-xs text-[#7A9E5E] tracking-widest uppercase mb-2">Contact</div>
            <div className="font-body text-sm text-[#F5F0E8]/60">hello@verdantstudio.in<br />+91 80 2356 7890</div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#F5F0E8]/05 px-6 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#F5F0E8]/30">
            © 2026 Verdant Wellness Studio. All rights reserved.
          </p>
          <p className="font-body text-xs text-[#F5F0E8]/20">
            Made with 🌿 in Bangalore
          </p>
        </div>
      </div>
    </footer>
  )
}
