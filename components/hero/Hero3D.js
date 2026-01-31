"use client";
import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";

function Sphere() {
  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh>
        <sphereGeometry args={[1.6, 64, 64]} />
        <meshStandardMaterial
          color="#7c3aed"
          roughness={0.15}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 2]} intensity={1.2} />
      <Sphere />
      <Environment preset="city" />
    </Canvas>
  );
}
