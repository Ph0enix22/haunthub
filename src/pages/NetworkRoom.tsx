import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Network, Activity, AlertTriangle, CheckCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { networkAPI } from '../services/api';
import type { NetworkAnomaly } from '../types';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';
import NetworkVisualization from '../components/NetworkVisualization';
import ComboMultiplier from '../components/ComboMultiplier';
import StatsDashboard from '../components/StatsDashboard';

export default function NetworkRoom() {
  const navigate = useNavigate();
  const [anomaly, setAnomaly] = useState<NetworkAnomaly | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [result, setResult] = useState<{ correct: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    loadAnomaly();
  }, []);

  const loadAnomaly = async () => {
    setLoading(true);
    setResult(null);
    setSelectedAnswer(null);
    try {
      const data = await networkAPI.getAnomaly();
      setAnomaly(data);
    } catch (error) {
      console.error('Failed to load anomaly:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!anomaly || selectedAnswer === null) return;

    setTotalAttempts(prev => prev + 1);
    try {
      const response = await networkAPI.analyzeTraffic(anomaly.id, selectedAnswer);
      setResult(response);
      if (response.correct) {
        setScore(score + 15);
        setCombo(prev => prev + 1);
        setCorrectAnswers(prev => prev + 1);
      } else {
        setCombo(0);
        triggerJumpscare('exploit');
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
      setCombo(0);
      triggerJumpscare('critical');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <Network className="w-16 h-16 text-haunted-green" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      {/* Jumpscare System */}
      <Jumpscare {...jumpscareState} />
      
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={() => navigate('/mansion')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Mansion
          </button>
          <div className="text-2xl font-bold text-haunted-green">
            Score: {score}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-900 rounded-lg p-8 box-glow"
        >
          <div className="flex items-center gap-3 mb-6">
            <Network className="w-8 h-8 text-haunted-green" />
            <h1 className="text-3xl font-bold text-haunted-purple">Network Chamber</h1>
          </div>

          {/* Stats Dashboard */}
          <div className="mb-6">
            <StatsDashboard
              score={score}
              accuracy={totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 0}
              streak={combo}
              totalAttempts={totalAttempts}
              correctAnswers={correctAnswers}
            />
          </div>

          {/* Combo Multiplier */}
          <ComboMultiplier combo={combo} show={combo >= 2} />

          {anomaly && (
            <div className="space-y-6">
              {/* Network Visualization */}
              <NetworkVisualization
                sourceIP={anomaly.sourceIP}
                destinationIP={anomaly.destinationIP}
                protocol={anomaly.protocol}
                isAnomaly={anomaly.isAnomaly}
                severity={anomaly.severity}
              />

              <div className="bg-gray-800 p-6 rounded-lg font-mono text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-400">Timestamp:</span>
                    <div className="text-white">{new Date(anomaly.timestamp).toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Protocol:</span>
                    <div className="text-white">{anomaly.protocol}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Source IP:</span>
                    <div className="text-haunted-orange">{anomaly.sourceIP}</div>
                  </div>
                  <div>
                    <span className="text-gray-400">Destination IP:</span>
                    <div className="text-haunted-green">{anomaly.destinationIP}</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <span className="text-gray-400">Description:</span>
                  <p className="text-gray-300 mt-2">{anomaly.description}</p>
                </div>
                {anomaly.severity && (
                  <div className="mt-4">
                    <span className="text-gray-400">Severity:</span>
                    <span className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold ${
                      anomaly.severity === 'high' ? 'bg-red-900 text-red-200' :
                      anomaly.severity === 'medium' ? 'bg-yellow-900 text-yellow-200' :
                      'bg-blue-900 text-blue-200'
                    }`}>
                      {anomaly.severity.toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {!result && (
                <div className="space-y-4">
                  <p className="text-lg text-center text-gray-300">
                    Is this network traffic anomalous?
                  </p>
                  <div className="flex gap-4 justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedAnswer(true)}
                      className={`px-8 py-4 rounded-lg font-semibold transition-all ${
                        selectedAnswer === true
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      <AlertTriangle className="inline-block mr-2" />
                      Anomalous
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedAnswer(false)}
                      className={`px-8 py-4 rounded-lg font-semibold transition-all ${
                        selectedAnswer === false
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      <Activity className="inline-block mr-2" />
                      Normal
                    </motion.button>
                  </div>
                  <div className="text-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSubmit}
                      disabled={selectedAnswer === null}
                      className="px-12 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Analysis
                    </motion.button>
                  </div>
                </div>
              )}

              {result && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-lg ${
                    result.correct ? 'bg-green-900/50' : 'bg-red-900/50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    {result.correct ? (
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    ) : (
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                    )}
                    <h3 className="text-2xl font-bold">
                      {result.correct ? 'Correct Analysis!' : 'Incorrect'}
                    </h3>
                  </div>
                  <p className="text-gray-300">{result.message}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={loadAnomaly}
                    className="mt-6 px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
                  >
                    Next Challenge
                  </motion.button>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>

      <HelpChatbot currentRoom="network" currentLevel={score} />
    </div>
  );
}
