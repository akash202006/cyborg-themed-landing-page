import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const logs = [
  { time: '00:01:23', msg: 'Neural network initialized', type: 'info' },
  { time: '00:01:24', msg: 'Quantum sync established', type: 'success' },
  { time: '00:01:25', msg: 'Cyber modules loaded: 1024', type: 'info' },
  { time: '00:01:26', msg: 'AI core temperature: optimal', type: 'success' },
  { time: '00:01:27', msg: 'Scanning biometric data...', type: 'warning' },
  { time: '00:01:28', msg: 'Enhancement protocols ready', type: 'success' },
  { time: '00:01:29', msg: 'All systems operational', type: 'success' },
]

function ProgressBar({ label, value, color, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-mono text-xs text-white/50 uppercase tracking-wider">{label}</span>
        <span className="font-orbitron text-sm text-cyber-blue">{value}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function StatusIndicator({ label, status, color }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5">
      <span className="font-rajdhani text-sm text-white/60">{label}</span>
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${color} animate-pulse`} />
        <span className="font-mono text-xs uppercase tracking-wider">{status}</span>
      </div>
    </div>
  )
}

export default function AIInterface() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [visibleLogs, setVisibleLogs] = useState([])

  useEffect(() => {
    if (!isInView) return

    logs.forEach((_, i) => {
      setTimeout(() => {
        setVisibleLogs((prev) => [...prev, i])
      }, i * 400)
    })
  }, [isInView])

  const typeColors = {
    info: 'text-cyber-blue',
    success: 'text-green-400',
    warning: 'text-yellow-400',
  }

  return (
    <section id="ai-core" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs text-cyber-blue/80 uppercase tracking-[0.4em]">
            Command Center
          </span>
          <h2 className="font-orbitron text-3xl md:text-5xl font-bold mt-4">
            AI <span className="neon-text">INTERFACE</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-strong neon-border rounded-2xl overflow-hidden hud-corner"
        >
          {/* Terminal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-white/40 ml-2">
                cyborg_ai_terminal.exe
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-[10px] text-green-400 uppercase">Connected</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-0">
            {/* Left panel - Status */}
            <div className="p-6 border-b lg:border-b-0 lg:border-r border-white/10">
              <h3 className="font-orbitron text-sm text-cyber-blue mb-6 uppercase tracking-wider">
                System Status
              </h3>
              <div className="space-y-1">
                <StatusIndicator label="Main Core" status="Online" color="bg-green-400 shadow-[0_0_8px_#4ade80]" />
                <StatusIndicator label="Neural Link" status="Active" color="bg-cyber-blue shadow-[0_0_8px_#00d4ff]" />
                <StatusIndicator label="Quantum Bridge" status="Synced" color="bg-cyber-purple shadow-[0_0_8px_#a855f7]" />
                <StatusIndicator label="Defense Grid" status="Armed" color="bg-yellow-400 shadow-[0_0_8px_#facc15]" />
              </div>

              <div className="mt-8 space-y-5">
                <ProgressBar label="Energy Level" value={87} color="from-cyber-blue to-cyan-400" delay={0.3} />
                <ProgressBar label="Neural Connection" value={94} color="from-cyan-400 to-cyber-purple" delay={0.5} />
                <ProgressBar label="AI Processing" value={76} color="from-cyber-purple to-pink-500" delay={0.7} />
              </div>
            </div>

            {/* Center panel - Visualizer */}
            <div className="p-6 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col items-center justify-center min-h-[300px]">
              <div className="relative w-48 h-48">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-cyber-blue/30 border-dashed"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-4 rounded-full border border-cyber-purple/30"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <motion.p
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="font-orbitron text-4xl font-black neon-text"
                    >
                      AI
                    </motion.p>
                    <p className="font-mono text-[10px] text-white/40 mt-1 uppercase tracking-widest">
                      Core Active
                    </p>
                  </div>
                </div>

                {[0, 90, 180, 270].map((angle, i) => (
                  <motion.div
                    key={angle}
                    className="absolute w-3 h-3 rounded-full bg-cyber-blue"
                    style={{
                      top: `${50 + 45 * Math.sin((angle * Math.PI) / 180)}%`,
                      left: `${50 + 45 * Math.cos((angle * Math.PI) / 180)}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 w-full">
                {[
                  { label: 'CPU', value: '42°C' },
                  { label: 'RAM', value: '16GB' },
                  { label: 'NET', value: '1.2TB' },
                ].map((item) => (
                  <div key={item.label} className="text-center glass rounded-lg p-2">
                    <p className="font-mono text-[10px] text-white/40">{item.label}</p>
                    <p className="font-orbitron text-sm text-cyber-blue">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right panel - Logs */}
            <div className="p-6">
              <h3 className="font-orbitron text-sm text-cyber-purple mb-4 uppercase tracking-wider">
                Activity Logs
              </h3>
              <div className="font-mono text-xs space-y-2 h-[280px] overflow-hidden">
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={visibleLogs.includes(i) ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3 }}
                    className="flex gap-3 py-1"
                  >
                    <span className="text-white/20 shrink-0">[{log.time}]</span>
                    <span className={typeColors[log.type]}>{log.msg}</span>
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-cyber-blue ml-1"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
