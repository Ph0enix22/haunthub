import { motion, AnimatePresence } from 'framer-motion';
import { Shield, AlertTriangle, Lock, Wifi, Eye, Terminal, Bug, Zap } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SecurityZone {
  id: string;
  name: string;
  vulnerabilityScore: number;
  status: 'secure' | 'vulnerable' | 'compromised';
  threats: string[];
  icon: any;
}

export default function SecurityOverlay() {
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [networkTraffic, setNetworkTraffic] = useState<string[]>([]);

  // Simulate network traffic
  useEffect(() => {
    const interval = setInterval(() => {
      const packets = [
        '🔴 MALICIOUS: SQL Injection attempt blocked',
        '🟡 SUSPICIOUS: Unusual login pattern detected',
        '🟢 NORMAL: API request authenticated',
        '🔴 CRITICAL: Ransomware signature detected',
        '🟡 WARNING: Weak password attempt',
        '🟢 SECURE: TLS handshake successful',
        '🔴 BREACH: Unauthorized access to /admin',
        '🟡 ALERT: Port scan detected from 192.168.1.x',
      ];
      
      setNetworkTraffic(prev => {
        const newTraffic = [packets[Math.floor(Math.random() * packets.length)], ...prev];
        return newTraffic.slice(0, 5);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Simulate scanning
  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const securityZones: SecurityZone[] = [
    {
      id: 'auth',
      name: 'Authentication Layer',
      vulnerabilityScore: 85,
      status: 'compromised',
      threats: ['Weak passwords', 'No 2FA', 'Session hijacking'],
      icon: Lock
    },
    {
      id: 'network',
      name: 'Network Perimeter',
      vulnerabilityScore: 62,
      status: 'vulnerable',
      threats: ['Open ports', 'Unencrypted traffic', 'No firewall rules'],
      icon: Wifi
    },
    {
      id: 'iot',
      name: 'IoT Devices',
      vulnerabilityScore: 91,
      status: 'compromised',
      threats: ['Default credentials', 'Unpatched firmware', 'No segmentation'],
      icon: Zap
    },
    {
      id: 'monitoring',
      name: 'Security Monitoring',
      vulnerabilityScore: 28,
      status: 'secure',
      threats: ['Limited coverage', 'Alert fatigue'],
      icon: Eye
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'secure': return 'text-green-500';
      case 'vulnerable': return 'text-orange-500';
      case 'compromised': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'secure': return 'bg-green-500/20 border-green-500';
      case 'vulnerable': return 'bg-orange-500/20 border-orange-500';
      case 'compromised': return 'bg-red-500/20 border-red-500';
      default: return 'bg-gray-500/20 border-gray-500';
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }}>
      {/* Top Security Status Bar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-auto"
      >
        <div className="bg-black/80 backdrop-blur-md border-2 border-red-500/50 rounded-lg px-6 py-3">
          <div className="flex items-center gap-4">
            <Shield className="w-6 h-6 text-red-500 animate-pulse" />
            <div>
              <p className="text-xs text-gray-400 font-mono">SYSTEM STATUS</p>
              <p className="text-lg font-black text-red-500">MULTIPLE BREACHES DETECTED</p>
            </div>
            <div className="ml-4 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-green-500" />
              <span className="text-green-500 font-mono text-sm">SCANNING...</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Security Zones - Left Side */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-auto space-y-3"
      >
        {securityZones.map((zone, index) => (
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            onHoverStart={() => setActiveZone(zone.id)}
            onHoverEnd={() => setActiveZone(null)}
            className={`bg-black/90 backdrop-blur-sm border-2 ${getStatusBg(zone.status)} rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform`}
          >
            <div className="flex items-center gap-3">
              <zone.icon className={`w-6 h-6 ${getStatusColor(zone.status)}`} />
              <div className="flex-1">
                <p className="text-sm font-bold text-white">{zone.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${zone.vulnerabilityScore}%` }}
                      className={`h-full ${zone.status === 'compromised' ? 'bg-red-500' : zone.status === 'vulnerable' ? 'bg-orange-500' : 'bg-green-500'}`}
                    />
                  </div>
                  <span className={`text-xs font-mono ${getStatusColor(zone.status)}`}>
                    {zone.vulnerabilityScore}%
                  </span>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {activeZone === zone.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 pt-3 border-t border-gray-700"
                >
                  <p className="text-xs text-gray-400 mb-2">VULNERABILITIES:</p>
                  {zone.threats.map((threat, i) => (
                    <div key={i} className="flex items-center gap-2 mb-1">
                      <Bug className="w-3 h-3 text-red-400" />
                      <span className="text-xs text-red-300">{threat}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>

      {/* Network Traffic Monitor - Right Side */}
      <motion.div
        initial={{ x: 300 }}
        animate={{ x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-auto"
      >
        <div className="bg-black/90 backdrop-blur-sm border-2 border-purple-500/50 rounded-lg p-4 w-80">
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-5 h-5 text-purple-500" />
            <p className="text-sm font-bold text-white">NETWORK TRAFFIC</p>
          </div>
          
          {/* Scanning progress */}
          <div className="mb-3">
            <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${scanProgress}%` }}
                className="h-full bg-purple-500"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1 font-mono">Scanning: {scanProgress}%</p>
          </div>

          {/* Traffic log */}
          <div className="space-y-2 font-mono text-xs max-h-48 overflow-hidden">
            <AnimatePresence>
              {networkTraffic.map((packet, index) => (
                <motion.div
                  key={`${packet}-${index}`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1 - (index * 0.2), y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-gray-300"
                >
                  {packet}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Exploit Path Breadcrumbs - Bottom */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-32 left-1/2 transform -translate-x-1/2 pointer-events-auto"
      >
        <div className="bg-black/80 backdrop-blur-md border-2 border-orange-500/50 rounded-lg px-6 py-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-500 animate-pulse" />
            <div className="flex items-center gap-2 font-mono text-sm">
              <span className="text-gray-400">Attack Path:</span>
              <span className="text-red-500">IoT Device</span>
              <span className="text-gray-600">→</span>
              <span className="text-orange-500">Network</span>
              <span className="text-gray-600">→</span>
              <span className="text-yellow-500">Auth</span>
              <span className="text-gray-600">→</span>
              <span className="text-green-500">Admin Panel</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
