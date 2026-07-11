import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { pythonFacts } from '../data/pythonFacts'

export default function DidYouKnow() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % pythonFacts.length)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="h-12 max-w-md text-center text-sm text-slate-400">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
        >
          💡 Did you know? {pythonFacts[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
