import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei'
import { useRef } from 'react'

function AnimatedShapes() {
  const mesh = useRef()
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    mesh.current.rotation.x = Math.cos(t / 4) / 2
    mesh.current.rotation.y = Math.sin(t / 4) / 2
    mesh.current.rotation.z = Math.sin(t / 1.5) / 10
    mesh.current.position.y = Math.sin(t / 1.5) / 10
  })

  return (
    <>
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <Sphere ref={mesh} args={[1, 100, 200]} scale={1.5}>
          <MeshDistortMaterial
            color="#00d4ff"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.15}
            metalness={0.8}
            emissive="#007aff"
            emissiveIntensity={0.3}
            transparent={true}
            opacity={0.8}
          />
        </Sphere>
      </Float>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
    </>
  )
}

export default function AuthVisuals() {
  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <AnimatedShapes />
        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  )
}
