import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Key, CheckCircle, XCircle, ArrowLeft, Lightbulb, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cryptoAPI } from '../services/api';
import type { CryptoChallenge, ConceptQuestion } from '../types';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

export default function CryptoRoom() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'decrypt' | 'concept'>('decrypt');
  const [challenge, setChallenge] = useState<CryptoChallenge | null>(null);
  const [question, setQuestion] = useState<ConceptQuestion | null>(null);
  const [answer, setAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    if (mode === 'decrypt') {
      loadDecryptChallenge();
    } else {
      loadConceptQuestion();
    }
  }, [mode, difficulty]);

  const loadDecryptChallenge = async () => {
    setLoading(true);
    setResult(null);
    setAnswer('');
    setShowHint(false);
    try {
      const data = await cryptoAPI.getDecryptChallenge(difficulty);
      setChallenge(data);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadConceptQuestion = async () => {
    setLoading(true);
    setResult(null);
    setSelectedOption(null);
    try {
      const data = await cryptoAPI.getConceptQuestion(difficulty);
      setQuestion(data);
    } catch (error) {
      console.error('Failed to load question:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitDecryption = async () => {
    if (!challenge || !answer.trim()) return;

    try {
      const response = await cryptoAPI.submitDecryption(challenge.id, answer);
      setResult(response);
      if (response.correct) {
        setScore(score + 18);
      } else {
        triggerJumpscare('breach');
      }
    } catch (error) {
      console.error('Failed to submit:', error);
      triggerJumpscare('critical');
    }
  };

  const handleSubmitConcept = async () => {
    if (!question || !selectedOption) return;

    try {
      const response = await cryptoAPI.submitConcept(question.id, selectedOption);
      setResult(response);
      if (response.correct) {
        setScore(score + 15);
      } else {
        triggerJumpscare('breach');
      }
    } catch (error) {
      console.error('Failed to submit:', error);
      triggerJumpscare('critical');
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'hard': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <Key className="w-16 h-16 text-haunted-purple" />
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
            <Key className="w-8 h-8 text-haunted-purple" />
            <h1 className="text-3xl font-bold text-haunted-purple">Cryptography Chamber</h1>
          </div>

          {/* Mode and Difficulty Selector */}
          <div className="space-y-4 mb-8">
            <div className="flex gap-4">
              <button
                onClick={() => setMode('decrypt')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  mode === 'decrypt'
                    ? 'bg-haunted-purple text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                <Key className="inline-block w-5 h-5 mr-2" />
                Decrypt Messages
              </button>
              <button
                onClick={() => setMode('concept')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  mode === 'concept'
                    ? 'bg-haunted-purple text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                <BookOpen className="inline-block w-5 h-5 mr-2" />
                Crypto Concepts
              </button>
            </div>

            <div className="flex gap-2">
              {(['easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDifficulty(diff)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    difficulty === diff
                      ? 'bg-haunted-orange text-white'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Decrypt Mode */}
          {mode === 'decrypt' && challenge && !result && (
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Decrypt this message:</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(challenge.difficulty)}`}>
                    {challenge.difficulty.toUpperCase()}
                  </span>
                </div>

                <div className="bg-gray-900 p-4 rounded-lg">
                  <div className="text-sm text-gray-400 mb-2">Ciphertext:</div>
                  <div className="font-mono text-lg text-haunted-orange break-all">
                    {challenge.ciphertext}
                  </div>
                </div>

                <div className="text-sm text-gray-400">
                  <strong>Type:</strong> {challenge.type}
                </div>

                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-blue-900/30 border border-blue-500 p-4 rounded-lg"
                  >
                    <div className="flex items-start gap-2">
                      <Lightbulb className="w-5 h-5 text-blue-400 mt-0.5" />
                      <div>
                        <div className="font-semibold text-blue-400 mb-1">Hint:</div>
                        <div className="text-gray-300">{challenge.hint}</div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Your decrypted message:
                  </label>
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-haunted-purple transition-colors"
                    placeholder="Enter the plaintext..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSubmitDecryption()}
                  />
                </div>

                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitDecryption}
                    disabled={!answer.trim()}
                    className="px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Submit Answer
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowHint(!showHint)}
                    className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <Lightbulb className="inline-block w-4 h-4 mr-2" />
                    {showHint ? 'Hide' : 'Show'} Hint
                  </motion.button>
                </div>
              </div>
            </div>
          )}

          {/* Concept Mode */}
          {mode === 'concept' && question && !result && (
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Cryptography Concept:</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(question.difficulty)}`}>
                    {question.difficulty.toUpperCase()}
                  </span>
                </div>

                <div className="text-lg text-gray-300 mb-4">
                  {question.question}
                </div>

                <div className="space-y-3">
                  {question.options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full p-4 rounded-lg text-left transition-all ${
                        selectedOption === option
                          ? 'bg-haunted-purple text-white'
                          : 'bg-gray-900 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {option}
                    </motion.button>
                  ))}
                </div>

                <div className="text-center pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSubmitConcept}
                    disabled={!selectedOption}
                    className="px-12 py-3 bg-haunted-purple text-white rounded-lg font-semibold disabled:opacity-50"
                  >
                    Submit Answer
                  </motion.button>
                </div>
              </div>
            </div>
          )}

          {/* Result */}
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
              <p className="text-gray-300 mb-3">{result.message}</p>
              
              {result.correctAnswer && (
                <div className="bg-gray-800 p-4 rounded-lg mb-3">
                  <div className="text-gray-400 text-sm mb-1">Correct Answer:</div>
                  <div className="text-white font-semibold">{result.correctAnswer}</div>
                </div>
              )}

              <div className="bg-gray-800 p-4 rounded-lg">
                <div className="text-gray-400 text-sm mb-1">Explanation:</div>
                <div className="text-gray-300">{result.explanation}</div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={mode === 'decrypt' ? loadDecryptChallenge : loadConceptQuestion}
                className="mt-6 px-8 py-3 bg-haunted-purple text-white rounded-lg font-semibold"
              >
                Next Challenge
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>

      <HelpChatbot currentRoom="crypto" currentLevel={score} />
    </div>
  );
}
