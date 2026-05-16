

export default function Marquee() {
  const items = [
    'Hatha Yoga', '✦', 'Vinyasa Flow', '✦', 'Pranayama', '✦', 'Meditation', '✦',
    'Yin Yoga', '✦', 'Sound Healing', '✦', 'Restorative', '✦', 'Power Yoga', '✦',
    'Ashtanga', '✦', 'Breathwork', '✦', 'Kundalini', '✦', 'Nidra', '✦',
  ]
  const doubled = [...items, ...items]

  return (
    <div className="py-6 bg-[#2D5016] overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2D5016] via-transparent to-[#2D5016] z-10 pointer-events-none" />
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`inline-block px-4 font-body text-sm tracking-widest uppercase ${
              item === '✦' ? 'text-[#C9A84C]' : 'text-[#F5F0E8]/80'
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
