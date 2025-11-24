import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';
import { AlertTriangle, Camera, Lock, Shield, Terminal, Wifi, Server, Skull, Zap, Eye } from 'lucide-react';
import {
  BruteForceEntity,
  RansomwareDemon,
  PhishingHorror,
  DDoSFlood,
  ZeroDayExploit,
  BotnetZombies,
  SQLInjectionTentacles,
  CryptojackerGhost,
  PrivilegeEscalationNightmare
} from './CyberHorrorEntities';

// Anxiety metrics for optimal jumpscare timing (SCP/FNAF style)
interface AnxietyMetrics {
  timeSinceLastCheck: number;
  scanFrequency: number;
  resourceLevel: number;
  vulnerabilitiesFound: number;
  lastJumpscareTime: number;
}

// Jumpscare trigger types based on security mistakes
export type JumpscareTrigger = 
  | 'weak_password'
  | 'firewall_disabled'
  | 'unpatched_vulnerability'
  | 'suspicious_email'
  | 'unsecured_api'
  | 'exposed_wallet'
  | 'admin_privileges'
  | 'sql_injection'
  | 'xss_attack'
  | 'csrf_token_missing';

interface ProfessionalJumpscareProps {
  trigger: boolean;
  type: JumpscareTrigger;
  cveNumber?: string;
  attackVector?: string;
  mitigation?: string;
  onComplete?: () => void;
}

