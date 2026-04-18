import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, TorusKnot, MeshDistortMaterial, Float, Stars, MeshWobbleMaterial } from '@react-three/drei'
import { useRef } from 'react'

function Scene() {
  return (
    <>
      <Stars radius={100} depth={50} count={2000} factor={2} saturation={0} fade speed={0.5} />
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <TorusKnot args={[1, 0.3, 256, 64]} scale={1.8} position={[0, 0, 0]}>
          <MeshWobbleMaterial
            color="#00d4ff"
            factor={0.3}
            speed={1.5}
            roughness={0.15}
            metalness={0.8}
            emissive="#007aff"
            emissiveIntensity={0.4}
            transparent={true}
            opacity={0.8}
          />
        </TorusKnot>
      </Float>
      
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
      <spotLight position={[0, 10, 0]} intensity={1.2} color="#007aff" angle={0.3} penumbra={1} />
    </>
  )
}

export default function Hero3D() {
  return (
    <div className="hero-3d-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <Scene />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      <style jsx>{`
        .hero-3d-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
      `}</style>
    </div>
  )
}
