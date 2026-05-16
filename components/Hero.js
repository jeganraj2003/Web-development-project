import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'

function Counter({ value, duration = 2 }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration })
      return controls.stop
    }
  }, [inView, value, duration, count])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

export default function Hero() {
  const circleRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!circleRef.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth - 0.5) * 30
      const y = (clientY / window.innerHeight - 0.5) * 30
      circleRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#F5F0E8]">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large circle */}
        <div
          ref={circleRef}
          className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] rounded-full border border-[#2D5016]/10 transition-transform duration-700 ease-out"
        />
        <div className="absolute right-[-5%] top-[15%] w-[450px] h-[450px] rounded-full border border-[#2D5016]/08" />
        <div className="absolute right-[0%] top-[20%] w-[300px] h-[300px] rounded-full bg-[#7A9E5E]/08 blur-3xl" />

        {/* Floating leaf shapes */}
        <svg className="absolute left-[5%] top-[20%] w-16 h-16 text-[#2D5016]/20 animate-float" style={{ animationDelay: '0s' }} viewBox="0 0 100 100">
          <path d="M50 5 C70 5 95 30 95 50 C95 70 70 95 50 95 C30 95 5 70 5 50 C5 30 30 5 50 5Z" fill="currentColor" />
        </svg>
        <svg className="absolute right-[15%] bottom-[25%] w-10 h-10 text-[#C9A84C]/30 animate-float" style={{ animationDelay: '2s' }} viewBox="0 0 100 100">
          <path d="M50 5 C70 5 95 30 95 50 C95 70 70 95 50 95 C30 95 5 70 5 50 C5 30 30 5 50 5Z" fill="currentColor" />
        </svg>
        <svg className="absolute left-[20%] bottom-[30%] w-8 h-8 text-[#C0572A]/20 animate-float" style={{ animationDelay: '4s' }} viewBox="0 0 100 100">
          <polygon points="50,5 95,95 5,95" fill="currentColor" />
        </svg>

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#2D5016]/08 border border-[#2D5016]/20 text-[#2D5016] text-xs font-mono tracking-widest uppercase px-4 py-2 rounded-full mb-8 animate-fade-in">
              <span className="w-1.5 h-1.5 bg-[#7A9E5E] rounded-full animate-pulse" />
              Est. 2018 · Bangalore, India
            </div>

            {/* Headline */}
            <h1 className="font-display text-6xl lg:text-8xl leading-[0.95] font-light text-[#1A1A1A] mb-8">
              <span className="block animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Nourish
              </span>
              <span className="block text-[#2D5016] italic animate-fade-up" style={{ animationDelay: '0.2s' }}>
                Your Inner
              </span>
              <span className="block animate-fade-up" style={{ animationDelay: '0.3s' }}>
                Garden
              </span>
            </h1>

            {/* Subtext */}
            <p className="font-body text-lg text-[#1A1A1A]/60 leading-relaxed max-w-md mb-10 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              A holistic wellness studio rooted in ancient wisdom and modern science. 
              Yoga, meditation, and breathwork programs designed to help you flourish.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-16 animate-fade-up" style={{ animationDelay: '0.5s' }}>
              <a
                href="#programs"
                className="group inline-flex items-center gap-3 bg-[#2D5016] text-[#F5F0E8] font-body font-medium px-8 py-4 rounded-full hover:bg-[#1A1A1A] transition-all duration-300"
              >
                Explore Programs
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-3 border border-[#1A1A1A]/20 text-[#1A1A1A] font-body font-medium px-8 py-4 rounded-full hover:border-[#2D5016] hover:text-[#2D5016] transition-all duration-300"
              >
                Our Story
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-10 animate-fade-up" style={{ animationDelay: '0.6s' }}>
              {[
                { number: 2400, suffix: '+', label: 'Students Transformed' },
                { number: 6, suffix: '', label: 'Expert Instructors' },
                { number: 18, suffix: '+', label: 'Unique Programs' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-semibold text-[#2D5016]">
                    <Counter value={stat.number} />{stat.suffix}
                  </div>
                  <div className="font-body text-xs text-[#1A1A1A]/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative hidden lg:block">
            {/* Main image card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-[#2D5016]/05 rounded-[40px] blur-2xl" />
              <div className="relative bg-[#E8EDE4] rounded-[32px] overflow-hidden aspect-[4/5] shadow-2xl shadow-[#2D5016]/10">
                {/* Simulated yoga pose illustration */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#E8EDE4] via-[#D4DFC9] to-[#B8CEAC]">
                  <svg viewBox="0 0 400 500" className="w-full h-full" fill="none">
                    {/* Background circles */}
                    <circle cx="200" cy="250" r="180" fill="#2D5016" opacity="0.06" />
                    <circle cx="200" cy="250" r="130" fill="#2D5016" opacity="0.08" />
                    
                    {/* Sun/moon at top */}
                    <circle cx="200" cy="80" r="35" fill="#C9A84C" opacity="0.7" />
                    <circle cx="200" cy="80" r="25" fill="#C9A84C" opacity="0.5" />
                    
                    {/* Yoga figure - tree pose */}
                    {/* Head */}
                    <circle cx="200" cy="155" r="20" fill="#2D5016" opacity="0.7" />
                    {/* Body */}
                    <line x1="200" y1="175" x2="200" y2="290" stroke="#2D5016" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
                    {/* Arms - raised */}
                    <path d="M200 210 Q160 180 140 160" stroke="#2D5016" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
                    <path d="M200 210 Q240 180 260 160" stroke="#2D5016" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
                    {/* Hands */}
                    <circle cx="140" cy="160" r="5" fill="#C9A84C" opacity="0.8" />
                    <circle cx="260" cy="160" r="5" fill="#C9A84C" opacity="0.8" />
                    {/* Legs - tree pose */}
                    <line x1="200" y1="290" x2="200" y2="380" stroke="#2D5016" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
                    {/* Bent leg */}
                    <path d="M200 310 Q230 330 220 360" stroke="#2D5016" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
                    <circle cx="220" cy="360" r="5" fill="#2D5016" opacity="0.5" />
                    
                    {/* Decorative leaves */}
                    <ellipse cx="120" cy="350" rx="30" ry="15" fill="#7A9E5E" opacity="0.4" transform="rotate(-30 120 350)" />
                    <ellipse cx="280" cy="320" rx="25" ry="12" fill="#7A9E5E" opacity="0.3" transform="rotate(40 280 320)" />
                    <ellipse cx="100" cy="200" rx="20" ry="10" fill="#C9A84C" opacity="0.3" transform="rotate(-20 100 200)" />
                    <ellipse cx="310" cy="230" rx="22" ry="11" fill="#C0572A" opacity="0.2" transform="rotate(25 310 230)" />
                    
                    {/* Ground/mat */}
                    <ellipse cx="200" cy="395" rx="80" ry="12" fill="#2D5016" opacity="0.15" />
                    
                    {/* Small dots */}
                    <circle cx="160" cy="420" r="3" fill="#C9A84C" opacity="0.4" />
                    <circle cx="240" cy="425" r="2" fill="#7A9E5E" opacity="0.4" />
                    <circle cx="130" cy="140" r="4" fill="#C9A84C" opacity="0.3" />
                    <circle cx="270" cy="140" r="4" fill="#C9A84C" opacity="0.3" />
                  </svg>
                </div>

                {/* Overlay label */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-[#F5F0E8]/90 backdrop-blur-sm rounded-2xl p-4">
                    <div className="font-display text-sm italic text-[#2D5016] mb-1">"Tree Pose · Vrksasana"</div>
                    <div className="font-body text-xs text-[#1A1A1A]/60">Rooted. Balanced. Alive.</div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-12 top-1/3 bg-[#F5F0E8] rounded-2xl shadow-lg p-4 w-44 animate-float" style={{ animationDelay: '1s' }}>
                <div className="font-body text-xs text-[#1A1A1A]/50 mb-1">Next Class</div>
                <div className="font-display text-sm font-semibold text-[#1A1A1A]">Morning Flow</div>
                <div className="font-mono text-xs text-[#C9A84C] mt-1">6:30 AM → 7:45 AM</div>
                <div className="mt-2 w-full bg-[#2D5016]/10 rounded-full h-1.5">
                  <div className="bg-[#2D5016] h-1.5 rounded-full w-3/4" />
                </div>
                <div className="font-body text-xs text-[#1A1A1A]/40 mt-1">12 spots left</div>
              </div>

              <div className="absolute -right-10 top-16 bg-[#2D5016] rounded-2xl shadow-lg p-4 w-36 animate-float" style={{ animationDelay: '3s' }}>
                <div className="font-body text-xs text-[#F5F0E8]/60 mb-2">Avg. Rating</div>
                <div className="font-display text-3xl font-semibold text-[#C9A84C]">4.9</div>
                <div className="flex gap-0.5 mt-1">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-3 h-3 text-[#C9A84C]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="font-body text-xs text-[#F5F0E8]/50 mt-1">from 840 reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#1A1A1A]/40 uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#1A1A1A]/20 to-transparent" />
      </div>
    </section>
  )
}
