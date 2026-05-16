import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] bg-[#F5F0E8] flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative w-24 h-24 mb-8"
          >
            <div className="absolute inset-0 bg-[#2D5016] rounded-full animate-pulse" />
            <div className="absolute inset-[6px] border-2 border-[#C9A84C] rounded-full" />
            <span className="absolute inset-0 flex items-center justify-center text-[#C9A84C] font-display font-bold text-3xl">V</span>
          </motion.div>
          
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'circOut' }}
              className="font-display text-2xl tracking-widest text-[#1A1A1A] uppercase"
            >
              Verdant
            </motion.h1>
          </div>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
            className="h-px bg-[#C9A84C] mt-4"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
