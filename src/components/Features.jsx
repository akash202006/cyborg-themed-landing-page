import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    title: 'AI Brain',
    description: 'Advanced Neural Processing System',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C8 2 5 5 5 9c0 2 1 4 2 5v6c0 1 1 2 2 2h6c1 0 2-1 2-2v-6c1-1 2-3 2-5 0-4-3-7-7-7z" />
        <circle cx="9" cy="9" r="1" fill="currentColor" />
        <circle cx="15" cy="9" r="1" fill="currentColor" />
        <path d="M9 14h6" />
      </svg>
    ),
    gradient: 'from-cyber-blue to-cyan-400',
  },
  {
    title: 'Cyber Vision',
    description: 'Enhanced Visual Intelligence',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    gradient: 'from-cyan-400 to-cyber-purple',
  },
  {
    title: 'Robotic Core',
    description: 'High Performance Mechanical System',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
    gradient: 'from-cyber-purple to-pink-500',
  },
  {
    title: 'Quantum Network',
    description: 'Connected Future Infrastructure',
    icon: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        <path d="M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
    gradient: 'from-pink-500 to-cyber-blue',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl blur-xl from-cyber-blue/10 to-cyber-purple/10" />

      <div className="relative glass neon-border rounded-xl p-6 md:p-8 h-full transition-all duration-500 group-hover:shadow-neon-lg group-hover:border-cyber-blue/50 hud-corner">
        <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.gradient} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
          <div className="w-full h-full bg-cyber-darker rounded-lg flex items-center justify-center text-cyber-blue">
            {feature.icon}
          </div>
        </div>

        <h3 className="font-orbitron text-lg font-bold mb-3 group-hover:text-cyber-blue transition-colors">
          {feature.title}
        </h3>
        <p className="font-rajdhani text-white/50 leading-relaxed">
          {feature.description}
        </p>

        <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="font-mono text-[10px] text-cyber-blue uppercase tracking-widest">
            Learn More
          </span>
          <svg className="w-4 h-4 text-cyber-blue group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="features" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-cyber-blue/80 uppercase tracking-[0.4em]">
            Core Systems
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold mt-4">
            ADVANCED <span className="neon-text">FEATURES</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
