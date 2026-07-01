import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CyborgShowcase from './components/CyborgShowcase'
import Features from './components/Features'
import TechStats from './components/TechStats'
import AIInterface from './components/AIInterface'
import CTA from './components/CTA'
import ParticleBackground from './components/ParticleBackground'
import CyberGrid from './components/CyberGrid'

function App() {
  return (
    <div className="relative min-h-screen bg-cyber-darker">
      <ParticleBackground />
      <CyberGrid />
      <div className="fixed inset-0 scanline z-[1] pointer-events-none" />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <CyborgShowcase />
          <Features />
          <TechStats />
          <AIInterface />
          <CTA />
        </main>
      </div>
    </div>
  )
}

export default App
