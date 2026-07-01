export default function CyberGrid() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 cyber-grid-bg opacity-40" />
      <div
        className="absolute bottom-0 left-0 right-0 h-[60vh] opacity-30"
        style={{
          background: 'linear-gradient(to top, rgba(0,212,255,0.08) 0%, transparent 100%)',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom center',
        }}
      />
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-cyber-blue/5 blur-[120px]" />
      <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-cyber-purple/5 blur-[100px]" />
    </div>
  )
}
