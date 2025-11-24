// Example: How to integrate Professional Jumpscare System into a room
// This shows the PhishingRoom with the new horror mechanics

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Shield, AlertTriangle, Eye } from 'lucide-react';
import { 
  ProfessionalJumpscare, 
  useProfessionalJumpscare,
  SecurityCameraSystem,
  ThreatHuntingMode
} from '../components/ProfessionalJumpscareSystem';

export function PhishingRoomExample() {
  const { jumpscareState, triggerJumpscare, anxietyMetrics, updateAnxietyMetrics } = useProfessionalJumpscare();
  const [currentEmail, setCurrentEmail] = useState(null);
  const [score, setScore] = useState(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [showSurveillance, setShowSurveillance] = useState(false);
  const [showThreatHunting, setShowThreatHunting] = useState(false);

  // Track user anxiety for optimal jumpscare timing
  useEffect(() => {
    const anxietyTimer = setInterval(() => {
      updateAnxietyMetrics({
        timeSinceLastCheck: Date.now()
      });
    }, 1000);

    return () => clearInterval(anxietyTimer);
  }, [updateAnxietyMetrics]);

  const handleEmailClick = (email: any, isPhishing: boolean) => {
    const userClickedPhishing = email.isPhishing;
    
    if (userClickedPhishing && !isPhishing) {
      // User clicked a phishing email thinking it was safe - JUMPSCARE!
      triggerJumpscare('suspicious_email', {
        cveNumber: 'CAPEC-98',
        attackVector: `Clicked malicious link in email from "${email.sender}"`,
        mitigation: 'Always verify sender email address, hover over links before clicking, enable 2FA'
      });
      
      setScore(prev => Math.max(0, prev - 10));
      setConsecutiveCorrect(0);
    } else if (!userClickedPhishing && isPhishing) {
      // User correctly identified phishing
      setScore(prev => prev + 10);
      setConsecutiveCorrect(prev => prev + 1);
      
      // Unlock surveillance mode after 5 correct
      if (consecutiveCorrect === 4) {
        setShowSurveillance(true);
      }
      
      // Unlock threat hunting after 10 correct
      if (consecutiveCorrect === 9) {
        setShowThreatHunting(true);
      }
    } else if (userClickedPhishing && isPhishing) {
      // User clicked phishing email correctly identifying it
      setScore(prev => prev + 5);
    } else {
      // User marked safe email as phishing - minor penalty
      setScore(prev => Math.max(0, prev - 5));
      setConsecutiveCorrect(0);
    }
    
    // Load next email
    loadNextEmail();
  };

  const loadNextEmail = () => {
    // Fetch next email from API
    // Implementation depends on your backend
  };

  // Random ambient jumpscares based on anxiety metrics
  useEffect(() => {
    const checkForAmbientJumpscare = () => {
      const timeSinceLastCheck = Date.now() - anxietyMetrics.timeSinceLastCheck;
      
      // If user hasn't interacted in 30+ seconds, random jumpscare
      if (timeSinceLastCheck > 30000 && Math.random() > 0.9) {
        const ambientTypes = ['xss_attack', 'csrf_token_missing', 'unsecured_api'];
        const randomType = ambientTypes[Math.floor(Math.random() * ambientTypes.length)];
        triggerJumpscare(randomType as any);
      }
    };

    const ambientTimer = setInterval(checkForAmbientJumpscare, 10000);
    return () => clearInterval(ambientTimer);
  }, [anxietyMetrics, triggerJumpscare]);

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      {/* Professional Jumpscare System */}
      <ProfessionalJumpscare {...jumpscareState} />
      
      {/* FNAF-Style Surveillance (unlocked after 5 correct) */}
      {showSurveillance && (
        <SecurityCameraSystem 
          onThreatDetected={(type) => {
            triggerJumpscare(type, {
              attackVector: 'Threat detected on security camera - failed to monitor properly',
              mitigation: 'Maintain constant surveillance of all network zones'
            });
          }} 
        />
      )}
      
      {/* Phasmophobia-Style Threat Hunting (unlocked after 10 correct) */}
      {showThreatHunting && (
        <ThreatHuntingMode 
          onEvidenceFound={(evidence) => {
            console.log('Evidence collected:', evidence);
            // Trigger jumpscare if threat gets too close
          }} 
        />
      )}

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Mail className="w-12 h-12 text-purple-500" />
            <div>
              <h1 className="text-4xl font-black text-white">Phishing Detection</h1>
              <p className="text-gray-400">Identify malicious emails before they compromise you</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-3xl font-bold text-purple-500">{score} pts</div>
            <div className="text-sm text-gray-400">Streak: {consecutiveCorrect}</div>
          </div>
        </div>
      </div>

      {/* Email Display */}
      <div className="max-w-4xl mx-auto">
        {currentEmail ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 border-2 border-purple-500 rounded-lg p-8 shadow-2xl"
          >
            {/* Email content here */}
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-2">From:</div>
              <div className="text-white font-mono">{currentEmail.sender}</div>
            </div>
            
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-2">Subject:</div>
              <div className="text-white font-bold">{currentEmail.subject}</div>
            </div>
            
            <div className="mb-8">
              <div className="text-sm text-gray-400 mb-2">Body:</div>
              <div className="text-white whitespace-pre-wrap">{currentEmail.body}</div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEmailClick(currentEmail, false)}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2"
              >
                <Shield className="w-6 h-6" />
                Safe - Open Email
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEmailClick(currentEmail, true)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2"
              >
                <AlertTriangle className="w-6 h-6" />
                Phishing - Report
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <div className="text-center text-gray-400">
            Loading email...
          </div>
        )}
      </div>

      {/* Hints Section */}
      <div className="max-w-4xl mx-auto mt-8">
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-6 h-6 text-yellow-500" />
            <h3 className="text-xl font-bold text-white">Look for these red flags:</h3>
          </div>
          <ul className="space-y-2 text-gray-300">
            <li>• Suspicious sender email addresses (typos, unusual domains)</li>
            <li>• Urgent language creating false sense of emergency</li>
            <li>• Requests for sensitive information (passwords, SSN, credit cards)</li>
            <li>• Mismatched or suspicious links (hover to preview)</li>
            <li>• Poor grammar and spelling errors</li>
            <li>• Unexpected attachments</li>
          </ul>
        </div>
      </div>

      {/* Warning about surveillance mode */}
      {!showSurveillance && consecutiveCorrect >= 3 && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-yellow-900 border-2 border-yellow-500 rounded-lg p-4 text-yellow-500 font-mono"
        >
          {5 - consecutiveCorrect} more correct to unlock SURVEILLANCE MODE
        </motion.div>
      )}
    </div>
  );
}

