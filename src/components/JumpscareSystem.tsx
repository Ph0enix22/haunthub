import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Skull, Ghost, Zap, AlertTriangle, Bug, Flame } from 'lucide-react';

interface JumpscareProps {
  trigger: boolean;
  type: 'breach' | 'malware' | 'ransomware' | 'phishing' | 'exploit' | 'critical';
  onComplete?: () => void;
}

export function Jumpscare({ trigger, type, onComplete }: JumpscareProps) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsActive(true);
      // Play sound effect (if you add audio)
      const timer = setTimeout(() => {
        setIsActive(false);
        onComplete?.();
      }, 2000);
      return () => clearTimeout(timer);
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
          shake: false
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
          shake: true
        };
    }
  };

  const content = getJumpscareContent();
  const Icon = content.icon;

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* Full screen flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0, 1, 0, 0.8, 0],
              backgroundColor: [content.color, '#000000', content.color, '#000000', content.color]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, times: [0, 0.1, 0.2, 0.3, 0.4, 0.6, 1] }}
            className="fixed inset-0 z-[9999] pointer-events-none"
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
