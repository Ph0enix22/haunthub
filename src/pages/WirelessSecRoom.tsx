import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, WifiOff, Shield, AlertTriangle, Radio, Unlock, Zap, Ghost, Activity, Users, Clock, Target } from 'lucide-react';
import { ProfessionalJumpscare, useProfessionalJumpscare } from '../components/ProfessionalJumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface AccessPoint {
  id: number;
  ssid: string;
  signal: number;
  encryption: 'WEP' | 'WPA' | 'WPA2' | 'WPA3' | 'Open';
  isRogue: boolean;
  isMalicious: boolean;
  channel: number;
  mac: string;
  vendor: string;
  threat: string;
  x: number;
  y: number;
  discovered: boolean;
  connectedDevices: number;
  uptime: string;
  beaconInterval: number;
  hiddenSSID: boolean;
  signalHistory: number[];
}

type GameMode = 'rogue_hunt' | 'packet_capture' | 'deauth_defense' | 'wps_crack';

interface PacketCapture {
  id: number;
  apId: number;
  type: 'handshake' | 'beacon' | 'data' | 'deauth';
  encrypted: boolean;
  suspicious: boolean;
}

export default function WirelessSecRoom() {
  const { jumpscareState, triggerJumpscare } = useProfessionalJumpscare();
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [scanning, setScanning] = useState(false);
  const [accessPoints, setAccessPoints] = useState<AccessPoint[]>([]);
  const [selectedAP, setSelectedAP] = useState<AccessPoint | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameMode, setGameMode] = useState<GameMode>('rogue_hunt');
  const [level, setLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(60);
  const [roguesFound, setRoguesFound] = useState(0);
  const [totalRogues, setTotalRogues] = useState(0);
  const [scanCount, setScanCount] = useState(3);
  const [analysisMode, setAnalysisMode] = useState<'basic' | 'advanced'>('basic');
  
  // Packet Capture Mode
  const [packets, setPackets] = useState<PacketCapture[]>([]);
  const [capturedHandshakes, setCapturedHandshakes] = useState(0);
  const [targetHandshakes, setTargetHandshakes] = useState(5);
  
  // Deauth Defense Mode
  const [blockedAttacks, setBlockedAttacks] = useState(0);
  const [activeAttack, setActiveAttack] = useState<number | null>(null);
  
  // WPS Crack Mode
  const [currentPin, setCurrentPin] = useState('');
  const [crackedAPs, setCrackedAPs] = useState(0);
  
  // Enhanced Gameplay Features
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [powerUps, setPowerUps] = useState<{
    extraScan: number;
    slowTime: number;
    revealRogue: number;
    shield: number;
  }>({ extraScan: 0, slowTime: 0, revealRogue: 0, shield: 0 });
  const [achievements, setAchievements] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [showComboPopup, setShowComboPopup] = useState(false);
  const [lastAction, setLastAction] = useState<'correct' | 'wrong' | null>(null);

  // Generate access points - SOPHISTICATED ROGUES that are HARD to detect
  const generateAccessPoints = (levelNum: number) => {
    const aps: AccessPoint[] = [];
    const numAPs = 12 + levelNum * 2;
    const numRogues = 3 + Math.floor(levelNum * 0.8); // Fewer rogues, harder to find

    const legitimateSSIDs = [
      'CorporateWiFi', 'Office_Network', 'CompanyGuest', 'SecureOffice',
      'Enterprise_5G', 'BusinessNet', 'StaffOnly', 'Conference_Room'
    ];

    const vendors = ['Cisco', 'Ubiquiti', 'TP-Link', 'Netgear', 'Linksys', 'Aruba', 'Ruckus', 'Meraki'];

    // Generate legitimate APs
    for (let i = 0; i < numAPs - numRogues; i++) {
      const baseSignal = Math.floor(Math.random() * 30) + 60;
      aps.push({
        id: i,
        ssid: legitimateSSIDs[Math.floor(Math.random() * legitimateSSIDs.length)],
        signal: baseSignal,
        encryption: ['WPA2', 'WPA3'][Math.floor(Math.random() * 2)] as any,
        isRogue: false,
        isMalicious: false,
        channel: [1, 6, 11][Math.floor(Math.random() * 3)],
        mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
        vendor: vendors[Math.floor(Math.random() * vendors.length)],
        threat: '',
        x: Math.random() * 80 + 10,
        y: Math.random() * 70 + 10,
        discovered: false,
        connectedDevices: Math.floor(Math.random() * 20) + 5,
        uptime: `${Math.floor(Math.random() * 30) + 1}d ${Math.floor(Math.random() * 24)}h`,
        beaconInterval: 100,
        hiddenSSID: false,
        signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 6) - 3)
      });
    }

    // Generate SOPHISTICATED rogue APs that LOOK legitimate
    for (let i = 0; i < numRogues; i++) {
      const rogueType = Math.floor(Math.random() * 5);
      const baseSignal = Math.floor(Math.random() * 30) + 60;
      
      let rogueAP: AccessPoint;
      
      switch (rogueType) {
        case 0: // PERFECT Evil Twin - looks 100% legitimate except ONE subtle clue
          const legitimateAP = aps[Math.floor(Math.random() * Math.min(aps.length, 3))];
          const subtleClue = Math.floor(Math.random() * 3);
          rogueAP = {
            id: numAPs - numRogues + i,
            ssid: legitimateAP ? legitimateAP.ssid : legitimateSSIDs[0], // EXACT same SSID
            signal: baseSignal + 5, // Slightly stronger
            encryption: 'WPA2', // LOOKS secure!
            isRogue: true,
            isMalicious: true,
            channel: subtleClue === 0 ? 4 : (legitimateAP?.channel || 6), // Clue 1: Wrong channel
            mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
            vendor: subtleClue === 1 ? 'TP-Link' : (legitimateAP?.vendor || 'Cisco'), // Clue 2: Different vendor
            threat: 'Evil Twin - Credential Theft',
            x: Math.random() * 80 + 10,
            y: Math.random() * 70 + 10,
            discovered: false,
            connectedDevices: Math.floor(Math.random() * 8) + 2,
            uptime: subtleClue === 2 ? `${Math.floor(Math.random() * 4)}h ${Math.floor(Math.random() * 60)}m` : `${Math.floor(Math.random() * 10) + 5}d ${Math.floor(Math.random() * 24)}h`, // Clue 3: Short uptime
            beaconInterval: 100,
            hiddenSSID: false,
            signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 12) - 6) // Slightly more erratic
          };
          break;
          
        case 1: // Sophisticated WPA2 Rogue - everything looks perfect except signal pattern
          rogueAP = {
            id: numAPs - numRogues + i,
            ssid: legitimateSSIDs[Math.floor(Math.random() * legitimateSSIDs.length)],
            signal: baseSignal,
            encryption: 'WPA2', // Secure encryption!
            isRogue: true,
            isMalicious: true,
            channel: [1, 6, 11][Math.floor(Math.random() * 3)], // Standard channel
            mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
            vendor: vendors[Math.floor(Math.random() * vendors.length)], // Legitimate vendor
            threat: 'MITM with SSL Stripping',
            x: Math.random() * 80 + 10,
            y: Math.random() * 70 + 10,
            discovered: false,
            connectedDevices: Math.floor(Math.random() * 12) + 3,
            uptime: `${Math.floor(Math.random() * 3) + 1}d ${Math.floor(Math.random() * 24)}h`,
            beaconInterval: 95, // Slightly aggressive
            hiddenSSID: false,
            signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 18) - 9) // ONLY clue: erratic signal
          };
          break;
          
        case 2: // Rogue with legitimate appearance but suspicious uptime
          rogueAP = {
            id: numAPs - numRogues + i,
            ssid: legitimateSSIDs[Math.floor(Math.random() * legitimateSSIDs.length)],
            signal: baseSignal,
            encryption: Math.random() > 0.3 ? 'WPA2' : 'WPA3', // Modern encryption
            isRogue: true,
            isMalicious: true,
            channel: [1, 6, 11][Math.floor(Math.random() * 3)],
            mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
            vendor: vendors[Math.floor(Math.random() * vendors.length)],
            threat: 'DNS Spoofing Attack',
            x: Math.random() * 80 + 10,
            y: Math.random() * 70 + 10,
            discovered: false,
            connectedDevices: Math.floor(Math.random() * 6) + 1, // Fewer devices
            uptime: `${Math.floor(Math.random() * 6)}h ${Math.floor(Math.random() * 60)}m`, // SHORT uptime is the clue
            beaconInterval: 100,
            hiddenSSID: false,
            signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 8) - 4)
          };
          break;
          
        case 3: // Rogue with everything perfect except beacon interval
          rogueAP = {
            id: numAPs - numRogues + i,
            ssid: legitimateSSIDs[Math.floor(Math.random() * legitimateSSIDs.length)],
            signal: baseSignal,
            encryption: 'WPA2',
            isRogue: true,
            isMalicious: true,
            channel: [1, 6, 11][Math.floor(Math.random() * 3)],
            mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
            vendor: vendors[Math.floor(Math.random() * vendors.length)],
            threat: 'Karma Attack',
            x: Math.random() * 80 + 10,
            y: Math.random() * 70 + 10,
            discovered: false,
            connectedDevices: Math.floor(Math.random() * 15) + 5,
            uptime: `${Math.floor(Math.random() * 20) + 5}d ${Math.floor(Math.random() * 24)}h`,
            beaconInterval: 60, // AGGRESSIVE beaconing is the ONLY clue
            hiddenSSID: false,
            signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 6) - 3)
          };
          break;
          
        default: // Nearly perfect rogue - only vendor mismatch with duplicate SSID
          const targetAP = aps[Math.floor(Math.random() * Math.min(aps.length, 4))];
          rogueAP = {
            id: numAPs - numRogues + i,
            ssid: targetAP ? targetAP.ssid : legitimateSSIDs[0],
            signal: baseSignal,
            encryption: 'WPA2',
            isRogue: true,
            isMalicious: true,
            channel: targetAP?.channel || 6,
            mac: Array(6).fill(0).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(':'),
            vendor: targetAP && targetAP.vendor !== 'Cisco' ? 'Cisco' : 'Ubiquiti', // Different vendor for same SSID
            threat: 'Rogue AP - Data Interception',
            x: Math.random() * 80 + 10,
            y: Math.random() * 70 + 10,
            discovered: false,
            connectedDevices: Math.floor(Math.random() * 10) + 3,
            uptime: `${Math.floor(Math.random() * 15) + 3}d ${Math.floor(Math.random() * 24)}h`,
            beaconInterval: 100,
            hiddenSSID: false,
            signalHistory: Array(10).fill(0).map(() => baseSignal + Math.floor(Math.random() * 7) - 3)
          };
      }
      
      aps.push(rogueAP);
    }

    setAccessPoints(aps);
    setTotalRogues(numRogues);
    setRoguesFound(0);
  };

  // Start game with selected mode
  const startGame = (mode: GameMode) => {
    setGameStarted(true);
    setGameMode(mode);
    setScore(0);
    setLives(3);
    setLevel(1);
    setAnalysisMode('basic');
    setCombo(0);
    setMaxCombo(0);
    setStreak(0);
    setMultiplier(1);
    setPowerUps({ extraScan: 0, slowTime: 0, revealRogue: 0, shield: 0 });
    setAchievements([]);
    
    switch (mode) {
      case 'rogue_hunt':
        setTimeLeft(120); // More time but harder detection
        setScanCount(2); // ONLY 2 scans!
        generateAccessPoints(1);
        break;
      case 'packet_capture':
        setTimeLeft(45); // LESS time
        setScanCount(3); // Fewer scans
        setPackets([]);
        setCapturedHandshakes(0);
        setTargetHandshakes(8); // MORE handshakes needed
        generateAccessPoints(1);
        // Packets will auto-generate via useEffect
        break;
      case 'deauth_defense':
        setTimeLeft(90); // Less time
        setScanCount(1); // ONLY 1 scan!
        setBlockedAttacks(0);
        setActiveAttack(null);
        generateAccessPoints(1);
        // Attacks will auto-start via useEffect
        break;
      case 'wps_crack':
        setTimeLeft(60); // Less time
        setScanCount(2); // Fewer scans
        setCurrentPin('');
        setCrackedAPs(0);
        generateAccessPoints(1);
        break;
    }
  };

  // Packet Capture Mode - capture WPA handshakes (HARDER)
  useEffect(() => {
    if (!gameStarted || gameMode !== 'packet_capture') return;
    
    // Generate APs first
    if (accessPoints.length === 0) {
      generateAccessPoints(level);
    }
    
    const captureInterval = setInterval(() => {
      // Random packet appears - MUCH FASTER
      const randomAP = accessPoints[Math.floor(Math.random() * accessPoints.length)];
      if (randomAP) {
        // Handshakes are RARE (10% chance)
        const rand = Math.random();
        const packetTypes: PacketCapture['type'][] = 
          rand < 0.1 ? ['handshake'] : // 10% handshake
          rand < 0.4 ? ['deauth'] : // 30% deauth (distractions)
          rand < 0.7 ? ['beacon'] : // 30% beacon
          ['data']; // 30% data
        
        const newPacket: PacketCapture = {
          id: Date.now() + Math.random(), // Unique ID
          apId: randomAP.id,
          type: packetTypes[0],
          encrypted: randomAP.encryption !== 'Open',
          suspicious: randomAP.isRogue && Math.random() > 0.5
        };
        
        setPackets(prev => [...prev.slice(-30), newPacket]); // Keep last 30 packets
      }
    }, 800); // FASTER packet generation
    
    return () => clearInterval(captureInterval);
  }, [gameStarted, gameMode, accessPoints, level]);

  const captureHandshake = (packet: PacketCapture) => {
    if (packet.type === 'handshake') {
      setCapturedHandshakes(prev => prev + 1);
      setScore(score + 300);
      setPackets(prev => prev.filter(p => p.id !== packet.id));
      
      if (capturedHandshakes + 1 >= targetHandshakes) {
        setLevel(level + 1);
        setTargetHandshakes(targetHandshakes + 5); // Need MORE each level
        setCapturedHandshakes(0);
        setTimeLeft(45); // Reset to 45 seconds
      }
    } else {
      // Clicked wrong packet - PENALTY!
      setLives(lives - 1);
      triggerJumpscare('unsecured_api', {
        cveNumber: 'CWE-PACKET',
        attackVector: 'Captured wrong packet type - wasted resources',
        mitigation: 'Only capture HANDSHAKE packets (green)'
      });
      
      if (lives - 1 <= 0) {
        setGameStarted(false);
      }
    }
  };

  // Deauth Defense Mode - block deauth attacks (MUCH HARDER)
  useEffect(() => {
    if (!gameStarted || gameMode !== 'deauth_defense') return;
    
    const attackInterval = setInterval(() => {
      // Attacks can come from ANY AP (not just rogues)
      const discoveredAPs = accessPoints.filter(ap => ap.discovered);
      if (discoveredAPs.length === 0) return;
      
      const randomAP = discoveredAPs[Math.floor(Math.random() * discoveredAPs.length)];
      if (randomAP) {
        setActiveAttack(randomAP.id);
        
        // Auto-fail if not blocked in 2 seconds (FASTER!)
        setTimeout(() => {
          setActiveAttack(prev => {
            if (prev === randomAP.id) {
              setLives(l => {
                const newLives = l - 1;
                if (newLives <= 0) {
                  setGameStarted(false);
                }
                return newLives;
              });
              triggerJumpscare('firewall_disabled', {
                cveNumber: 'CVE-2024-DEAUTH',
                attackVector: 'Deauthentication attack disconnected all clients',
                mitigation: 'Enable 802.11w (Management Frame Protection)'
              });
              return null;
            }
            return prev;
          });
        }, 2000); // ONLY 2 SECONDS!
      }
    }, 5000); // Attacks come MORE FREQUENTLY
    
    return () => clearInterval(attackInterval);
  }, [gameStarted, gameMode, accessPoints, triggerJumpscare]);

  const blockDeauthAttack = () => {
    if (activeAttack !== null) {
      const attackedAP = accessPoints.find(ap => ap.id === activeAttack);
      
      // ONLY blocking rogue APs gives points
      if (attackedAP?.isRogue) {
        setBlockedAttacks(prev => prev + 1);
        setScore(score + 500);
        setActiveAttack(null);
        
        if (blockedAttacks + 1 >= 8 + level * 3) { // Need MORE blocks
          setLevel(level + 1);
          setBlockedAttacks(0);
          setTimeLeft(90);
        }
      } else {
        // Blocked legitimate AP - PENALTY!
        setLives(lives - 1);
        setActiveAttack(null);
        triggerJumpscare('firewall_disabled', {
          cveNumber: 'CWE-FALSE-POSITIVE',
          attackVector: 'Blocked legitimate AP - disrupted business operations',
          mitigation: 'Verify AP is actually rogue before blocking'
        });
        
        if (lives - 1 <= 0) {
          setGameStarted(false);
        }
      }
    }
  };

  // WPS Crack Mode - crack WPS PINs (MUCH HARDER)
  const generateWPSPin = () => {
    return Math.floor(Math.random() * 90000000 + 10000000).toString();
  };

  const attemptWPSCrack = () => {
    if (!selectedAP || currentPin.length !== 8) return;
    
    // Rogue APs have patterns but NOT obvious ones
    const roguePinPatterns = [
      '12345670', '00000000', '11111111', '12341234', 
      '87654321', '11223344', '12344321', '10101010'
    ];
    
    const correctPin = selectedAP.isRogue 
      ? roguePinPatterns[selectedAP.id % roguePinPatterns.length]
      : generateWPSPin();
    
    if (currentPin === correctPin) {
      // Success - but ONLY rogues give good points
      if (selectedAP.isRogue) {
        setScore(score + 1000);
        setRoguesFound(roguesFound + 1);
      } else {
        setScore(score + 100); // Small points for cracking legitimate
      }
      
      setCrackedAPs(prev => prev + 1);
      setAccessPoints(prev => prev.filter(ap => ap.id !== selectedAP.id));
      setSelectedAP(null);
      setCurrentPin('');
      
      if (roguesFound + (selectedAP.isRogue ? 1 : 0) >= totalRogues) {
        setLevel(level + 1);
        setTimeLeft(60);
        generateAccessPoints(level + 1);
      }
    } else {
      // Failed attempt - HARSH PENALTY
      setLives(lives - 1);
      setScore(Math.max(0, score - 200)); // LOSE points
      setCurrentPin('');
      
      triggerJumpscare('admin_privileges', {
        cveNumber: 'CWE-307',
        attackVector: 'Failed WPS PIN attempt - AP locked you out',
        mitigation: 'Research common WPS PIN patterns before attempting'
      });
      
      if (lives - 1 <= 0) {
        setGameStarted(false);
      }
    }
  };

  // Timer
  useEffect(() => {
    if (gameStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStarted) {
      // Time's up
      setGameStarted(false);
    }
  }, [timeLeft, gameStarted]);

  // Achievement system
  const checkAchievement = (achievement: string) => {
    if (!achievements.includes(achievement)) {
      setAchievements(prev => [...prev, achievement]);
      // Show achievement notification
    }
  };

  // Power-up: Extra Scan
  const useExtraScan = () => {
    if (powerUps.extraScan > 0) {
      setPowerUps(prev => ({ ...prev, extraScan: prev.extraScan - 1 }));
      setScanCount(scanCount + 1);
    }
  };

  // Power-up: Reveal One Rogue
  const useRevealRogue = () => {
    if (powerUps.revealRogue > 0) {
      setPowerUps(prev => ({ ...prev, revealRogue: prev.revealRogue - 1 }));
      const rogueAP = accessPoints.find(ap => ap.isRogue && ap.discovered);
      if (rogueAP) {
        setSelectedAP(rogueAP);
      }
    }
  };

  // Power-up: Slow Time
  const useSlowTime = () => {
    if (powerUps.slowTime > 0 && gameMode === 'packet_capture') {
      setPowerUps(prev => ({ ...prev, slowTime: prev.slowTime - 1 }));
      // Slow packet generation for 10 seconds
      setTimeout(() => {
        // Reset speed
      }, 10000);
    }
  };

  // Scan for access points (limited scans)
  const scanNetwork = () => {
    if (scanCount <= 0) return;
    
    setScanning(true);
    setScanCount(scanCount - 1);
    
    setTimeout(() => {
      setAccessPoints(prev => prev.map(ap => ({ ...ap, discovered: true })));
      setScanning(false);
      checkAchievement('first_scan');
    }, 2000);
  };

  // Handle AP selection
  const handleAPClick = (ap: AccessPoint) => {
    if (!ap.discovered) return;
    setSelectedAP(ap);
  };

  // Identify as rogue with combo system
  const identifyAsRogue = () => {
    if (!selectedAP) return;

    if (selectedAP.isRogue) {
      // Correct! Build combo
      const newCombo = combo + 1;
      const newMultiplier = Math.min(1 + Math.floor(newCombo / 3) * 0.5, 3);
      const points = Math.floor(100 * newMultiplier);
      
      setCombo(newCombo);
      setStreak(streak + 1);
      setMultiplier(newMultiplier);
      setScore(score + points);
      setRoguesFound(roguesFound + 1);
      setLastAction('correct');
      
      // Show combo popup
      if (newCombo >= 3) {
        setShowComboPopup(true);
        setTimeout(() => setShowComboPopup(false), 1500);
      }
      
      // Update max combo
      if (newCombo > maxCombo) setMaxCombo(newCombo);
      
      // Award power-ups for combos
      if (newCombo === 5) {
        setPowerUps(prev => ({ ...prev, extraScan: prev.extraScan + 1 }));
        checkAchievement('combo_master');
      }
      if (newCombo === 10) {
        setPowerUps(prev => ({ ...prev, revealRogue: prev.revealRogue + 1 }));
        checkAchievement('unstoppable');
      }
      
      // Remove from list
      setAccessPoints(prev => prev.filter(ap => ap.id !== selectedAP.id));
      setSelectedAP(null);

      // Check if level complete
      if (roguesFound + 1 >= totalRogues) {
        checkAchievement('level_complete');
        setTimeout(() => {
          setLevel(level + 1);
          setTimeLeft(120);
          generateAccessPoints(level + 1);
        }, 1000);
      }
    } else {
      // Wrong! Reset combo
      setCombo(0);
      setMultiplier(1);
      setLastAction('wrong');
      
      // Use shield if available
      if (powerUps.shield > 0) {
        setPowerUps(prev => ({ ...prev, shield: prev.shield - 1 }));
        setSelectedAP(null);
        return;
      }
      
      setLives(lives - 1);
      triggerJumpscare('firewall_disabled', {
        cveNumber: 'CWE-1188',
        attackVector: 'False positive - Identified legitimate AP as rogue',
        mitigation: 'Verify encryption type, signal strength, and MAC address before flagging'
      });
      setSelectedAP(null);

      if (lives - 1 <= 0) {
        setGameStarted(false);
      }
    }
  };

  // Mark as safe
  const markAsSafe = () => {
    if (!selectedAP) return;

    if (!selectedAP.isRogue) {
      // Correct!
      setScore(score + 50);
      setAccessPoints(prev => prev.filter(ap => ap.id !== selectedAP.id));
      setSelectedAP(null);
    } else {
      // Wrong! Missed a rogue
      setLives(lives - 1);
      triggerJumpscare('unsecured_api', {
        cveNumber: 'CWE-1188',
        attackVector: 'Missed rogue access point - Network compromised',
        mitigation: 'Check for weak encryption (WEP/Open), suspicious SSIDs, and unusual channels'
      });
      setSelectedAP(null);

      if (lives - 1 <= 0) {
        setGameStarted(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <ProfessionalJumpscare {...jumpscareState} />

      {/* Combo Popup */}
      <AnimatePresence>
        {showComboPopup && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: -50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed top-1/3 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none"
          >
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-black text-6xl px-12 py-6 rounded-lg shadow-2xl border-4 border-white">
              {combo}x COMBO!
            </div>
            <div className="text-center text-yellow-300 text-2xl mt-2">
              +{Math.floor(50 * multiplier)} BONUS!
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Feedback */}
      <AnimatePresence>
        {lastAction && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onAnimationComplete={() => setLastAction(null)}
            className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none ${
              lastAction === 'correct' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
              className="text-9xl font-black"
            >
              {lastAction === 'correct' ? '✓' : '✗'}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Power-Ups Panel */}
      {gameStarted && (powerUps.extraScan > 0 || powerUps.revealRogue > 0 || powerUps.slowTime > 0 || powerUps.shield > 0) && (
        <div className="fixed top-24 right-8 bg-gray-800 border-2 border-yellow-500 rounded-lg p-4 w-64 z-40">
          <h3 className="text-yellow-500 font-bold mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Power-Ups
          </h3>
          <div className="space-y-2">
            {powerUps.extraScan > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={useExtraScan}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded flex items-center justify-between text-sm"
              >
                <span>📡 Extra Scan</span>
                <span className="bg-blue-800 px-2 py-1 rounded">x{powerUps.extraScan}</span>
              </motion.button>
            )}
            {powerUps.revealRogue > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={useRevealRogue}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-3 rounded flex items-center justify-between text-sm"
              >
                <span>🎯 Reveal Rogue</span>
                <span className="bg-red-800 px-2 py-1 rounded">x{powerUps.revealRogue}</span>
              </motion.button>
            )}
            {powerUps.slowTime > 0 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={useSlowTime}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-3 rounded flex items-center justify-between text-sm"
              >
                <span>⏰ Slow Time</span>
                <span className="bg-purple-800 px-2 py-1 rounded">x{powerUps.slowTime}</span>
              </motion.button>
            )}
            {powerUps.shield > 0 && (
              <div className="w-full bg-cyan-600 text-white font-bold py-2 px-3 rounded flex items-center justify-between text-sm">
                <span>🛡️ Shield (Auto)</span>
                <span className="bg-cyan-800 px-2 py-1 rounded">x{powerUps.shield}</span>
              </div>
            )}
          </div>
          <div className="mt-3 text-xs text-gray-400">
            Earn power-ups by building combos!
          </div>
        </div>
      )}

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Wifi className="w-12 h-12 text-purple-500" />
            <div>
              <h1 className="text-4xl font-black text-white">Wireless Security Hunt</h1>
              <p className="text-gray-400">Find and eliminate rogue access points</p>
            </div>
          </div>

          {gameStarted && (
            <div className="flex gap-6 text-right">
              <div>
                <div className="text-sm text-gray-400">Score</div>
                <div className="text-3xl font-bold text-purple-500">{score}</div>
                {multiplier > 1 && (
                  <div className="text-xs text-yellow-500">x{multiplier.toFixed(1)} multiplier</div>
                )}
              </div>
              <div>
                <div className="text-sm text-gray-400">Combo</div>
                <motion.div 
                  animate={{ scale: combo > 0 ? [1, 1.2, 1] : 1 }}
                  className={`text-3xl font-bold ${
                    combo >= 10 ? 'text-red-500' :
                    combo >= 5 ? 'text-orange-500' :
                    combo >= 3 ? 'text-yellow-500' :
                    'text-gray-500'
                  }`}
                >
                  {combo}
                </motion.div>
              </div>
              <div>
                <div className="text-sm text-gray-400">Level</div>
                <div className="text-3xl font-bold text-orange-500">{level}</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">Lives</div>
                <div className="text-3xl font-bold text-red-500">{lives}</div>
                {powerUps.shield > 0 && (
                  <div className="text-xs text-blue-500">🛡️ x{powerUps.shield}</div>
                )}
              </div>
              <div>
                <div className="text-sm text-gray-400">Time</div>
                <div className="text-3xl font-bold text-green-500">{timeLeft}s</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {!gameStarted ? (
        // Start Screen
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 border-2 border-purple-500 rounded-lg p-12 text-center"
          >
            <Ghost className="w-24 h-24 text-purple-500 mx-auto mb-6" />
            <h2 className="text-4xl font-black text-white mb-4">Wireless Security Hunt</h2>
            <p className="text-xl text-gray-300 mb-8">
              Rogue access points are haunting the network! Scan for WiFi signals and identify malicious APs before they compromise the system.
            </p>

            <div className="bg-gray-900 rounded-lg p-6 mb-8 text-left">
              <h3 className="text-2xl font-bold text-purple-500 mb-4">Choose Your Challenge:</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-purple-900/30 border border-purple-500 rounded p-3">
                  <div className="font-bold text-purple-500 mb-2 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Rogue Hunt
                  </div>
                  <div className="text-gray-300 text-xs">
                    Scan network, analyze APs with advanced tools, find rogues using WPA2 encryption. Only 2 scans!
                  </div>
                </div>

                <div className="bg-blue-900/30 border border-blue-500 rounded p-3">
                  <div className="font-bold text-blue-500 mb-2 flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Packet Capture
                  </div>
                  <div className="text-gray-300 text-xs">
                    Watch live packet stream, click GREEN handshake packets fast! Wrong click = lose life. 45 seconds!
                  </div>
                </div>

                <div className="bg-red-900/30 border border-red-500 rounded p-3">
                  <div className="font-bold text-red-500 mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    Deauth Defense
                  </div>
                  <div className="text-gray-300 text-xs">
                    Block deauth attacks in 2 seconds! But ONLY block rogues - blocking legitimate APs = lose life!
                  </div>
                </div>

                <div className="bg-orange-900/30 border border-orange-500 rounded p-3">
                  <div className="font-bold text-orange-500 mb-2 flex items-center gap-2">
                    <Unlock className="w-4 h-4" />
                    WPS Cracker
                  </div>
                  <div className="text-gray-300 text-xs">
                    Guess 8-digit WPS PINs. Rogues use patterns like 12345670, 00000000. Wrong guess = lose life + points!
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-red-900/30 border-2 border-red-500 rounded-lg">
                <div className="font-bold text-red-500 mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  ALL MODES: Wrong actions trigger horror jumpscares!
                </div>
                <div className="text-sm text-gray-300">
                  Each game mode is completely different. Read the in-game hints carefully!
                </div>
              </div>
            </div>

            {/* Game Mode Selection */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startGame('rogue_hunt')}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-6 px-6 rounded-lg"
              >
                <Shield className="w-8 h-8 mx-auto mb-2" />
                <div className="text-xl mb-1">Rogue Hunt</div>
                <div className="text-xs text-gray-300">Find sophisticated rogue APs</div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startGame('packet_capture')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-6 px-6 rounded-lg"
              >
                <Activity className="w-8 h-8 mx-auto mb-2" />
                <div className="text-xl mb-1">Packet Capture</div>
                <div className="text-xs text-gray-300">Capture WPA handshakes</div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startGame('deauth_defense')}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-6 rounded-lg"
              >
                <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
                <div className="text-xl mb-1">Deauth Defense</div>
                <div className="text-xs text-gray-300">Block deauthentication attacks</div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startGame('wps_crack')}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-6 px-6 rounded-lg"
              >
                <Unlock className="w-8 h-8 mx-auto mb-2" />
                <div className="text-xl mb-1">WPS Cracker</div>
                <div className="text-xs text-gray-300">Exploit WPS vulnerabilities</div>
              </motion.button>
            </div>

            {score > 0 && (
              <div className="mt-6 space-y-3">
                <div className="bg-gray-900 rounded-lg p-6 border-2 border-purple-500">
                  <div className="text-2xl font-bold text-white mb-4">📊 Previous Game Stats</div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-3xl font-bold text-purple-500">{score}</div>
                      <div className="text-sm text-gray-400">Final Score</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-orange-500">{level}</div>
                      <div className="text-sm text-gray-400">Level Reached</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-yellow-500">{maxCombo}</div>
                      <div className="text-sm text-gray-400">Max Combo</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-green-500">{streak}</div>
                      <div className="text-sm text-gray-400">Best Streak</div>
                    </div>
                  </div>
                  
                  {achievements.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <div className="text-lg font-bold text-yellow-500 mb-2">🏆 Achievements Unlocked:</div>
                      <div className="flex flex-wrap gap-2">
                        {achievements.map((ach, i) => (
                          <div key={i} className="bg-yellow-900/30 border border-yellow-500 rounded px-3 py-1 text-sm text-yellow-300">
                            {ach.replace(/_/g, ' ').toUpperCase()}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      ) : gameMode === 'packet_capture' ? (
        // PACKET CAPTURE MODE - Completely Different UI
        <div className="max-w-6xl mx-auto">
          {/* Tutorial Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 mb-6 border-2 border-blue-400"
          >
            <div className="flex items-start gap-4">
              <Activity className="w-12 h-12 text-white flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">🎯 HOW TO PLAY PACKET CAPTURE</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="bg-green-900/50 border-2 border-green-400 rounded p-3">
                    <div className="text-green-300 font-bold mb-2">✅ CLICK THESE:</div>
                    <div className="text-white">GREEN packets labeled "HANDSHAKE"</div>
                    <div className="text-green-400 mt-2 text-xs">These give you points!</div>
                  </div>
                  <div className="bg-red-900/50 border-2 border-red-400 rounded p-3">
                    <div className="text-red-300 font-bold mb-2">❌ DON'T CLICK:</div>
                    <div className="text-white">RED or GRAY packets</div>
                    <div className="text-red-400 mt-2 text-xs">Wrong click = lose life!</div>
                  </div>
                  <div className="bg-yellow-900/50 border-2 border-yellow-400 rounded p-3">
                    <div className="text-yellow-300 font-bold mb-2">⚡ BE FAST:</div>
                    <div className="text-white">Handshakes are RARE (10%)</div>
                    <div className="text-yellow-400 mt-2 text-xs">Click immediately!</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="bg-gray-800 border-2 border-blue-500 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-blue-500 mb-2">📡 LIVE PACKET STREAM</h2>
                <p className="text-gray-400">Watch for GREEN packets - click them fast!</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Captured</div>
                <div className="text-4xl font-bold text-green-500">{capturedHandshakes} / {targetHandshakes}</div>
                <div className="text-xs text-yellow-500 mt-1">Need {targetHandshakes - capturedHandshakes} more!</div>
              </div>
            </div>

            {/* Packet Stream - Full Width */}
            <div className="bg-gray-900 rounded-lg p-4 min-h-[500px]">
              <div className="grid grid-cols-2 gap-3">
                {packets.slice(-20).reverse().map((packet) => {
                  const ap = accessPoints.find(a => a.id === packet.apId);
                  return (
                    <motion.div
                      key={packet.id}
                      initial={{ opacity: 0, scale: 0.8, y: -20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className={`p-4 rounded-lg border-2 font-mono text-sm cursor-pointer transition-all ${
                        packet.type === 'handshake' 
                          ? 'bg-green-900/50 border-green-500 hover:bg-green-900/70 hover:scale-105' 
                          : packet.type === 'deauth'
                          ? 'bg-red-900/30 border-red-500/50 hover:bg-red-900/50'
                          : 'bg-gray-800/50 border-gray-600 hover:bg-gray-800/70'
                      }`}
                      onClick={() => captureHandshake(packet)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-white font-bold">{ap?.ssid || 'Unknown'}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          packet.type === 'handshake' ? 'bg-green-600 text-white' :
                          packet.type === 'deauth' ? 'bg-red-600 text-white' :
                          'bg-gray-600 text-gray-300'
                        }`}>
                          {packet.type.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400 space-y-1">
                        <div>MAC: {ap?.mac || 'Unknown'}</div>
                        <div>Encrypted: {packet.encrypted ? 'Yes' : 'No'}</div>
                      </div>
                      {packet.type === 'handshake' && (
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                          className="text-green-400 font-bold mt-2 text-center"
                        >
                          ⚡ CLICK TO CAPTURE! ⚡
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
              
              {packets.length === 0 && (
                <div className="text-center text-gray-500 py-20">
                  <Activity className="w-16 h-16 mx-auto mb-4 animate-pulse" />
                  <div className="text-xl">Waiting for packets...</div>
                </div>
              )}
            </div>

            <div className="mt-4 bg-blue-900/30 border border-blue-500 rounded p-4">
              <div className="font-bold text-blue-500 mb-2">💡 INSTRUCTIONS:</div>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>• <span className="text-green-500">GREEN packets</span> = Handshakes (CAPTURE THESE!)</li>
                <li>• <span className="text-red-500">RED packets</span> = Deauth attacks (ignore)</li>
                <li>• <span className="text-gray-400">GRAY packets</span> = Normal traffic (ignore)</li>
                <li>• Clicking wrong packet type = LOSE A LIFE!</li>
                <li>• Handshakes are RARE - be ready to click fast!</li>
              </ul>
            </div>
          </div>
        </div>
      ) : gameMode === 'deauth_defense' ? (
        // DEAUTH DEFENSE MODE - Completely Different UI
        <div className="max-w-6xl mx-auto">
          {/* Tutorial Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-red-600 to-orange-600 rounded-lg p-6 mb-6 border-2 border-red-400"
          >
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-12 h-12 text-white flex-shrink-0 animate-pulse" />
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">🎯 HOW TO PLAY DEAUTH DEFENSE</h3>
                <div className="grid grid-cols-4 gap-3 text-sm">
                  <div className="bg-blue-900/50 border-2 border-blue-400 rounded p-3">
                    <div className="text-blue-300 font-bold mb-2">1️⃣ SCAN FIRST</div>
                    <div className="text-white text-xs">Click "Scan Network" immediately</div>
                  </div>
                  <div className="bg-purple-900/50 border-2 border-purple-400 rounded p-3">
                    <div className="text-purple-300 font-bold mb-2">2️⃣ MEMORIZE</div>
                    <div className="text-white text-xs">Study which APs are rogues</div>
                  </div>
                  <div className="bg-yellow-900/50 border-2 border-yellow-400 rounded p-3">
                    <div className="text-yellow-300 font-bold mb-2">3️⃣ WAIT</div>
                    <div className="text-white text-xs">Attacks will appear as RED ALERTS</div>
                  </div>
                  <div className="bg-green-900/50 border-2 border-green-400 rounded p-3">
                    <div className="text-green-300 font-bold mb-2">4️⃣ DECIDE</div>
                    <div className="text-white text-xs">Only block if it's a ROGUE!</div>
                  </div>
                </div>
                <div className="mt-3 bg-red-900/50 border border-red-400 rounded p-2 text-center">
                  <span className="text-red-300 font-bold">⚠️ WARNING: </span>
                  <span className="text-white text-sm">Blocking legitimate AP = LOSE LIFE! You have 2 seconds to decide!</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="bg-gray-800 border-2 border-red-500 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-red-500 mb-2">🛡️ DEAUTH DEFENSE STATION</h2>
                <p className="text-gray-400">Memorize rogues, then block their attacks!</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Blocked</div>
                <div className="text-4xl font-bold text-green-500">{blockedAttacks} / {8 + level * 3}</div>
                <div className="text-xs text-yellow-500 mt-1">Need {8 + level * 3 - blockedAttacks} more!</div>
              </div>
            </div>

            {/* Scan Button with Warning */}
            <div className="mb-6">
              {accessPoints.filter(ap => ap.discovered).length === 0 && (
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="bg-yellow-900/50 border-2 border-yellow-500 rounded-lg p-4 mb-4 text-center"
                >
                  <div className="text-yellow-500 font-bold text-xl mb-2">⚠️ SCAN FIRST!</div>
                  <div className="text-white">You must scan the network before attacks begin. Click the button below!</div>
                </motion.div>
              )}
              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={scanNetwork}
                  disabled={scanning || scanCount <= 0}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-4 px-12 rounded-lg text-xl"
                >
                  <Radio className={`w-6 h-6 inline mr-2 ${scanning ? 'animate-spin' : ''}`} />
                  {scanning ? 'Scanning...' : scanCount <= 0 ? 'No Scans Left' : `Scan Network (${scanCount} left)`}
                </motion.button>
              </div>
            </div>

            {/* AP List - Memorize which are rogues! */}
            <div className="bg-gray-900 rounded-lg p-4 mb-6">
              <h3 className="text-xl font-bold text-white mb-4">📋 Access Points - Study Carefully!</h3>
              <div className="mb-3 bg-yellow-900/30 border border-yellow-500 rounded p-2 text-xs">
                <span className="text-yellow-500 font-bold">💡 ROGUE CLUES: </span>
                <span className="text-gray-300">Unknown vendor • Short uptime • Non-standard channel • WEP/Open encryption</span>
              </div>
              <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto">
                {accessPoints.filter(ap => ap.discovered).map((ap) => {
                  // Calculate suspicion score
                  const isUnknownVendor = ['Unknown', 'Generic', 'Raspberry Pi', 'ESP8266'].includes(ap.vendor);
                  const isShortUptime = ap.uptime.includes('h') && !ap.uptime.includes('d');
                  const isWeakEncryption = ap.encryption === 'WEP' || ap.encryption === 'Open';
                  const isNonStandardChannel = ![1, 6, 11].includes(ap.channel);
                  
                  const suspicionLevel = [isUnknownVendor, isShortUptime, isWeakEncryption, isNonStandardChannel].filter(Boolean).length;
                  
                  return (
                    <motion.div
                      key={ap.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-3 rounded-lg border-2 relative ${
                        activeAttack === ap.id
                          ? 'border-red-500 bg-red-900/50 animate-pulse'
                          : suspicionLevel >= 2
                          ? 'border-orange-500 bg-orange-900/20'
                          : 'border-gray-600 bg-gray-800'
                      }`}
                    >
                      {suspicionLevel >= 2 && (
                        <div className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded font-bold">
                          SUSPICIOUS
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-white font-bold text-sm">{ap.ssid}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          ap.encryption === 'WPA2' || ap.encryption === 'WPA3'
                            ? 'bg-green-600'
                            : 'bg-red-600'
                        }`}>
                          {ap.encryption}
                        </span>
                      </div>
                      <div className="text-xs space-y-1">
                        <div className={isUnknownVendor ? 'text-red-400 font-bold' : 'text-gray-400'}>
                          Vendor: {ap.vendor} {isUnknownVendor && '⚠️'}
                        </div>
                        <div className={isShortUptime ? 'text-red-400 font-bold' : 'text-gray-400'}>
                          Uptime: {ap.uptime} {isShortUptime && '⚠️'}
                        </div>
                        <div className={isNonStandardChannel ? 'text-red-400 font-bold' : 'text-gray-400'}>
                          Channel: {ap.channel} {isNonStandardChannel && '⚠️'}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Attack Alert */}
            {activeAttack !== null && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-red-900/80 border-4 border-red-500 rounded-lg p-8 text-center"
              >
                <AlertTriangle className="w-24 h-24 text-red-500 mx-auto mb-4 animate-pulse" />
                <h3 className="text-4xl font-black text-red-500 mb-4">⚠️ DEAUTH ATTACK DETECTED!</h3>
                <div className="text-2xl text-white mb-2">
                  Target: <span className="font-bold">{accessPoints.find(ap => ap.id === activeAttack)?.ssid}</span>
                </div>
                <div className="text-lg text-gray-300 mb-6">
                  Is this a ROGUE AP? Check the list above!
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={blockDeauthAttack}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-6 px-16 rounded-lg text-2xl"
                >
                  🛡️ BLOCK ATTACK
                </motion.button>
                <div className="text-yellow-500 mt-4 text-sm">
                  ⚠️ WARNING: Blocking legitimate AP = LOSE LIFE!
                </div>
              </motion.div>
            )}

            {/* Instructions */}
            <div className="mt-6 bg-orange-900/30 border border-orange-500 rounded p-4">
              <div className="font-bold text-orange-500 mb-2">🧠 STRATEGY:</div>
              <ol className="text-sm text-gray-300 space-y-1">
                <li>1. Scan network to see all APs</li>
                <li>2. Memorize which APs are rogues (check vendor, uptime, encryption)</li>
                <li>3. When attack alert appears, check if it's from a rogue</li>
                <li>4. ONLY block if it's a rogue - you have 2 seconds!</li>
              </ol>
            </div>
          </div>
        </div>
      ) : gameMode === 'wps_crack' ? (
        // WPS CRACKER MODE - Completely Different UI
        <div className="max-w-6xl mx-auto">
          <div className="bg-gray-800 border-2 border-orange-500 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-orange-500 mb-2">🔓 WPS PIN CRACKER</h2>
                <p className="text-gray-400">Exploit WPS vulnerability with PIN guessing</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-400">Cracked</div>
                <div className="text-4xl font-bold text-orange-500">{crackedAPs} APs</div>
              </div>
            </div>

            {/* Scan Button */}
            <div className="mb-6 flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scanNetwork}
                disabled={scanning || scanCount <= 0}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-bold py-4 px-12 rounded-lg text-xl"
              >
                <Radio className={`w-6 h-6 inline mr-2 ${scanning ? 'animate-spin' : ''}`} />
                {scanning ? 'Scanning...' : scanCount <= 0 ? 'No Scans Left' : `Scan Network (${scanCount} left)`}
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* AP Selection */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-xl font-bold text-white mb-4">📡 Select Target AP</h3>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {accessPoints.filter(ap => ap.discovered).map((ap) => (
                    <motion.button
                      key={ap.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedAP(ap)}
                      className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                        selectedAP?.id === ap.id
                          ? 'border-orange-500 bg-orange-900/50'
                          : 'border-gray-600 bg-gray-800 hover:border-gray-500'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-white font-bold">{ap.ssid}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          ap.encryption === 'WPA2' || ap.encryption === 'WPA3'
                            ? 'bg-green-600'
                            : 'bg-red-600'
                        }`}>
                          {ap.encryption}
                        </span>
                      </div>
                      <div className="text-xs text-gray-400">
                        Vendor: {ap.vendor} | Uptime: {ap.uptime}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* PIN Cracker */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-xl font-bold text-white mb-4">🔑 WPS PIN Cracker</h3>
                
                {selectedAP ? (
                  <div className="space-y-4">
                    <div className="bg-gray-800 rounded p-4">
                      <div className="text-sm text-gray-400 mb-2">Target:</div>
                      <div className="text-xl font-bold text-white">{selectedAP.ssid}</div>
                      <div className="text-sm text-gray-400 mt-2">
                        Vendor: {selectedAP.vendor} | Uptime: {selectedAP.uptime}
                      </div>
                    </div>

                    <div>
                      <div className="text-sm text-gray-400 mb-2">Enter 8-Digit WPS PIN:</div>
                      <input
                        type="text"
                        value={currentPin}
                        onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, '').slice(0, 8))}
                        placeholder="12345670"
                        className="w-full bg-gray-800 border-2 border-orange-500 rounded px-4 py-3 text-white font-mono text-2xl text-center tracking-widest"
                        maxLength={8}
                        autoFocus
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={attemptWPSCrack}
                      disabled={currentPin.length !== 8}
                      className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-600 text-white font-bold py-4 px-6 rounded-lg text-xl"
                    >
                      <Unlock className="w-6 h-6 inline mr-2" />
                      Attempt Crack
                    </motion.button>

                    <div className="bg-yellow-900/30 border border-yellow-500 rounded p-3">
                      <div className="font-bold text-yellow-500 mb-2 text-sm">🔑 Common Rogue Patterns:</div>
                      <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-300">
                        <button onClick={() => setCurrentPin('12345670')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">12345670</button>
                        <button onClick={() => setCurrentPin('00000000')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">00000000</button>
                        <button onClick={() => setCurrentPin('11111111')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">11111111</button>
                        <button onClick={() => setCurrentPin('12341234')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">12341234</button>
                        <button onClick={() => setCurrentPin('87654321')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">87654321</button>
                        <button onClick={() => setCurrentPin('11223344')} className="bg-gray-800 hover:bg-gray-700 p-2 rounded">11223344</button>
                      </div>
                    </div>

                    <div className="bg-red-900/30 border border-red-500 rounded p-3 text-center">
                      <div className="text-red-500 font-bold text-sm">⚠️ WARNING</div>
                      <div className="text-xs text-gray-300 mt-1">
                        Wrong PIN = Lose life + Lose 200 points!
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-20">
                    <Unlock className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <div className="text-xl">Select an AP to crack</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // ROGUE HUNT - Network Map UI
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-8">
          {/* Network Map */}
          <div className="col-span-2">
            <div className="bg-gray-800 border-2 border-purple-500 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-white">Network Map</h3>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-gray-400">
                    Scans Remaining: <span className="text-yellow-500 font-bold">{scanCount}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scanNetwork}
                    disabled={scanning || scanCount <= 0}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg flex items-center gap-2"
                  >
                    <Radio className={`w-5 h-5 ${scanning ? 'animate-spin' : ''}`} />
                    {scanning ? 'Scanning...' : scanCount <= 0 ? 'No Scans Left' : 'Scan Network'}
                  </motion.button>
                </div>
              </div>

              {/* Map Area */}
              <div className="relative bg-gray-900 rounded-lg h-[500px] border-2 border-gray-700">
                {/* Grid lines */}
                <svg className="absolute inset-0 w-full h-full opacity-20">
                  {Array(10).fill(0).map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 50} x2="100%" y2={i * 50} stroke="#8B5CF6" strokeWidth="1" />
                  ))}
                  {Array(10).fill(0).map((_, i) => (
                    <line key={`v-${i}`} x1={i * 80} y1="0" x2={i * 80} y2="100%" stroke="#8B5CF6" strokeWidth="1" />
                  ))}
                </svg>

                {/* Access Points */}
                <AnimatePresence>
                  {accessPoints.map((ap) => (
                    ap.discovered && (
                      <motion.div
                        key={ap.id}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        style={{
                          position: 'absolute',
                          left: `${ap.x}%`,
                          top: `${ap.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                        onClick={() => handleAPClick(ap)}
                        className="cursor-pointer"
                      >
                        <motion.div
                          animate={{
                            boxShadow: selectedAP?.id === ap.id 
                              ? ['0 0 20px #8B5CF6', '0 0 40px #8B5CF6', '0 0 20px #8B5CF6']
                              : '0 0 10px rgba(139, 92, 246, 0.5)'
                          }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className={`p-3 rounded-full ${
                            selectedAP?.id === ap.id 
                              ? 'bg-purple-600' 
                              : ap.encryption === 'Open' || ap.encryption === 'WEP'
                              ? 'bg-red-600'
                              : 'bg-blue-600'
                          }`}
                        >
                          {ap.encryption === 'Open' || ap.encryption === 'WEP' ? (
                            <Unlock className="w-6 h-6 text-white" />
                          ) : (
                            <Wifi className="w-6 h-6 text-white" />
                          )}
                        </motion.div>
                        
                        {/* Signal rings */}
                        <motion.div
                          animate={{ scale: [1, 2, 3], opacity: [0.5, 0.2, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute inset-0 rounded-full border-2 border-purple-500"
                        />
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>

                {!scanning && accessPoints.filter(ap => ap.discovered).length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    Click "Scan Network" to discover access points
                  </div>
                )}
              </div>

              <div className="mt-4 text-gray-400 text-sm">
                Rogues Found: {roguesFound} / {totalRogues}
              </div>
            </div>
          </div>

          {/* AP Details Panel */}
          <div className="col-span-1">
            <div className="bg-gray-800 border-2 border-orange-500 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-white mb-4">Access Point Details</h3>

              {selectedAP ? (
                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {/* Basic Info */}
                  <div className="bg-gray-900 rounded p-3">
                    <div className="text-xs text-gray-400 mb-1">SSID</div>
                    <div className="text-lg font-mono text-white break-all">{selectedAP.ssid}</div>
                    {selectedAP.hiddenSSID && (
                      <div className="text-xs text-yellow-500 mt-1">⚠️ Hidden Network</div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-900 rounded p-3">
                      <div className="text-xs text-gray-400 mb-1">Encryption</div>
                      <div className={`text-sm font-bold ${
                        selectedAP.encryption === 'Open' || selectedAP.encryption === 'WEP'
                          ? 'text-red-500'
                          : 'text-green-500'
                      }`}>
                        {selectedAP.encryption}
                      </div>
                    </div>

                    <div className="bg-gray-900 rounded p-3">
                      <div className="text-xs text-gray-400 mb-1">Signal</div>
                      <div className="text-sm text-white">{selectedAP.signal} dBm</div>
                    </div>

                    <div className="bg-gray-900 rounded p-3">
                      <div className="text-xs text-gray-400 mb-1">Channel</div>
                      <div className={`text-sm ${
                        [1, 6, 11].includes(selectedAP.channel) ? 'text-green-500' : 'text-yellow-500'
                      }`}>
                        {selectedAP.channel}
                        {![1, 6, 11].includes(selectedAP.channel) && ' ⚠️'}
                      </div>
                    </div>

                    <div className="bg-gray-900 rounded p-3">
                      <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Devices
                      </div>
                      <div className="text-sm text-white">{selectedAP.connectedDevices}</div>
                    </div>
                  </div>

                  {/* Advanced Analysis */}
                  {analysisMode === 'advanced' && (
                    <>
                      <div className="bg-gray-900 rounded p-3">
                        <div className="text-xs text-gray-400 mb-1">Vendor</div>
                        <div className={`text-sm ${
                          ['Unknown', 'Generic', 'Raspberry Pi', 'ESP8266'].includes(selectedAP.vendor)
                            ? 'text-red-500'
                            : 'text-white'
                        }`}>
                          {selectedAP.vendor}
                          {['Unknown', 'Generic', 'Raspberry Pi', 'ESP8266'].includes(selectedAP.vendor) && ' 🚨'}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-900 rounded p-3">
                          <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Uptime
                          </div>
                          <div className="text-sm text-white">{selectedAP.uptime}</div>
                        </div>

                        <div className="bg-gray-900 rounded p-3">
                          <div className="text-xs text-gray-400 mb-1 flex items-center gap-1">
                            <Activity className="w-3 h-3" />
                            Beacon
                          </div>
                          <div className={`text-sm ${
                            selectedAP.beaconInterval < 100 ? 'text-yellow-500' : 'text-white'
                          }`}>
                            {selectedAP.beaconInterval}ms
                            {selectedAP.beaconInterval < 100 && ' ⚠️'}
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-900 rounded p-3">
                        <div className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                          <Target className="w-3 h-3" />
                          Signal Stability
                        </div>
                        <div className="flex gap-1 h-12 items-end">
                          {selectedAP.signalHistory.map((sig, i) => {
                            const variance = Math.abs(sig - selectedAP.signal);
                            return (
                              <div
                                key={i}
                                className={`flex-1 rounded-t ${
                                  variance > 10 ? 'bg-red-500' : variance > 5 ? 'bg-yellow-500' : 'bg-green-500'
                                }`}
                                style={{ height: `${((sig + 100) / 100) * 100}%` }}
                              />
                            );
                          })}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {Math.max(...selectedAP.signalHistory.map(s => Math.abs(s - selectedAP.signal))) > 10 
                            ? '⚠️ Unstable signal (possible rogue)' 
                            : '✓ Stable signal'}
                        </div>
                      </div>

                      <div className="bg-gray-900 rounded p-3">
                        <div className="text-xs text-gray-400 mb-1">MAC Address</div>
                        <div className="text-xs font-mono text-white break-all">{selectedAP.mac}</div>
                      </div>
                    </>
                  )}

                  {/* Analysis Mode Toggle */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setAnalysisMode(analysisMode === 'basic' ? 'advanced' : 'basic')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center justify-center gap-2"
                  >
                    <Activity className="w-4 h-4" />
                    {analysisMode === 'basic' ? 'Show Advanced Analysis' : 'Hide Advanced Analysis'}
                  </motion.button>

                  {/* Action Buttons - Rogue Hunt Only */}
                  <div className="pt-2 space-y-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={identifyAsRogue}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2"
                    >
                      <WifiOff className="w-5 h-5" />
                      Identify as Rogue
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={markAsSafe}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2"
                    >
                      <Shield className="w-5 h-5" />
                      Mark as Safe
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="text-gray-500 text-center py-12">
                  Select an access point to view details
                </div>
              )}
            </div>

            {/* Rogue Hunt Hints */}
            <div className="mt-6 bg-gray-800 border-2 border-green-500 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-500 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                ⚠️ EXPERT MODE
              </h3>
              <div className="space-y-3 text-xs">
                  <>
                    <div className="bg-red-900/50 border border-red-500 rounded p-3">
                      <div className="font-bold text-red-500 mb-2">🎯 CHALLENGE:</div>
                      <div className="text-gray-300 mb-2">
                        Rogues use WPA2 and look IDENTICAL to legitimate APs. Find SUBTLE clues!
                      </div>
                    </div>
                    
                    <div className="bg-yellow-900/30 border border-yellow-500 rounded p-2">
                      <div className="font-bold text-yellow-500 mb-1">🔍 CLUES:</div>
                      <ul className="space-y-1 text-gray-300">
                        <li>• Duplicate SSIDs with different vendors</li>
                        <li>• Short uptime (&lt;1 day)</li>
                        <li>• Erratic signal patterns</li>
                        <li>• Aggressive beaconing (&lt;95ms)</li>
                      </ul>
                    </div>
                  </>
                )
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Help Chatbot */}
      <HelpChatbot 
        currentRoom="wireless" 
        currentLevel={level}
        lastAction={lives < 3 ? 'wrong' : undefined}
        wrongAttempts={3 - lives}
        timeStuck={60 - timeLeft}
      />
    </div>
  );
}
