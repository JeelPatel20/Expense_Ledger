import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StatCounter({ value, prefix = '', suffix = '', label, duration = 1.4 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, value, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center sm:text-left min-w-0"
    >
      <p className="num text-xl sm:text-2xl lg:text-3xl font-semibold text-ink900 dark:text-night-text whitespace-nowrap overflow-hidden text-ellipsis">
        {prefix}
        {display.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm text-ink900/55 dark:text-night-muted mt-1">{label}</p>
    </motion.div>
  )
}