export function ProfessionalJumpscare({ 
  trigger, 
  type, 
  cveNumber, 
  attackVector, 
  mitigation,
  onComplete 
}: ProfessionalJumpscareProps) {
  const [isActive, setIsActive] = useState(false);
  const [staticIntensity, setStaticIntensity] = useState(0);
  const [showEducation, setShowEducation] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsActive(true);
      setShowEducation(false);
      
      // Simulate static/VHS effect
      const staticInterval = setInterval(() => {
        setStaticIntensity(Math.random());
      }, 50);
      
      // Play bone-chilling audio (implement with Web Audio API)
      playHorrorSound(type);
      
      // Show jumpscare for 2 seconds, then educational content
      const jumpscareTimer = setTimeout(() => {
        setShowEducation(true);
      }, 2000);
      
      // Complete after showing education - REDUCED TO 4 SECONDS TOTAL
      const completeTimer = setTimeout(() => {
        setIsActive(false);
        setShowEducation(false);
        clearInterval(staticInterval);
        onComplete?.();
      }, 4000);
      
      return () => {
        clearTimeout(jumpscareTimer);
        clearTimeout(completeTimer);
        clearInterval(staticInterval);
      };
    } else {
      // Ensure cleanup when trigger becomes false
      setIsActive(false);
      setShowEducation(false);
    }
  }, [trigger, type, onComplete]);

  const playHorrorSound = (_soundType: JumpscareTrigger) => {
    // Implement Web Audio API for horror sounds
    // Different sounds for different threat types
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Create distorted alarm sound
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 200;
    oscillator.type = 'sawtooth';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const getJumpscareContent = () => {
    switch (type) {
      case 'weak_password':
        return {
          entity: BruteForceEntity,
          icon: Lock,
          color: '#10b981',
          text: 'BRUTE FORCE ATTACK',
          subtext: 'PASSWORD CRACKED IN 0.3 SECONDS',
          cve: 'CWE-521',
          vector: 'Weak password susceptible to dictionary attack',
          fix: 'Use 16+ character passwords with mixed case, numbers, and symbols'
        };
      case 'firewall_disabled':
        return {
          entity: RansomwareDemon,
          icon: Shield,
          color: '#dc2626',
          text: 'RANSOMWARE BREACH',
          subtext: 'FILES ENCRYPTING - FIREWALL OFFLINE',
          cve: 'CVE-2024-RANSOMWARE',
          vector: 'Disabled firewall allowed direct network access',
          fix: 'Enable firewall with strict inbound/outbound rules'
        };
      case 'suspicious_email':
        return {
          entity: PhishingHorror,
          icon: Eye,
          color: '#3b82f6',
          text: 'PHISHING ATTACK',
          subtext: 'CREDENTIALS STOLEN - IDENTITY COMPROMISED',
          cve: 'CAPEC-98',
          vector: 'Clicked malicious link in spoofed email',
          fix: 'Verify sender, check URLs, enable 2FA'
        };
      case 'unpatched_vulnerability':
        return {
          entity: ZeroDayExploit,
          icon: Zap,
          color: '#eab308',
          text: 'ZERO-DAY EXPLOIT',
          subtext: 'UNPATCHED SYSTEM - REMOTE CODE EXECUTION',
          cve: cveNumber || 'CVE-2024-XXXXX',
          vector: attackVector || 'Unpatched software vulnerability exploited',
          fix: mitigation || 'Apply security patches immediately, enable auto-updates'
        };
      case 'unsecured_api':
        return {
          entity: SQLInjectionTentacles,
          icon: Terminal,
          color: '#10b981',
          text: 'SQL INJECTION',
          subtext: 'DATABASE COMPROMISED - EXTRACTING ALL RECORDS',
          cve: 'CWE-89',
          vector: 'Unsanitized input in API endpoint',
          fix: 'Use parameterized queries, input validation, ORM'
        };
      case 'exposed_wallet':
        return {
          entity: CryptojackerGhost,
          icon: Wifi,
          color: '#fbbf24',
          text: 'CRYPTOJACKER DETECTED',
          subtext: 'CPU HIJACKED - MINING FOR ATTACKER',
          cve: 'CAPEC-636',
          vector: 'Exposed cryptocurrency wallet credentials',
          fix: 'Use hardware wallets, never store keys in plaintext'
        };
      case 'admin_privileges':
        return {
          entity: PrivilegeEscalationNightmare,
          icon: Skull,
          color: '#dc2626',
          text: 'PRIVILEGE ESCALATION',
          subtext: 'ROOT ACCESS GRANTED - TOTAL SYSTEM CONTROL',
          cve: 'CWE-269',
          vector: 'Improper privilege management allowed escalation',
          fix: 'Principle of least privilege, regular access audits'
        };
      case 'firewall_disabled':
        return {
          entity: DDoSFlood,
          icon: Server,
          color: '#7c3aed',
          text: 'DDoS ATTACK',
          subtext: 'NETWORK FLOODED - 10,000+ REQUESTS/SEC',
          cve: 'CAPEC-469',
          vector: 'Unprotected endpoint overwhelmed with traffic',
          fix: 'Rate limiting, CDN protection, DDoS mitigation service'
        };
      case 'xss_attack':
        return {
          entity: BotnetZombies,
          icon: Camera,
          color: '#6b7280',
          text: 'XSS ATTACK',
          subtext: 'MALICIOUS SCRIPT INJECTED - SESSION HIJACKED',
          cve: 'CWE-79',
          vector: 'Unsanitized user input rendered in DOM',
          fix: 'Sanitize all inputs, use Content Security Policy'
        };
      default:
        return {
          entity: BruteForceEntity,
          icon: AlertTriangle,
          color: '#dc2626',
          text: 'SECURITY BREACH',
          subtext: 'SYSTEM COMPROMISED',
          cve: 'UNKNOWN',
          vector: 'Security vulnerability exploited',
          fix: 'Follow OWASP security best practices'
        };
    }
  };

  const content = getJumpscareContent();
  const Icon = content.icon;
  const EntityComponent = content.entity;

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* SCP-STYLE CONTAINMENT BREACH EFFECTS */}
          
          {/* Emergency red lighting */}
          <motion.div
            animate={{ 
              opacity: [0, 0.8, 0, 0.8, 0, 0.8],
              backgroundColor: ['#dc2626', '#7f1d1d', '#dc2626']
            }}
            transition={{ duration: 0.5, repeat: 3 }}
            className="fixed inset-0 z-[9995] pointer-events-none"
          />

          {/* Static/VHS Noise Overlay */}
          <motion.div
            animate={{ opacity: staticIntensity * 0.4 }}
            className="fixed inset-0 z-[9996] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
              backgroundSize: '200px 200px',
              mixBlendMode: 'overlay'
            }}
          />

          {/* VHS Scan Lines */}
          <div className="fixed inset-0 z-[9997] pointer-events-none">
            {[...Array(60)].map((_, i) => (
              <motion.div
                key={`scan-${i}`}
                animate={{ opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 0.1, repeat: Infinity, delay: i * 0.01 }}
                className="absolute w-full h-px bg-white"
                style={{ top: `${(i / 60) * 100}%` }}
              />
            ))}
          </div>

          {/* Chromatic Aberration Effect */}
          <motion.div
            animate={{
              x: [-5, 5, -3, 3, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 0.2, repeat: 8 }}
            className="fixed inset-0 z-[9998] pointer-events-none bg-red-500 mix-blend-screen"
            style={{ opacity: 0.1 }}
          />
          <motion.div
            animate={{
              x: [5, -5, 3, -3, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 0.2, repeat: 8 }}
            className="fixed inset-0 z-[9998] pointer-events-none bg-cyan-500 mix-blend-screen"
            style={{ opacity: 0.1 }}
          />

          {/* Camera Glitch/Shake Effect */}
          <motion.div
            animate={{
              x: [0, -15, 15, -10, 10, -5, 5, 0],
              y: [0, -10, 10, -8, 8, -5, 5, 0],
              rotate: [0, -2, 2, -1, 1, 0]
            }}
            transition={{ duration: 0.5, repeat: 3 }}
            className="fixed inset-0 z-[9999] pointer-events-none"
            style={{
              border: '6px solid rgba(220, 38, 38, 0.6)',
              boxShadow: 'inset 0 0 150px rgba(220, 38, 38, 0.4)'
            }}
          />

          {/* White Flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0, 1, 0],
              backgroundColor: ['#ffffff', '#000000', '#ffffff']
            }}
            transition={{ duration: 0.2, times: [0, 0.1, 0.3, 0.5, 1] }}
            className="fixed inset-0 z-[10000] pointer-events-none"
          />

          {/* FULL-SCREEN HORROR ENTITY - NO EMOJIS */}
          {!showEducation && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1.2, 1],
                opacity: [0, 1, 1]
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[10001] pointer-events-none"
            >
              <EntityComponent />
            </motion.div>
          )}

          {/* Alert Icon and Text Overlay */}
          {!showEducation && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: [0, 1.3, 1],
                rotate: [0, 10, -10, 5, -5, 0]
              }}
              transition={{ duration: 0.5 }}
              className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[10002] pointer-events-none"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 0.3, repeat: 5 }}
              >
                <Icon 
                  className="w-48 h-48 mx-auto mb-4" 
                  style={{ 
                    color: content.color,
                    filter: `drop-shadow(0 0 80px ${content.color}) drop-shadow(0 0 160px ${content.color})`
                  }}
                />
              </motion.div>
              
              <motion.div
                animate={{
                  x: [0, -8, 8, -5, 5, 0]
                }}
                transition={{ duration: 0.2, repeat: 8 }}
                className="text-center"
              >
                <h1 
                  className="text-8xl font-black mb-2"
                  style={{
                    color: content.color,
                    textShadow: `0 0 60px ${content.color}, 0 0 120px ${content.color}, 6px 6px 0 #000`,
                    WebkitTextStroke: '4px #000',
                    letterSpacing: '0.1em'
                  }}
                >
                  {content.text}
                </h1>
                <p 
                  className="text-4xl font-bold text-white"
                  style={{
                    textShadow: `0 0 30px ${content.color}, 4px 4px 0 #000`
                  }}
                >
                  {content.subtext}
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* Educational Content (Post-Jumpscare) */}
          {showEducation && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed inset-0 z-[10003] flex items-center justify-center bg-black/95 p-8"
            >
              <div className="max-w-4xl bg-gray-900 border-4 border-red-500 rounded-lg p-12 shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <AlertTriangle className="w-16 h-16 text-red-500" />
                  <h2 className="text-5xl font-black text-red-500">SECURITY LESSON</h2>
                </div>
                
                <div className="space-y-6 text-white">
                  <div>
                    <h3 className="text-2xl font-bold text-yellow-500 mb-2">Vulnerability ID:</h3>
                    <p className="text-xl font-mono bg-black/50 p-3 rounded border border-yellow-500">
                      {content.cve}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-orange-500 mb-2">Attack Vector:</h3>
                    <p className="text-xl bg-black/50 p-3 rounded border border-orange-500">
                      {content.vector}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-green-500 mb-2">Mitigation Strategy:</h3>
                    <p className="text-xl bg-black/50 p-3 rounded border border-green-500">
                      {content.fix}
                    </p>
                  </div>
                </div>
                
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="mt-8 text-center text-gray-400 text-lg"
                >
                  This jumpscare will help you remember this security lesson...
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Glitch Lines */}
          <motion.div
            animate={{
              opacity: [0, 1, 0, 1, 0],
              scaleX: [0, 1, 0.5, 1, 0]
            }}
            transition={{ duration: 0.4, repeat: 4 }}
            className="fixed inset-0 z-[10000] flex flex-col justify-around pointer-events-none"
          >
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="h-px"
                style={{
                  backgroundColor: content.color,
                  opacity: Math.random() * 0.7,
                  transform: `translateX(${Math.random() * 100 - 50}px)`
                }}
              />
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// FNAF-Style Multi-Camera Surveillance System
interface Camera {
  id: number;
  zone: string;
  threat: string | null;
  active: boolean;
}

