import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Skull, Ghost, Zap, AlertTriangle, Bug, Flame } from 'lucide-react';
import { 
  RingGirl, 
  GrudgeGhost, 
  Pennywise, 
  ExorcistFace, 
  RedDemon, 
  BughuulFace, 
  ValakNun 
} from './HorrorImages';

interface JumpscareProps {
  trigger: boolean;
  type: 'breach' | 'malware' | 'ransomware' | 'phishing' | 'exploit' | 'critical';
  onComplete?: () => void;
}

export function Jumpscare({ trigger, type, onComplete }: JumpscareProps) {
  const [isActive, setIsActive] = useState(false);
  const [horrorEntity, setHorrorEntity] = useState<number>(0);
  const [staticIntensity, setStaticIntensity] = useState(0);

  useEffect(() => {
    if (trigger) {
      setIsActive(true);
      // Randomly select a horror entity (0-9 for variety)
      setHorrorEntity(Math.floor(Math.random() * 10));
      
      // Simulate static/VHS effect
      const staticInterval = setInterval(() => {
        setStaticIntensity(Math.random());
      }, 50);
      
      // Play sound effect (if you add audio)
      const timer = setTimeout(() => {
        setIsActive(false);
        clearInterval(staticInterval);
        onComplete?.();
      }, 2000); // Reduced to 2s for more impact
      
      return () => {
        clearTimeout(timer);
        clearInterval(staticInterval);
      };
    }
  }, [trigger, onComplete]);

  const getJumpscareContent = () => {
    switch (type) {
      case 'breach':
        return {
          icon: Skull,
          color: '#dc2626',
          text: 'SECURITY BREACH!',
          subtext: 'SYSTEM COMPROMISED',
          emoji: '💀',
          shake: true
        };
      case 'malware':
        return {
          icon: Bug,
          color: '#7c3aed',
          text: 'MALWARE DETECTED!',
          subtext: 'INFECTION SPREADING',
          emoji: '🦠',
          shake: true
        };
      case 'ransomware':
        return {
          icon: Flame,
          color: '#dc2626',
          text: 'RANSOMWARE ATTACK!',
          subtext: 'FILES ENCRYPTING',
          emoji: '🔥',
          shake: true
        };
      case 'phishing':
        return {
          icon: Ghost,
          color: '#f97316',
          text: 'PHISHING TRAP!',
          subtext: 'CREDENTIALS STOLEN',
          emoji: '👻',
          shake: true
        };
      case 'exploit':
        return {
          icon: Zap,
          color: '#eab308',
          text: 'EXPLOIT TRIGGERED!',
          subtext: 'ZERO-DAY ACTIVATED',
          emoji: '⚡',
          shake: true
        };
      case 'critical':
        return {
          icon: AlertTriangle,
          color: '#dc2626',
          text: 'CRITICAL FAILURE!',
          subtext: 'TOTAL SYSTEM COLLAPSE',
          emoji: '☠️',
          shake: true
        };
      default:
        return {
          icon: Skull,
          color: '#dc2626',
          text: 'ATTACK!',
          subtext: 'DANGER',
          emoji: '💀',
          shake: true,
          ghost: true
        };
    }
  };

  const content = getJumpscareContent();
  const Icon = content.icon;

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* GAME-QUALITY EFFECTS - SCP/FNAF Style */}
          
          {/* Static/VHS Noise Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: staticIntensity * 0.3 }}
            className="fixed inset-0 z-[9996] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              backgroundSize: '200px 200px',
              mixBlendMode: 'overlay'
            }}
          />

          {/* VHS Scan Lines */}
          <div className="fixed inset-0 z-[9997] pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={`scan-${i}`}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 0.1, repeat: Infinity, delay: i * 0.02 }}
                className="absolute w-full h-1 bg-white"
                style={{
                  top: `${i * 2}%`,
                  mixBlendMode: 'overlay'
                }}
              />
            ))}
          </div>

          {/* Red Vignette (Blood Effect) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0.6] }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, transparent 0%, rgba(139, 0, 0, 0.9) 100%)',
              boxShadow: 'inset 0 0 200px rgba(139, 0, 0, 0.8)'
            }}
          />

          {/* Camera Glitch Effect */}
          <motion.div
            animate={{
              x: [0, -10, 10, -5, 5, 0],
              scaleX: [1, 0.98, 1.02, 1],
              scaleY: [1, 1.02, 0.98, 1]
            }}
            transition={{ duration: 0.2, repeat: 8 }}
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{
              border: '4px solid rgba(255, 0, 0, 0.5)',
              boxShadow: 'inset 0 0 100px rgba(255, 0, 0, 0.3)'
            }}
          />

          {/* Full screen flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0, 1, 0, 1, 0],
              backgroundColor: ['#ffffff', '#000000', '#ffffff', '#000000', '#ffffff']
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, times: [0, 0.1, 0.2, 0.3, 0.4, 0.6, 1] }}
            className="fixed inset-0 z-[10000] pointer-events-none"
          />

          {/* Gore/Blood splatter effect */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: [0, 1.5, 1],
              opacity: [0, 1, 0.8, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[9998] pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${content.color}88 0%, transparent 60%)`,
              mixBlendMode: 'multiply'
            }}
          />

          {/* Main jumpscare content */}
          <motion.div
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ 
              scale: content.shake ? [0, 1.2, 0.9, 1.1, 1] : [0, 1],
              rotate: content.shake ? [0, 5, -5, 3, -3, 0] : 0,
              opacity: [0, 1, 1, 1, 0]
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              {/* Giant icon */}
              <motion.div
                animate={content.shake ? {
                  x: [0, -20, 20, -15, 15, -10, 10, 0],
                  y: [0, -10, 10, -8, 8, -5, 5, 0],
                  rotate: [0, -10, 10, -8, 8, -5, 5, 0]
                } : {}}
                transition={{ duration: 0.5, repeat: 2 }}
              >
                <Icon 
                  className="w-64 h-64 mx-auto mb-8" 
                  style={{ 
                    color: content.color,
                    filter: `drop-shadow(0 0 60px ${content.color}) drop-shadow(0 0 120px ${content.color})`
                  }}
                />
              </motion.div>

              {/* Text */}
              <motion.div
                animate={content.shake ? {
                  x: [0, -10, 10, -8, 8, -5, 5, 0]
                } : {}}
                transition={{ duration: 0.3, repeat: 3 }}
              >
                <h1 
                  className="text-9xl font-black mb-4"
                  style={{
                    color: content.color,
                    textShadow: `0 0 40px ${content.color}, 0 0 80px ${content.color}, 5px 5px 0 #000`,
                    WebkitTextStroke: '3px #000'
                  }}
                >
                  {content.emoji} {content.text} {content.emoji}
                </h1>
                <p 
                  className="text-5xl font-bold"
                  style={{
                    color: '#ffffff',
                    textShadow: `0 0 20px ${content.color}, 3px 3px 0 #000`
                  }}
                >
                  {content.subtext}
                </p>
              </motion.div>

              {/* Glitch lines */}
              <motion.div
                animate={{
                  opacity: [0, 1, 0, 1, 0],
                  scaleX: [0, 1, 0.5, 1, 0]
                }}
                transition={{ duration: 0.5, repeat: 2 }}
                className="absolute inset-0 flex flex-col justify-around"
              >
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="h-1"
                    style={{
                      backgroundColor: content.color,
                      opacity: Math.random() * 0.5
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* REALISTIC HORROR ENTITIES - Movie-inspired CSS art (NO EMOJIS!) */}
          {horrorEntity === 0 && ( // THE RING - Crawling girl (FULL SCREEN)
            <motion.div
              initial={{ y: 1000, opacity: 0, scale: 0 }}
              animate={{ 
                y: [1000, 0],
                opacity: [0, 1, 1, 0],
                scale: [0, 3, 3, 0]
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="fixed inset-0 flex items-center justify-center z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 100px #000000) contrast(200%) brightness(60%)',
                background: 'radial-gradient(circle, transparent 0%, #000000 100%)'
              }}
            >
              <motion.div
                animate={{
                  x: [0, -20, 20, -10, 10, 0],
                  y: [0, -10, 10, -5, 5, 0]
                }}
                transition={{ duration: 0.1, repeat: 15 }}
              >
                <RingGirl />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 1 && ( // THE GRUDGE - Twitching ghost (FULL SCREEN)
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0, 1, 0, 1, 0, 1, 1, 0],
                scale: [0, 2.5, 2.5, 0]
              }}
              transition={{ duration: 1, times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.9, 1] }}
              className="fixed inset-0 flex items-center justify-center z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 80px #000000) grayscale(100%) contrast(300%)',
                background: '#000000'
              }}
            >
              <motion.div
                animate={{ 
                  x: [0, -30, 30, -20, 20, -10, 10, 0],
                  y: [0, -20, 20, -15, 15, -10, 10, 0],
                  rotate: [0, -10, 10, -5, 5, 0]
                }}
                transition={{ duration: 0.05, repeat: 30 }}
              >
                <GrudgeGhost />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 2 && ( // IT - Pennywise clown
            <motion.div
              initial={{ scale: 0, opacity: 0, y: -500 }}
              animate={{ 
                scale: [0, 2, 1.8],
                opacity: [0, 1, 1, 0],
                y: [-500, 100, 100, -500],
                rotate: [0, 10, -10, 10, -10, 0]
              }}
              transition={{ duration: 2.2 }}
              className="fixed top-1/4 left-1/2 transform -translate-x-1/2 z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 100px #dc2626) saturate(150%)'
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.3, repeat: 6 }}
              >
                <Pennywise />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 3 && ( // THE EXORCIST - Possessed face
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 2, 1.8],
                opacity: [0, 1, 1, 0],
                rotate: [0, 180, 360, 540]
              }}
              transition={{ duration: 2 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 120px #10B981) contrast(200%)'
              }}
            >
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.2, repeat: 10 }}
              >
                <ExorcistFace />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 4 && ( // INSIDIOUS - Red demon
            <motion.div
              initial={{ x: 2000, opacity: 0, scale: 0 }}
              animate={{ 
                x: [2000, 0, 0, -2000],
                opacity: [0, 1, 1, 0],
                scale: [0, 1.8, 1.8, 0]
              }}
              transition={{ duration: 2.3 }}
              className="fixed top-1/2 transform -translate-y-1/2 z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 120px #dc2626) drop-shadow(0 0 240px #dc2626)'
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.2, repeat: 10 }}
              >
                <RedDemon />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 5 && ( // SINISTER - Bughuul face
            <motion.div
              initial={{ opacity: 0, scale: 5 }}
              animate={{ 
                opacity: [0, 1, 1, 1, 0],
                scale: [5, 1.5, 1.7, 1.5, 0.5]
              }}
              transition={{ duration: 2 }}
              className="fixed inset-0 flex items-center justify-center z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 140px #000000) grayscale(100%) contrast(300%)'
              }}
            >
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.15, repeat: 13 }}
              >
                <BughuulFace />
              </motion.div>
            </motion.div>
          )}

          {horrorEntity === 6 && ( // THE CONJURING - Nun
            <motion.div
              initial={{ y: -1000, opacity: 0 }}
              animate={{ 
                y: [-1000, 0, 0, 0],
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1.8, 1.8, 0]
              }}
              transition={{ duration: 2.1 }}
              className="fixed top-0 left-1/2 transform -translate-x-1/2 z-[10003] pointer-events-none"
              style={{
                filter: 'drop-shadow(0 0 100px #000000) contrast(180%)'
              }}
            >
              <ValakNun />
            </motion.div>
          )}

          {horrorEntity === 7 && ( // HEREDITARY - Clicking tongue
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1, 1.5, 1, 1.5, 1, 0],
                opacity: [0, 1, 1, 1, 1, 1, 0],
                rotate: [0, 0, 0, 180, 180, 360, 360]
              }}
              transition={{ duration: 2.4 }}
              className="fixed top-1/3 right-10 z-[10003] pointer-events-none"
            >
              <div className="text-[18rem]" style={{
                filter: 'drop-shadow(0 0 60px #F97316) contrast(300%)',
              }}>
                😶
                <motion.div
                  animate={{ 
                    y: [0, -20, 0, -20, 0],
                    scaleY: [1, 1.3, 1, 1.3, 1]
                  }}
                  transition={{ duration: 0.3, repeat: 7 }}
                  className="absolute inset-0 text-[18rem]"
                >
                  👄
                </motion.div>
              </div>
            </motion.div>
          )}

          {horrorEntity === 8 && ( // LIGHTS OUT - Shadow figure
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 1, 0, 1, 0, 1, 0]
              }}
              transition={{ duration: 2, times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 1] }}
              className="fixed inset-0 z-[10003] pointer-events-none"
            >
              <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2 text-[20rem]" style={{
                filter: 'drop-shadow(0 0 40px #000000) brightness(0%)',
              }}>
                🧍
              </div>
              <div className="absolute top-1/3 right-1/4 text-[15rem]" style={{
                filter: 'drop-shadow(0 0 40px #000000) brightness(0%)',
              }}>
                🧍‍♀️
              </div>
            </motion.div>
          )}

          {horrorEntity === 9 && ( // MAMA - Twisted creature
            <motion.div
              initial={{ x: -1000, y: 500, opacity: 0, rotate: 0 }}
              animate={{ 
                x: [-1000, 300, 300, 1000],
                y: [500, 100, 100, -500],
                opacity: [0, 1, 1, 0],
                rotate: [0, -45, -45, -90],
                scale: [0.5, 2, 2, 0.5]
              }}
              transition={{ duration: 2.2 }}
              className="fixed z-[10003] pointer-events-none"
            >
              <div className="text-[23rem] relative" style={{
                filter: 'drop-shadow(0 0 80px #7c3aed) contrast(200%)',
                transform: 'scaleY(1.5)'
              }}>
                👹
                <motion.div
                  animate={{ 
                    scaleX: [1, 1.5, 1],
                    scaleY: [1, 0.5, 1]
                  }}
                  transition={{ duration: 0.2, repeat: 10 }}
                  className="absolute inset-0 text-[23rem]"
                  style={{ filter: 'blur(5px)', opacity: 0.7 }}
                >
                  🦴
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Screen shake effect */}
          {content.shake && (
            <motion.div
              animate={{
                x: [0, -10, 10, -8, 8, -5, 5, -3, 3, 0],
                y: [0, -8, 8, -6, 6, -4, 4, -2, 2, 0]
              }}
              transition={{ duration: 0.5, repeat: 2 }}
              className="fixed inset-0 z-[9997] pointer-events-none"
              style={{
                border: `5px solid ${content.color}`,
                boxShadow: `inset 0 0 100px ${content.color}`
              }}
            />
          )}
        </>
      )}
    </AnimatePresence>
  );
}

