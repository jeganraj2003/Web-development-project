import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: "What should I bring to my first class?",
    answer: "Just yourself and some comfortable clothing! We provide high-quality mats, blocks, and bolsters. We recommend bringing a water bottle and an open mind. If you prefer using your own mat, you're welcome to bring it."
  },
  {
    question: "I've never done yoga before. Which class is best?",
    answer: "Welcome! Our 'Morning Flow' and 'Deep Stillness' classes are very beginner-friendly. Our instructors are trained to provide modifications for all levels, so you'll feel supported regardless of where you start."
  },
  {
    question: "Do I need to book in advance?",
    answer: "Yes, we recommend booking at least 24 hours in advance as our classes are kept small (maximum 12 students) to ensure personalized attention and a peaceful environment."
  },
  {
    question: "Where is the studio located?",
    answer: "We are located at 12, Sankey Road, Sadashivanagar, Bangalore. It's a peaceful sanctuary in the heart of the city, easily accessible with dedicated parking for our students."
  }
]

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section className="py-32 bg-[#F5F0E8]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-[#C9A84C]" />
            <span className="font-mono text-xs tracking-[0.3em] text-[#7A9E5E] uppercase">Common Questions</span>
            <div className="h-px w-16 bg-[#C9A84C]" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-light text-[#1A1A1A]">
            Curiosity <em className="text-[#2D5016]">Corner</em>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div 
              key={i}
              className="border border-[#2D5016]/10 rounded-2xl overflow-hidden bg-white/30 backdrop-blur-sm"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#2D5016]/05 transition-colors"
              >
                <span className="font-display text-xl text-[#1A1A1A]">{faq.question}</span>
                <motion.div
                  animate={{ rotate: activeIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-[#7A9E5E]" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-8 pb-6 font-body text-[#1A1A1A]/60 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
