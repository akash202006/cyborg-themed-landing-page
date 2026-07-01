import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Box, Torus } from '@react-three/drei'
function CyborgHead() {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Head */}
      <Box args={[1.2, 1.4, 1]} position={[0, 1.8, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
      </Box>

      {/* Visor */}
      <Box args={[1.0, 0.3, 0.15]} position={[0, 2.0, 0.45]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={2}
          metalness={0.5}
          roughness={0.1}
        />
      </Box>

      {/* Neck */}
      <Box args={[0.4, 0.3, 0.4]} position={[0, 1.0, 0]}>
        <meshStandardMaterial color="#2a2a4e" metalness={0.8} roughness={0.3} />
      </Box>

      {/* Torso */}
      <Box args={[1.6, 1.8, 0.8]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
      </Box>

      {/* Core reactor */}
      <Sphere args={[0.25, 32, 32]} position={[0, 0.2, 0.45]}>
        <MeshDistortMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={3}
          distort={0.3}
          speed={2}
          metalness={0.8}
          roughness={0.1}
        />
      </Sphere>

      {/* Shoulders */}
      {[-1, 1].map((x) => (
        <Box key={x} args={[0.5, 0.5, 0.5]} position={[x * 1.1, 0.8, 0]}>
          <meshStandardMaterial color="#2a2a4e" metalness={0.8} roughness={0.3} />
        </Box>
      ))}

      {/* Arms */}
      {[-1, 1].map((x) => (
        <group key={x}>
          <Box args={[0.35, 1.2, 0.35]} position={[x * 1.3, 0, 0]}>
            <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
          </Box>
          <Box args={[0.3, 0.8, 0.3]} position={[x * 1.3, -1.0, 0]}>
            <meshStandardMaterial color="#2a2a4e" metalness={0.8} roughness={0.3} />
          </Box>
        </group>
      ))}

      {/* Energy rings */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Torus args={[1.8, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.5, 0]}>
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={1.5}
            transparent
            opacity={0.6}
          />
        </Torus>
      </Float>

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
        <Torus args={[2.2, 0.015, 16, 100]} rotation={[Math.PI / 3, 0.5, 0]} position={[0, 0.5, 0]}>
          <meshStandardMaterial
            color="#a855f7"
            emissive="#a855f7"
            emissiveIntensity={1}
            transparent
            opacity={0.4}
          />
        </Torus>
      </Float>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.8} color="#a855f7" />
      <spotLight
        position={[0, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        color="#ffffff"
      />
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <CyborgHead />
      </Float>
    </>
  )
}

export default function CyborgModel3D({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-radial from-cyber-blue/10 via-transparent to-transparent rounded-full blur-3xl" />
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