export function SecurityCameraSystem({ onThreatDetected }: { onThreatDetected: (type: JumpscareTrigger) => void }) {
  const [cameras, setCameras] = useState<Camera[]>([
    { id: 1, zone: 'DMZ', threat: null, active: true },
    { id: 2, zone: 'Database', threat: null, active: true },
    { id: 3, zone: 'API Gateway', threat: null, active: true },
    { id: 4, zone: 'User Auth', threat: null, active: true }
  ]);
  const [systemPower, setSystemPower] = useState(100);
  const [selectedCamera, setSelectedCamera] = useState(1);

  useEffect(() => {
    // Drain power over time (FNAF mechanic)
    const powerDrain = setInterval(() => {
      setSystemPower(prev => Math.max(0, prev - 1));
    }, 2000);

    // Threats move when not being watched
    const threatMovement = setInterval(() => {
      setCameras(prev => prev.map(cam => {
        if (cam.id !== selectedCamera && Math.random() > 0.7) {
          // Threat moves closer
          return { ...cam, threat: Math.random() > 0.5 ? 'approaching' : null };
        }
        return cam;
      }));
    }, 3000);

    return () => {
      clearInterval(powerDrain);
      clearInterval(threatMovement);
    };
  }, [selectedCamera]);

  useEffect(() => {
    // Trigger jumpscare when power runs out or threat breaches
    if (systemPower === 0) {
      onThreatDetected('firewall_disabled');
    }
    
    const breachedCamera = cameras.find(cam => cam.threat === 'approaching' && cam.id === selectedCamera);
    if (breachedCamera && Math.random() > 0.8) {
      onThreatDetected('unpatched_vulnerability');
    }
  }, [systemPower, cameras, selectedCamera, onThreatDetected]);

  return (
    <div className="fixed bottom-4 right-4 bg-gray-900 border-2 border-green-500 rounded-lg p-4 w-96 z-50">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Camera className="w-6 h-6 text-green-500" />
          <span className="text-green-500 font-mono font-bold">SECURITY CAMS</span>
        </div>
        <div className="text-yellow-500 font-mono">
          POWER: {systemPower}%
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-2 mb-4">
        {cameras.map(cam => (
          <motion.button
            key={cam.id}
            onClick={() => setSelectedCamera(cam.id)}
            className={`p-3 rounded border-2 ${
              selectedCamera === cam.id 
                ? 'border-green-500 bg-green-900/30' 
                : 'border-gray-600 bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-white font-mono text-sm mb-1">CAM {cam.id}</div>
            <div className="text-gray-400 text-xs mb-2">{cam.zone}</div>
            {cam.threat && (
              <motion.div
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-red-500 text-xs font-bold"
              >
                THREAT DETECTED
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
      
      {systemPower < 20 && (
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-red-500 font-mono text-sm text-center"
        >
          WARNING: LOW POWER - SYSTEMS FAILING
        </motion.div>
      )}
    </div>
  );
}

// Hook for managing jumpscare state with anxiety metrics
export function useProfessionalJumpscare() {
  const [jumpscareState, setJumpscareState] = useState({
    trigger: false,
    type: 'weak_password' as JumpscareTrigger,
    cveNumber: undefined as string | undefined,
    attackVector: undefined as string | undefined,
    mitigation: undefined as string | undefined
  });
  
  const [anxietyMetrics, setAnxietyMetrics] = useState<AnxietyMetrics>({
    timeSinceLastCheck: 0,
    scanFrequency: 0,
    resourceLevel: 100,
    vulnerabilitiesFound: 0,
    lastJumpscareTime: 0
  });

  const triggerJumpscare = useCallback((
    type: JumpscareTrigger,
    options?: {
      cveNumber?: string;
      attackVector?: string;
      mitigation?: string;
    }
  ) => {
    const now = Date.now();
    const timeSinceLastJumpscare = now - anxietyMetrics.lastJumpscareTime;
    
    // Cooldown to prevent jumpscare spam (minimum 10 seconds)
    if (timeSinceLastJumpscare < 10000) {
      return;
    }
    
    setJumpscareState({ 
      trigger: true, 
      type,
      cveNumber: options?.cveNumber,
      attackVector: options?.attackVector,
      mitigation: options?.mitigation
    });
    
    setAnxietyMetrics(prev => ({
      ...prev,
      lastJumpscareTime: now
    }));
    
    // Reset trigger after jumpscare completes (4 seconds)
    setTimeout(() => {
      setJumpscareState({ 
        trigger: false, 
        type: 'weak_password',
        cveNumber: undefined,
        attackVector: undefined,
        mitigation: undefined
      });
    }, 4500);
  }, [anxietyMetrics.lastJumpscareTime]);

  const updateAnxietyMetrics = useCallback((updates: Partial<AnxietyMetrics>) => {
    setAnxietyMetrics(prev => ({ ...prev, ...updates }));
  }, []);

  return { jumpscareState, triggerJumpscare, anxietyMetrics, updateAnxietyMetrics };
}

// Phasmophobia-style evidence gathering with lurking threats
export function ThreatHuntingMode({ onEvidenceFound }: { onEvidenceFound: (evidence: string) => void }) {
  const [evidenceCollected, setEvidenceCollected] = useState<string[]>([]);
  const [threatProximity, setThreatProximity] = useState(100);

  useEffect(() => {
    // Threat gets closer over time
    const proximityTimer = setInterval(() => {
      setThreatProximity(prev => Math.max(0, prev - Math.random() * 10));
    }, 2000);

    return () => clearInterval(proximityTimer);
  }, []);

  // Evidence collection handler (called from parent component)
  useEffect(() => {
    // Example: Auto-collect evidence for demo purposes
    const evidenceTimer = setInterval(() => {
      if (Math.random() > 0.8 && evidenceCollected.length < 5) {
        const newEvidence = `Anomaly detected at ${new Date().toLocaleTimeString()}`;
        setEvidenceCollected(prev => [...prev, newEvidence]);
        onEvidenceFound(newEvidence);
        setThreatProximity(prev => Math.max(0, prev - 20));
      }
    }, 5000);

    return () => clearInterval(evidenceTimer);
  }, [evidenceCollected.length, onEvidenceFound]);

  return (
    <div className="fixed top-4 left-4 bg-gray-900 border-2 border-purple-500 rounded-lg p-4 w-80 z-50">
      <div className="flex items-center gap-2 mb-4">
        <Terminal className="w-6 h-6 text-purple-500" />
        <span className="text-purple-500 font-mono font-bold">THREAT HUNTING</span>
      </div>
      
      <div className="mb-4">
        <div className="text-white font-mono text-sm mb-2">Threat Proximity:</div>
        <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
          <motion.div
            className={`h-full ${
              threatProximity > 50 ? 'bg-green-500' : 
              threatProximity > 20 ? 'bg-yellow-500' : 
              'bg-red-500'
            }`}
            style={{ width: `${threatProximity}%` }}
            animate={{ opacity: threatProximity < 20 ? [0.5, 1, 0.5] : 1 }}
            transition={{ duration: 0.5, repeat: threatProximity < 20 ? Infinity : 0 }}
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="text-white font-mono text-sm mb-2">Evidence Collected:</div>
        {evidenceCollected.map((evidence, i) => (
          <div key={i} className="text-green-500 font-mono text-xs bg-black/50 p-2 rounded">
            {evidence}
          </div>
        ))}
      </div>
      
      {threatProximity < 20 && (
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.3, repeat: Infinity }}
          className="mt-4 text-red-500 font-mono text-sm text-center font-bold"
        >
          THREAT NEARBY - HIDE!
        </motion.div>
      )}
    </div>
  );
}
