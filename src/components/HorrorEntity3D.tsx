import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import * as THREE from 'three';

interface HorrorEntity3DProps {
  type: 'ghost' | 'malware' | 'breach' | 'corruption';
  position: [number, number, number];
  active: boolean;
}

export default function HorrorEntity3D({ type, position, active }: HorrorEntity3DProps) {
  const meshRef = useRef<Mesh>(null);
  const timeRef = useRef(0);

  // Create glitchy material
  const material = useMemo(() => {
    const colors = {
      ghost: new THREE.Color(0x10b981),
      malware: new THREE.Color(0xdc2626),
      breach: new THREE.Color(0xf59e0b),
      corruption: new THREE.Color(0x8b5cf6),
    };

    return new THREE.MeshStandardMaterial({
      color: colors[type],
      emissive: colors[type],
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.8,
      wireframe: Math.random() > 0.5,
    });
  }, [type]);

  useFrame((_state, delta) => {
    if (!meshRef.current || !active) return;

    timeRef.current += delta;

    // Glitchy, laggy movement
    const glitchFactor = Math.sin(timeRef.current * 10) > 0.9 ? Math.random() * 0.5 : 0;
    
    // Uncanny, jerky rotation
    meshRef.current.rotation.x += (Math.sin(timeRef.current * 2) * 0.1 + glitchFactor);
    meshRef.current.rotation.y += (Math.cos(timeRef.current * 3) * 0.1 + glitchFactor);
    
    // Morphing scale (pixelating effect)
    const scale = 1 + Math.sin(timeRef.current * 5) * 0.3 + glitchFactor;
    meshRef.current.scale.set(scale, scale, scale);

    // Sudden intrusion movement
    if (Math.random() > 0.98) {
      meshRef.current.position.x += (Math.random() - 0.5) * 2;
      meshRef.current.position.y += (Math.random() - 0.5) * 2;
    }

    // Pulsing opacity
    if (material.opacity !== undefined) {
      material.opacity = 0.5 + Math.sin(timeRef.current * 4) * 0.3;
    }

    // Random glitch effect
    if (Math.random() > 0.95) {
      material.wireframe = !material.wireframe;
    }
  });

  if (!active) return null;

  return (
    <group position={position}>
      {/* Main entity body */}
      <mesh ref={meshRef} material={material}>
        {type === 'ghost' && <octahedronGeometry args={[1, 0]} />}
        {type === 'malware' && <icosahedronGeometry args={[1, 1]} />}
        {type === 'breach' && <tetrahedronGeometry args={[1, 0]} />}
        {type === 'corruption' && <dodecahedronGeometry args={[1, 0]} />}
      </mesh>

      {/* Glowing particles around entity */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 10) * Math.PI * 2) * 2,
            Math.sin((i / 10) * Math.PI * 2) * 2,
            Math.sin(timeRef.current + i) * 0.5,
          ]}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color={material.color} transparent opacity={0.6} />
        </mesh>
      ))}

      {/* Point light for dramatic effect */}
      <pointLight
        color={material.color}
        intensity={active ? 2 : 0}
        distance={10}
        decay={2}
      />
    </group>
  );
}
