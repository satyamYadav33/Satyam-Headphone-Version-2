
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Torus, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Headphone Model
const HeadphoneModel = ({ color = "#00D4FF", autoRotate = false }: { color?: string, autoRotate?: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += 0.01;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Headband */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <torusGeometry args={[0.8, 0.08, 16, 100, Math.PI]} />
        <meshStandardMaterial color="#111" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Left Ear Cup */}
      <group position={[-0.8, -0.1, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 0.2, 32]} />
          <meshStandardMaterial color={color} roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} position={[-0.1, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.05, 32]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
      </group>

      {/* Right Ear Cup */}
      <group position={[0.8, -0.1, 0]}>
        <mesh rotation={[0, -Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 0.2, 32]} />
          <meshStandardMaterial color={color} roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh rotation={[0, -Math.PI / 2, 0]} position={[0.1, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.05, 32]} />
          <meshStandardMaterial color="#111" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
};

export const SoundVisualizer = () => {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < 50; i++) {
      p.push(new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10));
    }
    return p;
  }, []);

  return (
    <group>
      {points.map((pos, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2}>
          <Sphere args={[0.02, 16, 16]} position={pos}>
            <meshBasicMaterial color="#00D4FF" transparent opacity={0.3} />
          </Sphere>
        </Float>
      ))}
    </group>
  );
};

export default HeadphoneModel;
