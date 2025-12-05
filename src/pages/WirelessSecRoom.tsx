import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, ArrowLeft, Shield, Radio, AlertTriangle, CheckCircle, XCircle, Ghost, Award, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { wirelessAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface AccessPoint {
  id: number;
  ssid: string;
  encryption: string;
  signal: number;
  isRogue: boolean;
  isMalicious: boolean;
  channel: number;
  mac: string;
  threat: string;
  threatDescription: string;
  cve: string;
  x: number;
  y: number;
}

interface Challenge {
  level: number;
  accessPoints: AccessPoint[];
  totalRogues: number;
  timeLimit: number;
  hints: string[];
}

export default function WirelessSecRoom() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [scanning, setScanning] = useState(false);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [accessPoints, setAccessPoints] = useState<AccessPoint[]>([]);
  const [selectedAP, setSelectedAP] = useState<AccessPoint | null>(null);
  const [foundRogues, setFoundRogues] = useState(0);
  const [result, setResult] = useState<any>(null);
  const [showHints, setShowHints] = useState(false);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    loadChallenge();
  }, [level]);

  const loadChallenge = async () => {
    setScanning(true);
    setResult(null);
    setFoundRogues(0);
    try {
      const data = await wirelessAPI.getChallenge(level);
      setChallenge(data);
      setAccessPoints(data.accessPoints);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setScanning(false);
    }
  };

  const scanNetwork = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
    }, 2000);
  };

  const identifyRogue = async () => {
    if (!selectedAP || !challenge) return;
    
    try {
      const data = await wirelessAPI.submitAnswer(selectedAP.id, true, level);
      
      if (data.correct) {
        setScore(score + data.points);
        setFoundRogues(foundRogues + 1);
        setAccessPoints(accessPoints.filter(ap => ap.id !== selectedAP.id));
        setSelectedAP(null);
        
        // Check if level complete
        if (foundRogues + 1 >= challenge.totalRogues) {
          setResult({
            success: true,
            message: `Level ${level} Complete!`,
            points: data.points * 2
          });
          setTimeout(() => {
            setLevel(level + 1);
            setResult(null);
          }, 3000);
        }
      } else {
        setScore(Math.max(0, score - 25));
        triggerJumpscare('breach');
        setResult({
          success: false,
          message: 'That was a legitimate access point!',
          points: -25
        });
        setTimeout(() => setResult(null), 2000);
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8 relative overflow-hidden">
      <Jumpscare {...jumpscareState} />
      
      {/* Spooky background */}
      <div className="absolute inset-0 opacity-5">
        <motion.div
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: 'reverse' }}
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle, #8B5CF6 2px, transparent 2px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Wifi className="w-12 h-12 text-haunted-purple" />
            <div>
              <h1 className="text-4xl font-bold text-haunted-purple">Wireless Security Hunt</h1>
              <p className="text-gray-400">Find and eliminate rogue access points</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm text-gray-400">Level</div>
              <div className="text-2xl font-bold text-haunted-orange">{level}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Score</div>
              <div className="text-2xl font-bold text-haunted-green flex items-center gap-2">
                <Award className="w-6 h-6" />
                {score}
              </div>
            </div>
            <button
              onClick={() => navigate('/mansion')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
          </div>
        </div>

        {/* Progress */}
        {challenge && (
          <div className="bg-gray-900 rounded-lg p-4 mb-6 box-glow">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-300">Rogues Found: {foundRogues} / {challenge.totalRogues}</span>
              <button
                onClick={() => setShowHints(!showHints)}
                className="text-sm text-haunted-purple hover:text-haunted-orange transition-colors"
              >
                {showHints ? 'Hide' : 'Show'} Hints
              </button>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-haunted-purple to-haunted-orange"
                initial={{ width: 0 }}
                animate={{ width: `${(foundRogues / challenge.totalRogues) * 100}%` }}
              />
            </div>
            
            <AnimatePresence>
              {showHints && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 space-y-2"
                >
                  {challenge.hints.map((hint, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                      <Zap className="w-4 h-4 text-haunted-orange mt-0.5 flex-shrink-0" />
                      <span>{hint}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          {/* Access Points List */}
          <div className="bg-gray-900 border-2 border-haunted-purple rounded-lg p-6 box-glow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">Access Points</h2>
              <button
                onClick={scanNetwork}
                disabled={scanning}
                className="flex items-center gap-2 px-4 py-2 bg-haunted-purple hover:bg-opacity-80 disabled:bg-gray-600 text-white rounded-lg transition-all"
              >
                <Radio className={`w-5 h-5 ${scanning ? 'animate-spin' : ''}`} />
                {scanning ? 'Scanning...' : 'Rescan'}
              </button>
            </div>
            
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              <AnimatePresence>
                {accessPoints.map((ap) => (
                  <motion.button
                    key={ap.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onClick={() => setSelectedAP(ap)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      selectedAP?.id === ap.id
                        ? 'bg-haunted-purple border-2 border-haunted-orange'
                        : 'bg-gray-800 hover:bg-gray-700 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-bold text-white flex items-center gap-2">
                          {ap.ssid}
                          {ap.encryption === 'Open' && (
                            <AlertTriangle className="w-4 h-4 text-red-500" />
                          )}
                          {ap.encryption === 'WEP' && (
                            <AlertTriangle className="w-4 h-4 text-orange-500" />
                          )}
                        </div>
                        <div className="text-sm text-gray-400 flex items-center gap-2">
                          <span>{ap.encryption}</span>
                          <span>•</span>
                          <span>Ch {ap.channel}</span>
                        </div>
                        <div className="text-xs text-gray-500 font-mono">{ap.mac}</div>
                      </div>
                      <div className="text-right">
                        <Wifi className={`w-6 h-6 ${
                          ap.signal > 80 ? 'text-green-500' :
                          ap.signal > 60 ? 'text-yellow-500' :
                          'text-red-500'
                        }`} />
                        <div className="text-xs text-gray-400">{ap.signal}%</div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
              
              {accessPoints.length === 0 && !scanning && (
                <div className="text-center text-gray-500 py-12">
                  <Ghost className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <div className="text-xl">All rogues eliminated!</div>
                </div>
              )}
            </div>
          </div>

          {/* Analysis Panel */}
          <div className="bg-gray-900 border-2 border-haunted-orange rounded-lg p-6 box-glow">
            <h2 className="text-2xl font-bold text-white mb-4">Security Analysis</h2>
            
            {selectedAP ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-gray-800 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-1">Network Name (SSID)</div>
                  <div className="text-xl font-bold text-white">{selectedAP.ssid}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Encryption</div>
                    <div className={`text-lg font-semibold ${
                      selectedAP.encryption === 'WPA3' ? 'text-green-500' :
                      selectedAP.encryption === 'WPA2' ? 'text-yellow-500' :
                      'text-red-500'
                    }`}>
                      {selectedAP.encryption}
                    </div>
                  </div>
                  
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Signal</div>
                    <div className="text-lg font-semibold text-white">{selectedAP.signal}%</div>
                  </div>
                  
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Channel</div>
                    <div className="text-lg font-semibold text-white">{selectedAP.channel}</div>
                  </div>
                  
                  <div className="bg-gray-800 p-4 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">MAC Address</div>
                    <div className="text-xs font-mono text-white">{selectedAP.mac}</div>
                  </div>
                </div>

                {selectedAP.threat && (
                  <div className="bg-red-900/20 border border-red-500 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-red-500 font-semibold">{selectedAP.threat}</div>
                        <div className="text-sm text-gray-300 mt-1">{selectedAP.threatDescription}</div>
                        {selectedAP.cve && (
                          <div className="text-xs text-gray-400 mt-2">CVE: {selectedAP.cve}</div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={identifyRogue}
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Shield className="w-5 h-5" />
                  Flag as Rogue AP
                </motion.button>

                <div className="bg-blue-900/20 border border-blue-500 p-3 rounded-lg">
                  <div className="text-xs text-gray-300">
                    <strong className="text-blue-400">Tip:</strong> Look for weak encryption (WEP/Open), 
                    duplicate SSIDs, unusual channels, or suspicious signal patterns.
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="text-center text-gray-500 py-20">
                <Wifi className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <div className="text-xl">Select an access point to analyze</div>
              </div>
            )}
          </div>
        </div>

        {/* Result Toast */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className={`fixed bottom-8 right-8 p-6 rounded-lg shadow-lg ${
                result.success ? 'bg-green-900 border-2 border-green-500' : 'bg-red-900 border-2 border-red-500'
              }`}
            >
              <div className="flex items-center gap-3">
                {result.success ? (
                  <CheckCircle className="w-8 h-8 text-green-500" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-500" />
                )}
                <div>
                  <div className="text-white font-bold">{result.message}</div>
                  <div className={`text-sm ${result.success ? 'text-green-300' : 'text-red-300'}`}>
                    {result.success ? `+${result.points}` : result.points} points
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <HelpChatbot currentRoom="wireless" currentLevel={level} />
    </div>
  );
}
