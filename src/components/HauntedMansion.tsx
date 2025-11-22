import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import { Text } from '@react-three/drei';

interface HauntedMansionProps {
  selectedRoom: string | null;
}

export default function HauntedMansion({ selectedRoom }: HauntedMansionProps) {
  const mansionRef = useRef<Group>(null);
  const firewallRef = useRef<Mesh>(null);
  const scannerRef = useRef<Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    // Glitching effect on mansion
    if (mansionRef.current) {
      mansionRef.current.rotation.y = Math.sin(time * 0.1) * 0.05;
      // Random glitch
      if (Math.random() > 0.98) {
        mansionRef.current.position.x = (Math.random() - 0.5) * 0.1;
      } else {
        mansionRef.current.position.x = 0;
      }
    }

    // Rotating firewall shield
    if (firewallRef.current) {
      firewallRef.current.rotation.y = time * 0.5;
      firewallRef.current.rotation.z = Math.sin(time * 0.3) * 0.2;
    }

    // Pulsing scanner
    if (scannerRef.current) {
      const pulse = Math.sin(time * 2) * 0.5 + 0.5;
      scannerRef.current.scale.setScalar(1 + pulse * 0.3);
    }
  });

  return (
    <group ref={mansionRef}>
      {/* Main Smart Home Structure - Dark with tech panels */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[8, 6, 8]} />
        <meshStandardMaterial 
          color="#0a0a0a" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Tech Panel Lines - Glowing edges */}
      <lineSegments position={[0, 0, 0]}>
        <edgesGeometry attach="geometry">
          <boxGeometry args={[8, 6, 8]} />
        </edgesGeometry>
        <lineBasicMaterial color="#00ff00" />
      </lineSegments>

      {/* Corrupted Roof - Server rack style */}
      <mesh position={[0, 4, 0]}>
        <boxGeometry args={[6, 1, 6]} />
        <meshStandardMaterial 
          color="#1a1a1a"
          emissive="#ff0000"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Security Camera Feeds - Windows as monitors */}
      {/* Left window - Compromised (red) */}
      <mesh position={[-2.5, 1, 4.01]}>
        <planeGeometry args={[1.5, 1.5]} />
        <meshStandardMaterial 
          color="#ff0000" 
          emissive="#ff0000" 
          emissiveIntensity={0.8}
        />
      </mesh>
      <Text
        position={[-2.5, 1, 4.02]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        BREACH
      </Text>

      {/* Right window - Scanning (orange) */}
      <mesh position={[2.5, 1, 4.01]}>
        <planeGeometry args={[1.5, 1.5]} />
        <meshStandardMaterial 
          color="#F97316" 
          emissive="#F97316" 
          emissiveIntensity={0.6}
        />
      </mesh>
      <Text
        position={[2.5, 1, 4.02]}
        fontSize={0.15}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        SCANNING
      </Text>

      {/* Authentication Door - Weak password indicator */}
      <mesh position={[0, -1, 4.01]}>
        <planeGeometry args={[1.8, 3.5]} />
        <meshStandardMaterial 
          color="#1F2937"
          emissive="#dc2626"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Door lock panel */}
      <mesh position={[0.6, -1, 4.02]}>
        <boxGeometry args={[0.3, 0.5, 0.05]} />
        <meshStandardMaterial 
          color="#000000"
          emissive="#ff0000"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Firewall Shield - Cracked hologram */}
      <mesh ref={firewallRef} position={[0, 2, 6]}>
        <torusGeometry args={[2, 0.1, 16, 32]} />
        <meshStandardMaterial 
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={1}
          transparent
          opacity={0.4}
          wireframe
        />
      </mesh>

      {/* Network Scanner Ring */}
      <mesh ref={scannerRef} position={[0, -3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8, 9, 32]} />
        <meshStandardMaterial 
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={0.8}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* IoT Devices - Vulnerable endpoints */}
      {/* Left IoT device - compromised */}
      <mesh position={[-3, -2, 3]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#dc2626"
          emissive="#dc2626"
          emissiveIntensity={1}
        />
      </mesh>

      {/* Right IoT device - vulnerable */}
      <mesh position={[3, -2, 3]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Back IoT device - secure */}
      <mesh position={[0, -2, -3]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial 
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Network Grid Floor - Infrastructure */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[50, 50, 20, 20]} />
        <meshStandardMaterial 
          color="#0f172a"
          wireframe
          opacity={0.3}
          transparent
        />
      </mesh>

      {/* Solid ground beneath */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.1, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#000000" />
      </mesh>

      {/* Intrusion Alert - When room selected */}
      {selectedRoom && (
        <group position={[0, 8, 0]}>
          <mesh>
            <octahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial 
              color="#dc2626" 
              emissive="#dc2626" 
              emissiveIntensity={2}
              transparent
              opacity={0.8}
            />
          </mesh>
          <Text
            position={[0, 1.5, 0]}
            fontSize={0.4}
            color="#ff0000"
            anchorX="center"
            anchorY="middle"
          >
            ALERT
          </Text>
        </group>
      )}

      {/* Exploit Path Indicators - Floating data packets */}
      <mesh position={[-4, 1, 2]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial 
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={1}
        />
      </mesh>

      <mesh position={[4, 1, -2]}>
        <boxGeometry args={[0.2, 0.2, 0.2]} />
        <meshStandardMaterial 
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={1}
        />
      </mesh>
    </group>
  );
}
