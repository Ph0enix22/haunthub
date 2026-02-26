import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CyberSecurityVisualization() {
  const [threats, setThreats] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    // Generate random threat particles
    const interval = setInterval(() => {
      const newThreat = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      };
      setThreats(prev => [...prev.slice(-5), newThreat]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Globe connection points (major cities)
  const nodes = [
    { x: 30, y: 40, label: 'NA' }, // North America
    { x: 50, y: 35, label: 'EU' }, // Europe
    { x: 70, y: 45, label: 'AS' }, // Asia
    { x: 35, y: 65, label: 'SA' }, // South America
    { x: 55, y: 70, label: 'AF' }, // Africa
    { x: 75, y: 65, label: 'OC' }, // Oceania
  ];

  // Connections between nodes
  const connections = [
    [0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]
  ];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Holographic Globe */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative w-96 h-96"
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Globe wireframe circles */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`circle-${i}`}
              className="absolute inset-0 border-2 border-cyan-500/20 rounded-full"
              style={{
                transform: `rotateY(${i * 22.5}deg) rotateX(60deg)`,
              }}
              animate={{
                borderColor: ['rgba(6, 182, 212, 0.2)', 'rgba(16, 185, 129, 0.3)', 'rgba(6, 182, 212, 0.2)'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Horizontal latitude lines */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`lat-${i}`}
              className="absolute left-1/2 border border-lime-500/20 rounded-full"
              style={{
                width: `${100 - i * 15}%`,
                height: `${100 - i * 15}%`,
                top: `${i * 10}%`,
                transform: 'translateX(-50%)',
              }}
            />
          ))}

          {/* Network Nodes */}
          {nodes.map((node, i) => (
            <motion.div
              key={`node-${i}`}
              className="absolute"
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <div className="relative">
                <div className="w-3 h-3 bg-lime-400 rounded-full shadow-lg shadow-lime-400/50" />
                <motion.div
                  className="absolute inset-0 bg-lime-400 rounded-full"
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-cyan-400 font-mono">
                  {node.label}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Connection Lines */}
          {connections.map(([start, end], i) => {
            const startNode = nodes[start];
            const endNode = nodes[end];
            const length = Math.sqrt(
              Math.pow(endNode.x - startNode.x, 2) + Math.pow(endNode.y - startNode.y, 2)
            );
            const angle = Math.atan2(endNode.y - startNode.y, endNode.x - startNode.x) * (180 / Math.PI);

            return (
              <motion.div
                key={`connection-${i}`}
                className="absolute h-0.5 bg-gradient-to-r from-cyan-500/30 via-lime-400/50 to-cyan-500/30 origin-left"
                style={{
                  left: `${startNode.x}%`,
                  top: `${startNode.y}%`,
                  width: `${length}%`,
                  transform: `rotate(${angle}deg)`,
                }}
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
              >
                {/* Data packet traveling along line */}
                <motion.div
                  className="absolute w-2 h-2 bg-lime-400 rounded-full shadow-lg shadow-lime-400/50"
                  animate={{
                    left: ['0%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                    ease: 'linear',
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Flowing Data Streams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute text-xs font-mono text-cyan-500/30"
            style={{
              left: `${(i * 5) % 100}%`,
              top: '-10%',
            }}
            animate={{
              y: ['0vh', '110vh'],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'linear',
            }}
          >
            {Array.from({ length: 20 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
          </motion.div>
        ))}
      </div>

      {/* Threat Particles with Shield Defense */}
      {threats.map((threat) => (
        <motion.div
          key={threat.id}
          className="absolute"
          style={{
            left: `${threat.x}%`,
            top: `${threat.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 1, 0],
            opacity: [0, 1, 1, 0],
            x: [0, 50, 100],
          }}
          transition={{
            duration: 3,
            times: [0, 0.2, 0.8, 1],
          }}
        >
          {/* Threat particle */}
          <div className="relative">
            <div className="w-4 h-4 bg-red-500 rounded-full shadow-lg shadow-red-500/50" />
            
            {/* Shield appears to block it */}
            <motion.div
              initial={{ scale: 0, x: 30 }}
              animate={{ scale: [0, 1.5, 1], x: 30 }}
              transition={{ delay: 1.5, duration: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-y-1/2"
            >
              <Shield className="w-8 h-8 text-lime-400" />
              <motion.div
                className="absolute inset-0"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.8, 0, 0.8],
                }}
                transition={{
                  duration: 0.5,
                  repeat: 2,
                }}
              >
                <Shield className="w-8 h-8 text-lime-400" />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Encryption Chain Animation */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`chain-${i}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 1],
              scale: [0, 1, 1],
            }}
            transition={{
              delay: i * 0.2,
              duration: 0.5,
            }}
            className="relative"
          >
            {/* Chain link */}
            <div className="w-8 h-12 border-4 border-cyan-500 rounded-lg" />
            
            {/* Glow effect when connected */}
            <motion.div
              animate={{
                opacity: [0, 1, 0],
              }}
              transition={{
                delay: i * 0.2 + 0.5,
                duration: 0.5,
              }}
              className="absolute inset-0 bg-lime-400/30 rounded-lg blur-sm"
            />

            {/* Connection line to next link */}
            {i < 5 && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: i * 0.2 + 0.3,
                  duration: 0.3,
                }}
                className="absolute top-1/2 -right-2 w-2 h-1 bg-cyan-500 origin-left"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Status Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
      >
        <div className="text-lime-400 font-mono text-sm mb-1">
          🔒 ENCRYPTION ACTIVE
        </div>
        <div className="text-cyan-400 font-mono text-xs">
          Network Protected • Real-time Monitoring
        </div>
      </motion.div>
    </div>
  );
}
