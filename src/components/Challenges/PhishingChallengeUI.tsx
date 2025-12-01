import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { PhishingChallenge } from '../../types/challenges';

// ============================================================================
// PHISHING CHALLENGE UI - Email analysis interface
// ============================================================================

interface PhishingChallengeUIProps {
  challenge: PhishingChallenge;
  onSubmit: (answer: any) => Promise<void>;
  submitting: boolean;
}

export const PhishingChallengeUI = ({ challenge, onSubmit, submitting }: PhishingChallengeUIProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<'legitimate' | 'phishing' | null>(null);
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([]);

  const email = challenge.email;

  const handleSubmit = async () => {
    if (!selectedAnswer) return;
    
    await onSubmit({
      isPhishing: selectedAnswer === 'phishing',
      indicators: selectedIndicators
    });
  };

  const toggleIndicator = (indicator: string) => {
    setSelectedIndicators(prev =>
      prev.includes(indicator)
        ? prev.filter(i => i !== indicator)
        : [...prev, indicator]
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      
      {/* Challenge Header */}
      <div className="bg-gray-900/80 rounded-xl p-6 border border-purple-500/30">
        <div className="flex items-center gap-3 mb-4">
          <Mail className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">{challenge.title}</h2>
        </div>
        <p className="text-gray-400">{challenge.description}</p>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <span className="text-orange-400">🔥 {challenge.points} points</span>
          {challenge.timeLimit && (
            <span className="text-gray-400">⏱️ {challenge.timeLimit}s limit</span>
          )}
        </div>
      </div>

      {/* Email Display */}
      <div className="bg-gray-900/80 rounded-xl border border-gray-700 overflow-hidden">
        
        {/* Email Header */}
        <div className="bg-gray-800/50 p-4 border-b border-gray-700">
          <div className="space-y-2 text-sm">
            <div className="flex">
              <span className="text-gray-500 w-20">From:</span>
              <span className="text-white font-mono">{email.from}</span>
            </div>
            <div className="flex">
              <span className="text-gray-500 w-20">Subject:</span>
              <span className="text-white">{email.subject}</span>
            </div>
          </div>
        </div>

        {/* Email Body */}
        <div className="p-6">
          <div className="prose prose-invert max-w-none">
            <div className="text-gray-300 whitespace-pre-wrap">{email.body}</div>
          </div>

          {/* Attachments */}
          {email.attachments && email.attachments.length > 0 && (
            <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Attachments:</p>
              <div className="flex flex-wrap gap-2">
                {email.attachments.map((attachment, idx) => (
                  <span key={idx} className="px-3 py-1 bg-gray-700 text-gray-300 rounded text-sm">
                    📎 {attachment}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Email Headers (Expandable) */}
        <details className="border-t border-gray-700">
          <summary className="p-4 cursor-pointer text-gray-400 hover:text-white transition-colors">
            View Email Headers
          </summary>
          <div className="p-4 bg-gray-800/30 font-mono text-xs text-gray-400 space-y-1">
            {Object.entries(email.headers).map(([key, value]) => (
              <div key={key}>
                <span className="text-purple-400">{key}:</span> {value}
              </div>
            ))}
          </div>
        </details>
      </div>

      {/* Analysis Section */}
      <div className="bg-gray-900/80 rounded-xl p-6 border border-purple-500/30">
        <h3 className="text-xl font-bold text-white mb-4">Your Analysis</h3>
        
        {/* Verdict Selection */}
        <div className="mb-6">
          <p className="text-gray-400 mb-3">Is this email legitimate or phishing?</p>
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedAnswer('legitimate')}
              className={`
                flex-1 py-4 rounded-lg border-2 transition-all
                ${selectedAnswer === 'legitimate'
                  ? 'border-green-500 bg-green-500/20 text-green-400'
                  : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-green-500/50'
                }
              `}
            >
              <CheckCircle className="w-6 h-6 mx-auto mb-2" />
              <span className="font-semibold">Legitimate</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedAnswer('phishing')}
              className={`
                flex-1 py-4 rounded-lg border-2 transition-all
                ${selectedAnswer === 'phishing'
                  ? 'border-red-500 bg-red-500/20 text-red-400'
                  : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-red-500/50'
                }
              `}
            >
              <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
              <span className="font-semibold">Phishing</span>
            </motion.button>
          </div>
        </div>

        {/* Indicator Selection (if phishing) */}
        {selectedAnswer === 'phishing' && (
          <div>
            <p className="text-gray-400 mb-3">Select suspicious indicators:</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                'Suspicious sender address',
                'Urgent language',
                'Spelling/grammar errors',
                'Suspicious links',
                'Requests personal information',
                'Mismatched URLs',
                'Unexpected attachments',
                'Generic greeting'
              ].map((indicator) => (
                <motion.button
                  key={indicator}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleIndicator(indicator)}
                  className={`
                    p-3 rounded-lg border text-sm text-left transition-all
                    ${selectedIndicators.includes(indicator)
                      ? 'border-orange-500 bg-orange-500/20 text-orange-400'
                      : 'border-gray-700 bg-gray-800/50 text-gray-400 hover:border-orange-500/50'
                    }
                  `}
                >
                  {indicator}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          disabled={!selectedAnswer || submitting}
          className={`
            w-full mt-6 py-4 rounded-lg font-bold text-lg transition-all
            ${!selectedAnswer || submitting
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700'
            }
          `}
        >
          {submitting ? 'Analyzing...' : 'Submit Analysis'}
        </motion.button>
      </div>
    </div>
  );
};