// Hook for easy jumpscare triggering
export function useJumpscare() {
  const [jumpscareState, setJumpscareState] = useState({
    trigger: false,
    type: 'breach' as JumpscareProps['type']
  });

  const triggerJumpscare = (type: JumpscareProps['type']) => {
    setJumpscareState({ trigger: true, type });
    setTimeout(() => {
      setJumpscareState({ trigger: false, type });
    }, 100);
  };

  return { jumpscareState, triggerJumpscare };
}

// Random ambient jumpscares
export function AmbientJumpscares() {
  const { jumpscareState, triggerJumpscare } = useJumpscare();
  const [lastTrigger, setLastTrigger] = useState(Date.now());

  useEffect(() => {
    const checkForJumpscare = () => {
      const now = Date.now();
      const timeSinceLastTrigger = now - lastTrigger;
      
      // Random chance every 30-60 seconds
      if (timeSinceLastTrigger > 30000 && Math.random() > 0.95) {
        const types: JumpscareProps['type'][] = ['breach', 'malware', 'exploit'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        triggerJumpscare(randomType);
        setLastTrigger(now);
      }
    };

    const interval = setInterval(checkForJumpscare, 5000);
    return () => clearInterval(interval);
  }, [lastTrigger, triggerJumpscare]);

  return <Jumpscare {...jumpscareState} />;
}

// Mini jumpscare for wrong answers
export function MiniJumpscare({ trigger, message }: { trigger: boolean; message?: string }) {
  return (
    <AnimatePresence>
      {trigger && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [0, 1.2, 1],
            opacity: [0, 1, 0]
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[9999]"
        >
          <div className="bg-red-900/95 border-4 border-red-500 rounded-lg p-8 text-center">
            <Skull className="w-24 h-24 text-red-500 mx-auto mb-4" />
            <p className="text-3xl font-black text-white">
              {message || 'WRONG!'}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
