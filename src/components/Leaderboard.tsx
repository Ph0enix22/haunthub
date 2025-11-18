import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal } from 'lucide-react';
import { leaderboardAPI } from '../services/api';
import type { LeaderboardEntry } from '../types';

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const data = await leaderboardAPI.getTop(10);
      setEntries(data);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-orange-600" />;
      default:
        return <span className="text-gray-400 font-bold">{rank}</span>;
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6 box-glow">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-6 h-6 text-haunted-orange" />
          <h2 className="text-2xl font-bold text-haunted-purple">Leaderboard</h2>
        </div>
        <div className="text-center text-gray-400 py-8">Loading...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-900 rounded-lg p-6 box-glow"
    >
      <div className="flex items-center gap-3 mb-4">
        <Trophy className="w-6 h-6 text-haunted-orange" />
        <h2 className="text-2xl font-bold text-haunted-purple">Leaderboard</h2>
      </div>

      {entries.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          No entries yet. Be the first to compete!
        </div>
      ) : (
        <div className="space-y-2">
          {entries.map((entry) => (
            <motion.div
              key={entry.userId}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center gap-4 p-3 rounded-lg ${
                entry.rank <= 3 ? 'bg-gray-800' : 'bg-gray-800/50'
              }`}
            >
              <div className="w-8 flex justify-center">
                {getRankIcon(entry.rank)}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-white">{entry.userName}</div>
                <div className="text-sm text-gray-400">Level {entry.level}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-haunted-green">
                  {entry.score}
                </div>
                <div className="text-xs text-gray-400">points</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
