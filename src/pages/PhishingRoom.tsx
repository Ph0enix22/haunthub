import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, AlertTriangle, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { phishingAPI } from '../services/api';
import type { PhishingEmail } from '../types';
import HorrorEffects from '../components/HorrorEffects';
import { useHorrorTrigger } from '../hooks/useHorrorTrigger';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import { DimensionalTear, useDimensionalTear } from '../components/DimensionalTear';
import HelpChatbot from '../components/HelpChatbot';

export default function PhishingRoom() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<PhishingEmail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [result, setResult] = useState<{ correct: boolean; message: string } | null>(null);
  const [score, setScore] = useState(0);
  const { trigger, message, triggerHorror, clearHorror } = useHorrorTrigger();
  const { jumpscareState, triggerJumpscare } = useJumpscare();
  const { isOpen: tearIsOpen, checkForTear, closeTear } = useDimensionalTear(250); // Trigger at 250 points

  useEffect(() => {
    loadChallenge();
  }, []);

  const loadChallenge = async () => {
    setLoading(true);
    setResult(null);
    setSelectedAnswer(null);
    try {
      const challenge = await phishingAPI.getChallenge('medium');
      setEmail(challenge);
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!email || selectedAnswer === null) return;

    try {
      const response = await phishingAPI.submitAnswer(email.id, selectedAnswer);
      setResult(response);
      if (response.correct) {
        const newScore = score + 10;
        setScore(newScore);
        checkForTear(newScore); // Check if dimensional tear should open
      } else {
        // TRIGGER JUMPSCARE ON WRONG ANSWER
        triggerJumpscare('phishing');
        triggerHorror('phishing', '🎣 You fell for the phishing trap! The attacker has your data!');
      }
    } catch (error) {
      console.error('Failed to submit answer:', error);
      triggerHorror('error', '💀 System error! Something went terribly wrong!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <Mail className="w-16 h-16 text-haunted-orange" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      {/* Jumpscare System */}
      <Jumpscare {...jumpscareState} />
      
      {/* Dimensional Tear - Hidden Quest */}
      <DimensionalTear
        isOpen={tearIsOpen}
        onEnter={() => {
          closeTear();
          // TODO: Navigate to hidden quest or trigger special challenge
          alert('🌀 HIDDEN QUEST ACTIVATED! (Implementation coming soon)');
        }}
        onClose={closeTear}
        questTitle="THE PHANTOM PHISHER"
        questDescription="A legendary hacker has breached the dimensional barrier. Their phishing emails are so sophisticated, even security experts fall for them. Can you identify the impossible-to-detect threats?"
      />
      
      {/* Horror Effects Overlay - Only shows on errors */}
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
            <Mail className="w-8 h-8 text-haunted-orange" />
            <h1 className="text-3xl font-bold text-haunted-purple">Phishing Crypt</h1>
          </div>

          {email && (
            <div className="space-y-6">
              <div className="bg-gray-800 p-6 rounded-lg">
                <div className="mb-4">
                  <span className="text-gray-400">From:</span>
                  <span className="ml-2 text-white">{email.sender}</span>
                </div>
                <div className="mb-4">
                  <span className="text-gray-400">Subject:</span>
                  <span className="ml-2 text-white font-semibold">{email.subject}</span>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <p className="text-gray-300 whitespace-pre-wrap">{email.body}</p>
                </div>
              </div>

              {!result && (
                <div className="space-y-4">
                  <p className="text-lg text-center text-gray-300">
                    Is this email a phishing attempt?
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
                      Yes, it's Phishing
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
                      <CheckCircle className="inline-block mr-2" />
                      No, it's Safe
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
                      Submit Answer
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
                      <XCircle className="w-8 h-8 text-red-400" />
                    )}
                    <h3 className="text-2xl font-bold">
                      {result.correct ? 'Correct!' : 'Incorrect'}
                    </h3>
                  </div>
                  <p className="text-gray-300 mb-4">{result.message}</p>
                  {email.indicators.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Key Indicators:</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-300">
                        {email.indicators.map((indicator, idx) => (
                          <li key={idx}>{indicator}</li>
                        ))}
                      </ul>
                    </div>
                  )}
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
            </div>
          )}
        </motion.div>
      </div>

      <HelpChatbot currentRoom="phishing" currentLevel={score} />
    </div>
  );
}
