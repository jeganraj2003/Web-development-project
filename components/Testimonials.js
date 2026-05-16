import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Software Engineer, Bangalore',
    initials: 'AM',
    color: '#2D5016',
    rating: 5,
    text: "I came to Verdant burnt out and completely disconnected from my body. Six months later, I sleep better, manage stress in ways I never could before, and feel genuinely alive. The instructors don't teach yoga — they teach you how to live.",
    program: 'Pranayama Lab + Ashtanga',
    months: '8 months',
  },
  {
    name: 'Kavya Reddy',
    role: 'Artist & Designer',
    initials: 'KR',
    color: '#C9A84C',
    rating: 5,
    text: "Sound & Silence sessions have completely transformed my creative practice. I arrive stuck and leave with my mind open like a window. Priya holds space with such profound care — it's unlike any studio I've practiced in across India or abroad.",
    program: 'Sound & Silence',
    months: '14 months',
  },
  {
    name: 'Meera Iyer',
    role: 'New Mother',
    initials: 'MI',
    color: '#C0572A',
    rating: 5,
    text: "Mama Flow was my lifeline during pregnancy. The community of other mothers, the gentle guidance, the way the teachers adapt every class — I felt safe, celebrated, and strong. My daughter and I both benefited from every session.",
    program: 'Mama Flow',
    months: 'All 3 trimesters',
  },
  {
    name: 'Rohan Nair',
    role: 'Entrepreneur',
    initials: 'RN',
    color: '#4A3B6E',
    rating: 5,
    text: "I was skeptical about 'wellness' being anything more than trendy. Verdant proved me wrong. The Morning Flow class gave me a morning ritual that anchors my entire day. My team has noticed the difference — I lead from a calmer, clearer place.",
    program: 'Morning Flow',
    months: '11 months',
  },
  {
    name: 'Sanya Kapoor',
    role: 'Doctor, Internal Medicine',
    initials: 'SK',
    color: '#2D5016',
    rating: 5,
    text: "As a physician, I'm precise about evidence-based practices. What I found at Verdant is rare: instructors who understand anatomy deeply, combine traditional wisdom with research, and truly individualize their guidance. My chronic back pain is 90% resolved.",
    program: 'Deep Stillness + Yin',
    months: '16 months',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const t = testimonials[active]

  return (
    <section id="testimonials" className="py-32 bg-[#E8EDE4]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="animate-on-scroll flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <span className="font-mono text-xs tracking-[0.3em] text-[#7A9E5E] uppercase">Student Stories</span>
            <div className="h-px w-16 bg-[#C9A84C]" />
          </div>
          <h2 className="animate-on-scroll font-display text-5xl lg:text-6xl font-light text-[#1A1A1A]">
            Lives <em className="text-[#2D5016]">Transformed</em>
          </h2>
        </div>

        {/* Main testimonial */}
        <div className="animate-on-scroll mb-12 min-h-[400px]">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="rounded-3xl p-8 lg:p-12 relative overflow-hidden transition-all duration-700"
                style={{ backgroundColor: t.color }}
              >
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl bg-white" />
                <svg className="absolute top-8 left-8 w-16 h-16 text-white opacity-10" fill="currentColor" viewBox="0 0 100 100">
                  <path d="M29,20 L9,60 L29,60 L29,80 L49,80 L49,40 L29,40 Z" />
                  <path d="M69,20 L49,60 L69,60 L69,80 L89,80 L89,40 L69,40 Z" />
                </svg>

                <div className="relative">
                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-[#C9A84C]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="font-display text-2xl lg:text-3xl font-light italic text-[#F5F0E8] leading-relaxed mb-8">
                    "{t.text}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-6">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-[#1A1A1A] font-display font-semibold"
                        style={{ backgroundColor: '#F5F0E8' }}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-display text-lg text-[#F5F0E8]">{t.name}</div>
                        <div className="font-body text-sm text-[#F5F0E8]/60">{t.role}</div>
                      </div>
                    </div>
                    <div className="flex gap-6">
                      <div>
                        <div className="font-mono text-xs text-[#F5F0E8]/40">Program</div>
                        <div className="font-body text-sm text-[#F5F0E8]/80">{t.program}</div>
                      </div>
                      <div>
                        <div className="font-mono text-xs text-[#F5F0E8]/40">Journey</div>
                        <div className="font-body text-sm text-[#F5F0E8]/80">{t.months}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation dots */}
            <div className="flex items-center justify-center gap-3 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActive(i)
                    clearInterval(intervalRef.current)
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 bg-[#2D5016]' : 'w-2 bg-[#2D5016]/30 hover:bg-[#2D5016]/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Avatar strip */}
        <div className="animate-on-scroll flex items-center justify-center gap-4 flex-wrap">
          {testimonials.map((test, i) => (
            <button
              key={test.name}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 ${
                i === active
                  ? 'border-[#2D5016] bg-[#2D5016] text-[#F5F0E8]'
                  : 'border-[#1A1A1A]/15 bg-transparent text-[#1A1A1A]/60 hover:border-[#2D5016]/40'
              }`}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold font-display"
                style={{ backgroundColor: i === active ? 'rgba(255,255,255,0.2)' : test.color + '20', color: i === active ? '#F5F0E8' : test.color }}
              >
                {test.initials[0]}
              </div>
              <span className="font-body text-xs">{test.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
