import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Shield, AlertTriangle, CheckCircle, Copy, RefreshCw, ArrowLeft, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { passwordAPI } from '../services/api';
import type { PasswordAnalysis, PasswordChallenge } from '../types';
import HorrorEffects from '../components/HorrorEffects';
import { useHorrorTrigger } from '../hooks/useHorrorTrigger';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';
import PasswordCrackingSimulator from '../components/PasswordCrackingSimulator';

export default function PasswordRoom() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'analyze' | 'challenge'>('analyze');
  const [password, setPassword] = useState('');
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);
  const [challenge, setChallenge] = useState<PasswordChallenge | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const { trigger, message, triggerHorror, clearHorror } = useHorrorTrigger();
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    if (mode === 'challenge') {
      loadChallenge();
    }
  }, [mode]);

  const loadChallenge = async () => {
    setLoading(true);
    setResult(null);
    setSelectedAnswer(null);
    try {
      const data = await passwordAPI.getChallenge();
      setChallenge(data);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!password) return;
    
    setLoading(true);
    try {
      const data = await passwordAPI.analyze(password);
      setAnalysis(data);
      
      // Trigger horror if password is weak
      if (data.strength === 'weak') {
        triggerHorror('breach', '🚨 WEAK PASSWORD! Your account is vulnerable to attacks!');
      } else if (data.strength === 'medium') {
        triggerHorror('warning', '⚠️ Password could be stronger! Hackers are watching...');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      triggerHorror('error', '💀 Analysis failed! System compromised!');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await passwordAPI.generate(16);
      setGeneratedPassword(data.password);
      setPassword(data.password);
      setAnalysis(data.analysis);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitChallenge = async () => {
    if (!challenge || selectedAnswer === null) return;

    try {
      const response = await passwordAPI.submitAnswer(challenge.id, selectedAnswer);
      setResult(response);
      if (response.correct) {
        setScore(score + 12);
      } else {
        // Trigger GHOST JUMPSCARE on wrong answer
        triggerJumpscare('breach');
        triggerHorror('breach', '🔓 WRONG! The password vault has been breached!');
      }
    } catch (error) {
      console.error('Failed to submit:', error);
      triggerJumpscare('critical');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPassword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStrengthColor = (strength: string) => {
    switch (strength) {
      case 'very weak': return 'text-red-500';
      case 'weak': return 'text-orange-500';
      case 'medium': return 'text-yellow-500';
      case 'strong': return 'text-green-500';
      case 'very strong': return 'text-emerald-500';
      default: return 'text-gray-500';
    }
  };

  const getStrengthBg = (strength: string) => {
    switch (strength) {
      case 'very weak': return 'bg-red-900/50';
      case 'weak': return 'bg-orange-900/50';
      case 'medium': return 'bg-yellow-900/50';
      case 'strong': return 'bg-green-900/50';
      case 'very strong': return 'bg-emerald-900/50';
      default: return 'bg-gray-900/50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      {/* GHOST JUMPSCARE System */}
      <Jumpscare {...jumpscareState} />
      
      {/* Horror Effects - Only shows on errors/weak passwords */}
      <HorrorEffects trigger={trigger} message={message} onComplete={clearHorror} />
      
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
            <Lock className="w-8 h-8 text-haunted-purple" />
            <h1 className="text-3xl font-bold text-haunted-purple">Password Vault</h1>
          </div>

          {/* Mode Selector */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setMode('analyze')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'analyze'
                  ? 'bg-haunted-purple text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <Shield className="inline-block w-5 h-5 mr-2" />
              Analyze Password
            </button>
            <button
              onClick={() => setMode('challenge')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'challenge'
                  ? 'bg-haunted-purple text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              <AlertTriangle className="inline-block w-5 h-5 mr-2" />
              Challenge Mode
            </button>
          </div>

          {/* Analyze Mode */}
          {mode === 'analyze' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Enter a password to analyze:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-haunted-purple transition-colors font-mono"
                    placeholder="Enter password..."
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAnalyze}
                    disabled={!password || loading}
                    className="px-6 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Analyze
                  </motion.button>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleGenerate}
                  disabled={loading}
                  className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <RefreshCw className="inline-block w-4 h-4 mr-2" />
                  Generate Strong Password
                </motion.button>
                {generatedPassword && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <Copy className="inline-block w-4 h-4 mr-2" />
                    {copied ? 'Copied!' : 'Copy'}
                  </motion.button>
                )}
              </div>

              {analysis && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-6 rounded-lg space-y-4 ${getStrengthBg(analysis.strength)}`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">Analysis Results</h3>
                    <div className={`text-2xl font-bold ${getStrengthColor(analysis.strength)}`}>
                      {analysis.strength.toUpperCase()}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-gray-400 text-sm">Score</div>
                      <div className="text-2xl font-bold text-white">{analysis.score}/100</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Length</div>
                      <div className="text-2xl font-bold text-white">{analysis.length} chars</div>
                    </div>
                    <div>
                      <div className="text-gray-400 text-sm">Crack Time</div>
                      <div className="text-2xl font-bold text-white">{analysis.crackTime}</div>
                    </div>
                  </div>

                  {analysis.issues.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                        <XCircle className="w-5 h-5" />
                        Issues Found:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        {analysis.issues.map((issue, idx) => (
                          <li key={idx}>{issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {analysis.suggestions.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-blue-400 mb-2 flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Suggestions:
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        {analysis.suggestions.map((suggestion, idx) => (
                          <li key={idx}>{suggestion}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Password Cracking Simulator */}
              {analysis && (
                <div className="mt-6">
                  <PasswordCrackingSimulator
                    password={password}
                    strength={analysis.strength}
                    crackTime={analysis.crackTime}
                    onComplete={() => {
                      setScore(score + 5);
                    }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Challenge Mode */}
          {mode === 'challenge' && challenge && !result && (
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Is this password weak or strong?</h3>
                <div className="bg-gray-900 p-4 rounded-lg font-mono text-2xl text-center mb-6 text-haunted-orange">
                  {challenge.password}
                </div>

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
                    Weak Password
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
                    <Shield className="inline-block mr-2" />
                    Strong Password
                  </motion.button>
                </div>

                <div className="text-center mt-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitChallenge}
                    disabled={selectedAnswer === null}
                    className="px-12 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Submit Answer
                  </motion.button>
                </div>
              </div>
            </div>
          )}

          {/* Challenge Result */}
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
                  <XCircle className="w-8 h-8 text-red-400" />
                )}
                <h3 className="text-2xl font-bold">
                  {result.correct ? 'Correct!' : 'Incorrect'}
                </h3>
              </div>
              <p className="text-gray-300 mb-2">{result.message}</p>
              <p className="text-gray-400 text-sm mb-2">
                <strong>Answer:</strong> {result.actualAnswer}
              </p>
              <p className="text-gray-400 text-sm">
                <strong>Reason:</strong> {result.reason}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={loadChallenge}
                className="mt-6 px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
              >
                Next Challenge
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>

      <HelpChatbot currentRoom="password" currentLevel={score} />
    </div>
  );
}
