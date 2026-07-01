import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-blue/5 via-transparent to-cyber-purple/5" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-cyber-blue/10 to-transparent blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-strong neon-border rounded-3xl p-12 md:p-16 hud-corner relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-purple to-transparent" />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-cyber-blue to-cyber-purple p-0.5">
                <div className="w-full h-full bg-cyber-darker rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 text-cyber-blue" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
              </div>
            </motion.div>

            <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-4">
              READY TO <span className="neon-text">UPGRADE</span>
              <br />
              YOUR FUTURE?
            </h2>

            <p className="font-rajdhani text-lg text-white/50 mb-10 max-w-lg mx-auto">
              Join the next generation of cyber technology.
            </p>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 40px rgba(0,212,255,0.6), 0 0 80px rgba(168,85,247,0.3)',
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-12 py-4 font-orbitron text-sm font-bold tracking-[0.2em] uppercase bg-gradient-to-r from-cyber-blue via-cyan-400 to-cyber-purple text-white rounded-sm overflow-hidden group"
            >
              <span className="relative z-10">Activate System</span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
          </div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-white/5"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-orbitron text-sm tracking-[0.3em] neon-text">CYBORG</p>
            <p className="font-mono text-xs text-white/30">
              © 2026 CYBORG Systems. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'Discord', 'GitHub'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-mono text-xs text-white/30 hover:text-cyber-blue transition-colors uppercase tracking-wider"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </motion.footer>
      </div>
    </section>
  )
}
