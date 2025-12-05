import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal, RefreshCw } from 'lucide-react';
import { leaderboardService } from '../services/leaderboardService';
import type { LeaderboardEntry } from '../types';

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadLeaderboard();

    // Subscribe to real-time updates
    const unsubscribe = leaderboardService.subscribe((newEntries) => {
      setEntries(newEntries);
    });

    // Auto-refresh every minute
    const refreshInterval = leaderboardService.startAutoRefresh(60000);

    return () => {
      unsubscribe();
      leaderboardService.stopAutoRefresh(refreshInterval);
    };
  }, []);

  const loadLeaderboard = async () => {
    try {
      const data = await leaderboardService.getTopPlayers(10);
      setEntries(data);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await leaderboardService.getTopPlayers(10, true);
      setEntries(data);
    } finally {
      setRefreshing(false);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,1)]" />;
      case 2:
        return <Medal className="w-7 h-7 text-gray-300 drop-shadow-[0_0_10px_rgba(209,213,219,0.8)]" />;
      case 3:
        return <Medal className="w-7 h-7 text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" />;
      default:
        return <span className="text-gray-400 font-black text-lg">{rank}</span>;
    }
  };

  if (loading) {
    return (
      <div className="haunted-card rounded-xl p-6 nightmare-glow shadow-creature">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-7 h-7 text-haunted-orange drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
          <h2 className="text-2xl font-bold blood-text">HALL OF SOULS</h2>
        </div>
        <div className="blood-drip mb-4" />
        <div className="text-center text-gray-400 py-8 skeleton-loading rounded">Loading the damned...</div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="haunted-card rounded-xl p-6 nightmare-glow shadow-creature relative overflow-hidden"
    >
      <div className="fog-effect opacity-30" />
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Trophy className="w-8 h-8 text-haunted-orange drop-shadow-[0_0_15px_rgba(249,115,22,1)]" />
          </motion.div>
          <h2 className="text-3xl font-black blood-text creepy-text">👑 HALL OF SOULS 👑</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleRefresh}
          disabled={refreshing}
          className="p-2 rounded-lg hover:bg-haunted-orange/20 transition-colors"
          title="Refresh Leaderboard"
        >
          <RefreshCw className={`w-5 h-5 text-haunted-orange ${refreshing ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>
      <div className="blood-drip mb-5" />

      {entries.length === 0 ? (
        <div className="text-center text-gray-400 py-8 creepy-text">
          💀 No souls captured yet... Be the first victim! 💀
        </div>
      ) : (
        <div className="space-y-3 relative z-10">
          {entries.map((entry, index) => (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                x: 5
              }}
              className={`haunted-card ghost-hover flex items-center gap-4 p-4 rounded-lg relative overflow-hidden ${
                entry.rank <= 3 ? 'nightmare-glow border-2' : 'haunted-glow'
              }`}
            >
              <div className="fog-effect opacity-20" />
              
              <motion.div 
                className="w-10 flex justify-center relative z-10"
                animate={entry.rank <= 3 ? { 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {getRankIcon(entry.rank)}
              </motion.div>
              
              <div className="flex-1 relative z-10">
                <div className={`font-bold text-white text-lg ${entry.rank <= 3 ? 'creepy-text' : 'text-glow'}`}>
                  {entry.userName}
                </div>
                <div className="text-sm text-gray-400">
                  {entry.rank === 1 ? '👑 Supreme Soul' : 
                   entry.rank === 2 ? '🥈 Cursed Spirit' :
                   entry.rank === 3 ? '🥉 Lost Ghost' :
                   `Level ${entry.level}`}
                </div>
              </div>
              
              <div className="text-right relative z-10">
                <motion.div 
                  className={`text-xl font-black ${
                    entry.rank === 1 ? 'blood-text' :
                    entry.rank === 2 ? 'text-haunted-purple creepy-text' :
                    entry.rank === 3 ? 'text-haunted-orange creepy-text' :
                    'text-haunted-green text-glow'
                  }`}
                  animate={entry.rank <= 3 ? {
                    scale: [1, 1.1, 1]
                  } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  {entry.score}
                </motion.div>
                <div className="text-xs text-gray-500 font-bold">SOULS</div>
              </div>
              
              {entry.rank <= 3 && (
                <motion.div
                  className="absolute inset-0 border-2 border-red-600 rounded-lg opacity-30"
                  animate={{ 
                    opacity: [0.2, 0.6, 0.2],
                    scale: [0.98, 1, 0.98]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
