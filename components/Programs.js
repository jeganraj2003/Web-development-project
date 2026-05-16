import { useEffect, useRef } from 'react'

const programs = [
  {
    title: 'Morning Flow',
    category: 'Vinyasa',
    time: '6:30 AM — 7:45 AM',
    desc: 'An energizing practice to awaken your body and focus your mind for the day ahead.',
    color: '#2D5016',
  },
  {
    title: 'Deep Stillness',
    category: 'Yin Yoga',
    time: '5:30 PM — 6:45 PM',
    desc: 'Slow, meditative floor-based poses to target deep tissues and release tension.',
    color: '#7A9E5E',
  },
  {
    title: 'Pranayama Lab',
    category: 'Breathwork',
    time: '7:00 AM — 8:00 AM',
    desc: 'Master the art of conscious breathing to regulate your nervous system and energy.',
    color: '#C9A84C',
  },
  {
    title: 'Power Ashtanga',
    category: 'Dynamic',
    time: '6:00 PM — 7:30 PM',
    desc: 'A structured, physically demanding practice to build strength, flexibility, and heat.',
    color: '#C0572A',
  },
  {
    title: 'Sound & Silence',
    category: 'Meditation',
    time: 'Weekend Workshops',
    desc: 'Immersive sound baths and guided silence to reach profound states of relaxation.',
    color: '#4A3B6E',
  },
  {
    title: 'Mama Flow',
    category: 'Prenatal',
    time: 'Tues / Thurs 10 AM',
    desc: 'Safe, nurturing movement for mothers-to-be to connect with their body and baby.',
    color: '#D4DFC9',
  },
]

export default function Programs() {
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
      { threshold: 0.1 }
    )
    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll')
    elements?.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="programs" className="py-32 bg-[#F5F0E8]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="animate-on-scroll flex items-center gap-4 mb-6">
              <div className="h-px w-16 bg-[#C9A84C]" />
              <span className="font-mono text-xs tracking-[0.3em] text-[#7A9E5E] uppercase">Our Programs</span>
            </div>
            <h2 className="animate-on-scroll font-display text-5xl lg:text-7xl font-light text-[#1A1A1A] leading-tight">
              Paths to <br />
              <em className="text-[#2D5016]">Wellbeing</em>
            </h2>
          </div>
          <p className="animate-on-scroll max-w-sm font-body text-[#1A1A1A]/60 leading-relaxed mb-2">
            Whether you are a seasoned practitioner or stepping onto the mat for the first time, 
            we have a space designed for your journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="animate-on-scroll group bg-white rounded-[2rem] p-8 border border-[#2D5016]/05 hover:border-[#2D5016]/20 transition-all duration-500 hover:shadow-xl hover:shadow-[#2D5016]/05"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-start mb-12">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-display text-xl"
                  style={{ backgroundColor: program.color }}
                >
                  {program.title[0]}
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#7A9E5E] uppercase border border-[#7A9E5E]/20 px-3 py-1 rounded-full">
                  {program.category}
                </span>
              </div>
              
              <h3 className="font-display text-2xl text-[#1A1A1A] mb-3 group-hover:text-[#2D5016] transition-colors">
                {program.title}
              </h3>
              <p className="font-mono text-xs text-[#C9A84C] mb-6 tracking-wide">
                {program.time}
              </p>
              <p className="font-body text-[#1A1A1A]/60 text-sm leading-relaxed mb-8">
                {program.desc}
              </p>
              
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-sm font-body font-semibold text-[#1A1A1A] group-hover:gap-4 transition-all"
              >
                Book Now
                <svg className="w-4 h-4 text-[#2D5016]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
