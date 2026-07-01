import { motion } from 'framer-motion'
import CyborgModel3D from './CyborgModel3D'
import { FloatingPanels } from './FloatingPanel'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

function NeonButton({ children, primary = false }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: primary
          ? '0 0 30px rgba(0,212,255,0.6), 0 0 60px rgba(168,85,247,0.3)'
          : '0 0 20px rgba(168,85,247,0.5)',
      }}
      whileTap={{ scale: 0.98 }}
      className={`relative px-8 py-3.5 font-orbitron text-sm font-semibold tracking-wider uppercase rounded-sm overflow-hidden transition-all duration-300 ${
        primary
          ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white'
          : 'glass neon-border text-cyber-blue hover:text-white'
      }`}
    >
      <span className="relative z-10">{children}</span>
      {primary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-blue opacity-0 hover:opacity-100 transition-opacity"
          style={{ mixBlendMode: 'overlay' }}
        />
      )}
    </motion.button>
  )
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-cyber-blue to-transparent" />
              <span className="font-mono text-xs text-cyber-blue/80 uppercase tracking-[0.4em]">
                System v4.0 Online
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
            >
              <span className="block neon-text text-glow-blue">ENTER THE</span>
              <span className="block text-white mt-1">
                CYBER{' '}
                <span className="neon-text text-glow-purple">ERA</span>
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-rajdhani text-lg md:text-xl text-white/60 max-w-lg mb-8 leading-relaxed"
            >
              AI Powered Human Evolution System
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <NeonButton primary>Explore System</NeonButton>
              <NeonButton>Activate Now</NeonButton>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/5"
            >
              {[
                { label: 'Active Units', value: '50K+' },
                { label: 'Uptime', value: '99.9%' },
                { label: 'AI Cores', value: '128' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-orbitron text-xl font-bold text-cyber-blue">{stat.value}</p>
                  <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px]"
          >
            <FloatingPanels />
            <CyborgModel3D className="w-full h-full" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-[90%] h-[90%] rounded-full border border-cyber-blue/10 border-dashed" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-cyber-blue rounded-full"
          />
        </div>
      </motion.div>
    </section>
  )
}
