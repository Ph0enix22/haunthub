import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface HauntedMansionProps {
  selectedRoom: string | null;
}

export default function HauntedMansion({ selectedRoom }: HauntedMansionProps) {
  const mansionRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (mansionRef.current) {
      mansionRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group>
      {/* Main Mansion Structure */}
      <mesh ref={mansionRef} position={[0, 0, 0]}>
        <boxGeometry args={[8, 6, 8]} />
        <meshStandardMaterial color="#2D1B4E" />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 4, 0]}>
        <coneGeometry args={[6, 3, 4]} />
        <meshStandardMaterial color="#1a0f2e" />
      </mesh>

      {/* Windows with glow */}
      <mesh position={[-2, 1, 4.01]}>
        <planeGeometry args={[1, 1.5]} />
        <meshStandardMaterial color="#F97316" emissive="#F97316" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[2, 1, 4.01]}>
        <planeGeometry args={[1, 1.5]} />
        <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.5} />
      </mesh>

      {/* Door */}
      <mesh position={[0, -1, 4.01]}>
        <planeGeometry args={[1.5, 3]} />
        <meshStandardMaterial color="#1F2937" />
      </mesh>

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Floating ghost indicator for selected room */}
      {selectedRoom && (
        <mesh position={[0, 8, 0]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial 
            color="#10B981" 
            emissive="#10B981" 
            emissiveIntensity={1}
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </group>
  );
}
