import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls, Environment, MeshDistortMaterial } from '@react-three/drei'

function FloatingTorus({ position, color, speed = 2 }) {
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={position} castShadow>
        <torusKnotGeometry args={[1, 0.3, 256, 32]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.2} />
      </mesh>
    </Float>
  )
}

function Blob({ position, color }) {
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <mesh position={position} castShadow>
        <icosahedronGeometry args={[1.2, 20]} />
        <MeshDistortMaterial color={color} distort={0.35} speed={1.5} roughness={0.1} metalness={0.3} />
      </mesh>
    </Float>
  )
}

const Hero3D = () => {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} shadows>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-5, -5, 3]} intensity={0.5} />

        <FloatingTorus position={[-2.2, 0.2, 0]} color={'#38bdf8'} speed={2.2} />
        <Blob position={[2.5, -0.3, 0]} color={'#22c55e'} />
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
          <mesh position={[0, 1.2, -1]}>
            <octahedronGeometry args={[0.9, 0]} />
            <meshStandardMaterial color={'#eab308'} metalness={0.5} roughness={0.3} />
          </mesh>
        </Float>

        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent pointer-events-none" />
    </div>
  )
}

export default Hero3D


