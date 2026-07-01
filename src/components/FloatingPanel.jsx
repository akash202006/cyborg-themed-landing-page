import { motion } from 'framer-motion'

export default function FloatingPanel({ title, value, unit, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6 }}
      className={`glass neon-border rounded-lg p-3 hud-corner ${className}`}
    >
      <p className="font-mono text-[10px] text-cyber-blue/70 uppercase tracking-widest mb-1">
        {title}
      </p>
      <p className="font-orbitron text-lg font-bold text-white">
        {value}
        {unit && <span className="text-cyber-blue text-sm ml-1">{unit}</span>}
      </p>
    </motion.div>
  )
}

export function FloatingPanels() {
  return (
    <>
      <FloatingPanel
        title="Neural Sync"
        value="98.7"
        unit="%"
        className="absolute top-[15%] left-[5%] hidden lg:block"
        delay={1.2}
      />
      <FloatingPanel
        title="Power Core"
        value="ONLINE"
        className="absolute top-[30%] right-[8%] hidden lg:block"
        delay={1.4}
      />
      <FloatingPanel
        title="AI Status"
        value="ACTIVE"
        className="absolute bottom-[25%] left-[8%] hidden lg:block"
        delay={1.6}
      />
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-[15%] right-[5%] glass neon-border rounded-lg p-3 hidden lg:block hud-corner"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]" />
          <span className="font-mono text-[10px] text-green-400/80 uppercase tracking-widest">
            System Live
          </span>
        </div>
        <div className="space-y-1">
          {[85, 72, 94].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${w}%` }}
                  transition={{ delay: 2 + i * 0.2, duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  )
}
