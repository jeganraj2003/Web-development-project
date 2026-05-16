import { useEffect, useRef } from 'react'

export default function CTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="py-32 bg-[#F5F0E8] relative overflow-hidden" ref={sectionRef}>
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#2D5016]/05 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#C9A84C]/08 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#C0572A]/08 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
        {/* Label */}
        <div className="animate-on-scroll flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-[#C9A84C]" />
          <span className="font-mono text-xs tracking-[0.3em] text-[#7A9E5E] uppercase">Begin Your Journey</span>
          <div className="h-px w-16 bg-[#C9A84C]" />
        </div>

        <h2 className="animate-on-scroll font-display text-6xl lg:text-8xl font-light text-[#1A1A1A] leading-tight mb-6">
          Your First<br />
          <em className="text-[#2D5016]">Class</em> is Free
        </h2>

        <p className="animate-on-scroll font-body text-xl text-[#1A1A1A]/60 leading-relaxed mb-12 max-w-xl mx-auto">
          Come as you are. No prior experience needed. Just a willingness to show up for yourself. 
          We'll take care of the rest.
        </p>

        {/* Form */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            alert('Thank you for your interest! We will contact you soon.');
          }}
          className="animate-on-scroll bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-lg shadow-[#2D5016]/05 border border-[#2D5016]/08"
        >
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="text-left">
              <label className="font-mono text-xs tracking-widest text-[#1A1A1A]/40 uppercase block mb-2">Your Name</label>
              <input
                type="text"
                required
                placeholder="Priya Patel"
                className="w-full bg-[#F5F0E8] border border-[#2D5016]/10 rounded-xl px-4 py-3 font-body text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#2D5016]/40 transition-colors"
              />
            </div>
            <div className="text-left">
              <label className="font-mono text-xs tracking-widest text-[#1A1A1A]/40 uppercase block mb-2">Email</label>
              <input
                type="email"
                required
                placeholder="priya@example.com"
                className="w-full bg-[#F5F0E8] border border-[#2D5016]/10 rounded-xl px-4 py-3 font-body text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#2D5016]/40 transition-colors"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div className="text-left">
              <label className="font-mono text-xs tracking-widest text-[#1A1A1A]/40 uppercase block mb-2">Phone</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                className="w-full bg-[#F5F0E8] border border-[#2D5016]/10 rounded-xl px-4 py-3 font-body text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#2D5016]/40 transition-colors"
              />
            </div>
            <div className="text-left">
              <label className="font-mono text-xs tracking-widest text-[#1A1A1A]/40 uppercase block mb-2">Interested In</label>
              <select required className="w-full bg-[#F5F0E8] border border-[#2D5016]/10 rounded-xl px-4 py-3 font-body text-[#1A1A1A]/70 focus:outline-none focus:border-[#2D5016]/40 transition-colors appearance-none">
                <option value="">Choose a program...</option>
                <option>Morning Flow</option>
                <option>Deep Stillness</option>
                <option>Pranayama Lab</option>
                <option>Power Ashtanga</option>
                <option>Sound & Silence</option>
                <option>Mama Flow</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-[#2D5016] text-[#F5F0E8] font-body font-medium py-4 rounded-2xl hover:bg-[#1A1A1A] transition-all duration-300 text-lg group flex items-center justify-center gap-3">
            Claim Your Free Class
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>

          <p className="font-body text-xs text-[#1A1A1A]/40 mt-4">
            No credit card required. We'll reach out within 24 hours to schedule your class.
          </p>
        </form>

        {/* Trust indicators */}
        <div className="animate-on-scroll flex items-center justify-center gap-8 mt-12 flex-wrap">
          {[
            { icon: '🔒', text: 'No spam ever' },
            { icon: '📱', text: 'Easy cancellation' },
            { icon: '✨', text: '100% free trial' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span className="font-body text-sm text-[#1A1A1A]/50">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
