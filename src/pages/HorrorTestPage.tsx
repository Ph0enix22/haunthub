import { useState } from 'react';
import { motion } from 'framer-motion';
import { ProfessionalJumpscare, useProfessionalJumpscare, JumpscareTrigger } from '../components/ProfessionalJumpscareSystem';

export function HorrorTestPage() {
  const { jumpscareState, triggerJumpscare } = useProfessionalJumpscare();
  const [lastTriggered, setLastTriggered] = useState<string>('None');

  const triggers: { type: JumpscareTrigger; label: string; color: string }[] = [
    { type: 'weak_password', label: 'Weak Password', color: 'bg-green-600 hover:bg-green-700' },
    { type: 'firewall_disabled', label: 'Ransomware', color: 'bg-red-600 hover:bg-red-700' },
    { type: 'suspicious_email', label: 'Phishing', color: 'bg-blue-600 hover:bg-blue-700' },
    { type: 'unpatched_vulnerability', label: 'Zero-Day', color: 'bg-yellow-600 hover:bg-yellow-700' },
    { type: 'unsecured_api', label: 'SQL Injection', color: 'bg-green-600 hover:bg-green-700' },
    { type: 'exposed_wallet', label: 'Cryptojacker', color: 'bg-yellow-600 hover:bg-yellow-700' },
    { type: 'admin_privileges', label: 'Privilege Escalation', color: 'bg-red-600 hover:bg-red-700' },
    { type: 'xss_attack', label: 'XSS Attack', color: 'bg-gray-600 hover:bg-gray-700' },
    { type: 'csrf_token_missing', label: 'DDoS Flood', color: 'bg-purple-600 hover:bg-purple-700' },
  ];

  const handleTrigger = (type: JumpscareTrigger, label: string) => {
    triggerJumpscare(type);
    setLastTriggered(label);
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      {/* The Professional Jumpscare System */}
      <ProfessionalJumpscare {...jumpscareState} />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black text-white mb-4">
            🎃 Horror System Test
          </h1>
          <p className="text-2xl text-gray-400 mb-2">
            Professional Cybersecurity Jumpscares
          </p>
          <p className="text-lg text-purple-500 font-mono">
            NO EMOJIS • PURE HORROR • MAXIMUM EDUCATION
          </p>
        </div>

        {/* Status */}
        <div className="bg-gray-800 border-2 border-purple-500 rounded-lg p-6 mb-8">
          <div className="text-center">
            <div className="text-gray-400 mb-2">Last Triggered:</div>
            <div className="text-3xl font-bold text-purple-500">{lastTriggered}</div>
          </div>
        </div>

        {/* Test Buttons */}
        <div className="bg-gray-800 border-2 border-green-500 rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-500 mb-6 text-center">
            Click to Test Each Jumpscare
          </h2>
          
          <div className="grid grid-cols-3 gap-4">
            {triggers.map(({ type, label, color }) => (
              <motion.button
                key={type}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTrigger(type, label)}
                className={`${color} text-white font-bold py-6 px-4 rounded-lg shadow-lg transition-all`}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Custom CVE Test */}
        <div className="bg-gray-800 border-2 border-yellow-500 rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-yellow-500 mb-6 text-center">
            Test Custom CVE Information
          </h2>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              triggerJumpscare('unpatched_vulnerability', {
                cveNumber: 'CVE-2024-TEST-12345',
                attackVector: 'This is a custom test attack vector with detailed information about the exploit',
                mitigation: 'This is a custom mitigation strategy: Update to version 2.1.5, apply security patch, restart services'
              });
              setLastTriggered('Custom CVE Test');
            }}
            className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-6 px-6 rounded-lg shadow-lg"
          >
            Trigger with Custom CVE Info
          </motion.button>
        </div>

        {/* Instructions */}
        <div className="bg-gray-800 border-2 border-blue-500 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-blue-500 mb-6 text-center">
            What to Expect
          </h2>
          
          <div className="space-y-4 text-white">
            <div className="flex items-start gap-3">
              <div className="text-2xl">1️⃣</div>
              <div>
                <div className="font-bold text-xl mb-1">Full-Screen Horror Entity</div>
                <div className="text-gray-400">Each trigger shows a different cybersecurity-themed horror entity (NO EMOJIS - pure CSS/SVG art)</div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="text-2xl">2️⃣</div>
              <div>
                <div className="font-bold text-xl mb-1">Game-Quality Effects</div>
                <div className="text-gray-400">Static overlay, scan lines, chromatic aberration, camera shake, emergency lighting</div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="text-2xl">3️⃣</div>
              <div>
                <div className="font-bold text-xl mb-1">Educational Content</div>
                <div className="text-gray-400">After 2 seconds of horror, see CVE number, attack vector, and mitigation strategy</div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="text-2xl">4️⃣</div>
              <div>
                <div className="font-bold text-xl mb-1">Cooldown System</div>
                <div className="text-gray-400">10 second minimum between jumpscares to prevent overwhelming users</div>
              </div>
            </div>
          </div>
        </div>

        {/* Warning */}
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-8 bg-red-900 border-2 border-red-500 rounded-lg p-6 text-center"
        >
          <div className="text-red-500 font-bold text-xl mb-2">⚠️ WARNING ⚠️</div>
          <div className="text-white">
            These jumpscares are GENUINELY SCARY. They will fill your entire screen with horror entities.
            <br />
            Prepare yourself before clicking!
          </div>
        </motion.div>
      </div>
    </div>
  );
}
