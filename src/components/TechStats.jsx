import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const isNumeric = typeof target === 'number'

  useEffect(() => {
    if (!isInView || !isNumeric) return

    let start = 0
    const end = target
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(start + (end - start) * eased))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, target, duration, isNumeric])

  if (!isNumeric) {
    return (
      <span ref={ref} className="font-orbitron text-5xl md:text-6xl font-black neon-text">
        {target}
      </span>
    )
  }

  return (
    <span ref={ref} className="font-orbitron text-5xl md:text-6xl font-black neon-text">
      {prefix}{count}{suffix}
    </span>
  )
}

const stats = [
  { value: 99, suffix: '%', label: 'AI Accuracy', icon: '🎯' },
  { value: '24/7', label: 'System Active', icon: '⚙️' },
  { value: 1000, suffix: '+', label: 'Cyber Modules', icon: '🔧' },
]

export default function TechStats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-blue/[0.02] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-cyber-purple/80 uppercase tracking-[0.4em]">
            Performance Metrics
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold mt-4">
            SYSTEM <span className="neon-text">STATISTICS</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative group"
            >
              <div className="glass-strong neon-border rounded-2xl p-8 md:p-10 text-center hud-corner transition-all duration-500 group-hover:shadow-neon-lg">
                <div className="text-3xl mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                  {stat.icon}
                </div>

                <AnimatedCounter
                  target={stat.value}
                  suffix={stat.suffix}
                />

                <p className="font-rajdhani text-lg text-white/50 mt-4 uppercase tracking-wider">
                  {stat.label}
                </p>

                <motion.div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-cyber-blue to-cyber-purple group-hover:w-3/4 transition-all duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
