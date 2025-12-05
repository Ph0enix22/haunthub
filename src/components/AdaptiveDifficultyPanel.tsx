import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, TrendingUp, Target, Zap, Award } from 'lucide-react';
import { aiEngine } from '../services/aiEngine';
import type { AdaptiveDifficulty, AIInsight } from '../types/aiml';

interface AdaptiveDifficultyPanelProps {
  userId: string;
  roomId: string;
  recentScores: number[];
  onDifficultyChange?: (difficulty: string) => void;
}

export default function AdaptiveDifficultyPanel({ 
  userId, 
  roomId, 
  recentScores,
  onDifficultyChange 
}: AdaptiveDifficultyPanelProps) {
  const [adaptiveData, setAdaptiveData] = useState<AdaptiveDifficulty | null>(null);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    if (recentScores.length > 0) {
      const data = aiEngine.calculateAdaptiveDifficulty(userId, roomId, recentScores);
      setAdaptiveData(data);
      
      const newInsights = aiEngine.generateInsights(userId, recentScores.map((score, i) => ({ score, timestamp: new Date() })));
      setInsights(newInsights);
    }
  }, [userId, roomId, recentScores]);

  if (!adaptiveData) return null;

  const difficultyColors = {
    easy: 'from-green-500 to-emerald-600',
    medium: 'from-yellow-500 to-orange-600',
    hard: 'from-orange-500 to-red-600',
    expert: 'from-red-500 to-purple-600',
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setShowPanel(!showPanel)}
        className="fixed top-20 right-4 z-40 bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-full shadow-lg hover:shadow-purple-500/50 transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Brain className="w-6 h-6 text-white" />
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed top-32 right-4 z-40 w-96 bg-gray-900/95 backdrop-blur-lg border border-purple-500/30 rounded-xl p-6 shadow-2xl"
          >
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  AI Analysis
                </h3>
                <button
                  onClick={() => setShowPanel(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Performance Score */}
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Performance</span>
                  <span className="text-2xl font-bold text-white">{adaptiveData.performanceScore}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${adaptiveData.performanceScore}%` }}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Mastery Level */}
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Mastery Level
                  </span>
                  <span className="text-xl font-bold text-purple-400">{adaptiveData.masteryLevel}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${adaptiveData.masteryLevel}%` }}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                  />
                </div>
              </div>

              {/* Recommended Difficulty */}
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    Recommended
                  </span>
                  <span className={`text-sm font-bold px-3 py-1 rounded-full bg-gradient-to-r ${difficultyColors[adaptiveData.recommendedDifficulty]} text-white`}>
                    {adaptiveData.recommendedDifficulty.toUpperCase()}
                  </span>
                </div>
                {onDifficultyChange && (
                  <button
                    onClick={() => onDifficultyChange(adaptiveData.recommendedDifficulty)}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors"
                  >
                    Apply Recommendation
                  </button>
                )}
              </div>

              {/* Learning Rate */}
              <div className="bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    Learning Rate
                  </span>
                  <span className="text-lg font-bold text-green-400">+{adaptiveData.learningRate}/attempt</span>
                </div>
              </div>

              {/* Strong Areas */}
              {adaptiveData.strongAreas.length > 0 && (
                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-green-400 font-semibold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Strengths
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {adaptiveData.strongAreas.map((area, i) => (
                      <span key={i} className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Weak Areas */}
              {adaptiveData.weakAreas.length > 0 && (
                <div className="bg-orange-900/20 border border-orange-500/30 rounded-lg p-4">
                  <h4 className="text-orange-400 font-semibold mb-2">Areas to Improve</h4>
                  <div className="flex flex-wrap gap-2">
                    {adaptiveData.weakAreas.map((area, i) => (
                      <span key={i} className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Insights */}
              {insights.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-white font-semibold">AI Insights</h4>
                  {insights.slice(0, 2).map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`p-3 rounded-lg border ${
                        insight.type === 'strength' ? 'bg-green-900/20 border-green-500/30' :
                        insight.type === 'weakness' ? 'bg-red-900/20 border-red-500/30' :
                        insight.type === 'improvement' ? 'bg-blue-900/20 border-blue-500/30' :
                        'bg-purple-900/20 border-purple-500/30'
                      }`}
                    >
                      <p className="text-sm text-gray-300">{insight.message}</p>
                      {insight.recommendation && (
                        <p className="text-xs text-gray-400 mt-1">💡 {insight.recommendation}</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