// Additional example: Trigger jumpscare on specific security mistakes
export function PasswordRoomExample() {
  const { jumpscareState, triggerJumpscare } = useProfessionalJumpscare();
  const [password, setPassword] = useState('');

  const checkPassword = (pwd: string) => {
    // Weak password detection
    if (pwd.length < 8) {
      triggerJumpscare('weak_password', {
        cveNumber: 'CWE-521',
        attackVector: 'Password too short - crackable in seconds via brute force',
        mitigation: 'Use minimum 16 characters with mixed case, numbers, and symbols'
      });
      return;
    }
    
    if (!/[A-Z]/.test(pwd) || !/[a-z]/.test(pwd) || !/[0-9]/.test(pwd)) {
      triggerJumpscare('weak_password', {
        cveNumber: 'CWE-521',
        attackVector: 'Password lacks complexity - vulnerable to dictionary attacks',
        mitigation: 'Include uppercase, lowercase, numbers, and special characters'
      });
      return;
    }
    
    // Common passwords
    const commonPasswords = ['password', '123456', 'qwerty', 'admin'];
    if (commonPasswords.some(common => pwd.toLowerCase().includes(common))) {
      triggerJumpscare('weak_password', {
        cveNumber: 'CWE-521',
        attackVector: 'Common password detected - appears in breach databases',
        mitigation: 'Never use common words or patterns - use a password manager'
      });
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <ProfessionalJumpscare {...jumpscareState} />
      
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-black text-white mb-8">Password Security</h1>
        
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => checkPassword(password)}
          className="w-full bg-gray-800 border-2 border-purple-500 rounded-lg p-4 text-white font-mono text-xl"
          placeholder="Enter a secure password..."
        />
      </div>
    </div>
  );
}
