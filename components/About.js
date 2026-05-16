import { useEffect, useRef } from 'react'

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )
    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const values = [
    { icon: '🌿', title: 'Ancient Wisdom', desc: 'Rooted in 5,000-year-old yogic traditions adapted for modern life.' },
    { icon: '🔬', title: 'Modern Science', desc: 'Every practice is backed by contemporary neuroscience and physiology.' },
    { icon: '🌱', title: 'Personal Growth', desc: 'Tailored journeys that honor your unique body, mind, and spirit.' },
  ]

  return (
    <section id="about" className="py-32 bg-[#F5F0E8]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Label */}
        <div className="animate-on-scroll flex items-center gap-4 mb-16">
          <div className="h-px w-16 bg-[#C9A84C]" />
          <span className="font-mono text-xs tracking-[0.3em] text-[#7A9E5E] uppercase">Our Philosophy</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Text */}
          <div>
            <h2 className="animate-on-scroll-left font-display text-5xl lg:text-6xl leading-tight font-light text-[#1A1A1A] mb-8">
              Where Stillness<br />
              <em className="text-[#2D5016]">Meets</em> Strength
            </h2>
            <p className="animate-on-scroll text-[#1A1A1A]/60 font-body text-lg leading-relaxed mb-6" style={{ transitionDelay: '0.1s' }}>
              Verdant Wellness Studio was born from a simple belief: that every human being carries within them 
              a profound capacity for healing, growth, and joy. Founded in 2018 by Priya Sharma — a certified 
              yoga therapist with over 15 years of study across India and Nepal — our studio is more than a 
              place to practice. It's a community, a sanctuary, a second home.
            </p>
            <p className="animate-on-scroll text-[#1A1A1A]/60 font-body text-lg leading-relaxed mb-10" style={{ transitionDelay: '0.2s' }}>
              We believe wellness is not a destination — it's the texture of how you live each day. Through 
              intentional movement, conscious breathing, and mindful stillness, we guide you to discover 
              the garden already blooming inside you.
            </p>

            {/* Signature */}
            <div className="animate-on-scroll flex items-center gap-4" style={{ transitionDelay: '0.3s' }}>
              <div className="w-12 h-12 rounded-full bg-[#2D5016]/10 flex items-center justify-center">
                <span className="font-display text-[#2D5016] font-semibold">P</span>
              </div>
              <div>
                <div className="font-display text-lg text-[#1A1A1A]">Priya Sharma</div>
                <div className="font-body text-sm text-[#7A9E5E]">Founder & Lead Instructor</div>
              </div>
            </div>
          </div>

          {/* Right - Visual grid */}
          <div className="animate-on-scroll-right">
            <div className="grid grid-cols-2 gap-4">
              {/* Large card */}
              <div className="col-span-2 bg-[#2D5016] rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#7A9E5E]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative">
                  <div className="font-display text-6xl font-light text-[#C9A84C] mb-2">2018</div>
                  <div className="font-body text-[#F5F0E8]/70 text-sm">Year we opened our doors</div>
                  <div className="mt-6 font-display text-xl italic text-[#F5F0E8]/90 leading-relaxed">
                    "Yoga is not about touching your toes. It's about what you learn on the way down."
                  </div>
                  <div className="mt-3 font-body text-xs text-[#C9A84C]/80 tracking-widest uppercase">— Jigar Gor</div>
                </div>
              </div>

              {/* Value cards */}
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className={`${i === 0 ? 'col-span-2 md:col-span-1' : ''} bg-[#E8EDE4] rounded-3xl p-6 hover:bg-[#D4DFC9] transition-colors duration-300 cursor-default`}
                >
                  <div className="text-2xl mb-3">{v.icon}</div>
                  <div className="font-display text-lg text-[#1A1A1A] mb-2">{v.title}</div>
                  <div className="font-body text-sm text-[#1A1A1A]/60 leading-relaxed">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
