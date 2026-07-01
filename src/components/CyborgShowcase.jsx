import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { label: 'Speed Enhancement', value: '10x', icon: '⚡' },
  { label: 'Neural Intelligence', value: '99%', icon: '🧠' },
  { label: 'Cyber Vision', value: '360°', icon: '👁' },
]

function StatBar({ label, value, icon, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="glass neon-border rounded-lg p-4 flex items-center gap-4 group hover:shadow-neon transition-shadow duration-500"
    >
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-rajdhani text-sm text-white/50 uppercase tracking-wider">{label}</p>
        <p className="font-orbitron text-2xl font-bold text-cyber-blue">{value}</p>
      </div>
      <div className="w-1 h-10 bg-gradient-to-b from-cyber-blue to-cyber-purple rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  )
}

export default function CyborgShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="technology" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-cyber-purple" />
              <span className="font-mono text-xs text-cyber-purple/80 uppercase tracking-[0.3em]">
                Technology
              </span>
            </div>

            <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              NEXT GENERATION{' '}
              <span className="neon-text">CYBORG</span>{' '}
              TECHNOLOGY
            </h2>

            <p className="font-rajdhani text-lg text-white/60 leading-relaxed mb-10 max-w-lg">
              Advanced AI integrated robotic intelligence designed for the future of humanity.
            </p>

            <div className="space-y-4">
              {stats.map((stat, i) => (
                <StatBar key={stat.label} {...stat} delay={0.2 + i * 0.15} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/20 via-transparent to-cyber-purple/20 rounded-2xl blur-2xl" />

              <div className="relative glass-strong rounded-2xl p-8 hud-corner overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent" />

                <div className="relative aspect-square flex items-center justify-center">
                  <CyborgVisual />
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                  {['SCAN', 'SYNC', 'LINK'].map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] text-cyber-blue/60 px-3 py-1 glass rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-2xl border border-cyber-purple/20 pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function CyborgVisual() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
      <defs>
        <linearGradient id="cyberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00d4ff" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ring */}
      <circle cx="200" cy="200" r="180" stroke="url(#cyberGrad)" strokeWidth="0.5" opacity="0.3" strokeDasharray="8 4" />

      {/* Head outline */}
      <path
        d="M200 80 C160 80 140 120 140 160 L140 200 C140 220 160 240 200 240 C240 240 260 220 260 200 L260 160 C260 120 240 80 200 80Z"
        stroke="url(#cyberGrad)"
        strokeWidth="2"
        fill="rgba(0,212,255,0.05)"
        filter="url(#glow)"
      />

      {/* Visor */}
      <rect x="155" y="140" width="90" height="25" rx="4" fill="#00d4ff" opacity="0.8" filter="url(#glow)" />

      {/* Body */}
      <path
        d="M160 240 L160 320 C160 340 180 360 200 360 C220 360 240 340 240 320 L240 240"
        stroke="url(#cyberGrad)"
        strokeWidth="2"
        fill="rgba(168,85,247,0.05)"
      />

      {/* Core */}
      <circle cx="200" cy="290" r="20" fill="#a855f7" opacity="0.8" filter="url(#glow)">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
      </circle>

      {/* Arms */}
      <path d="M160 260 L100 300 L90 340" stroke="url(#cyberGrad)" strokeWidth="2" fill="none" />
      <path d="M240 260 L300 300 L310 340" stroke="url(#cyberGrad)" strokeWidth="2" fill="none" />

      {/* Circuit lines */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <line
          key={angle}
          x1="200"
          y1="200"
          x2={200 + 160 * Math.cos((angle * Math.PI) / 180)}
          y2={200 + 160 * Math.sin((angle * Math.PI) / 180)}
          stroke="#00d4ff"
          strokeWidth="0.5"
          opacity="0.2"
        >
          <animate attributeName="opacity" values="0.1;0.4;0.1" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
        </line>
      ))}

      {/* Data points */}
      {[
        [200, 80], [140, 160], [260, 160], [100, 300], [310, 340],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="#00d4ff" filter="url(#glow)">
          <animate attributeName="r" values="3;5;3" dur={`${1.5 + i * 0.3}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  )
}
