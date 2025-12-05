import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, Heart, Zap, Shield, Swords, Trophy } from 'lucide-react';
import { gamificationEngine } from '../services/gamificationEngine';
import type { BossBattle } from '../types/gamification';

interface BossBattleArenaProps {
  bossType: string;
  difficulty: string;
  onVictory: (rewards: any[]) => void;
  onDefeat: () => void;
}

export default function BossBattleArena({ bossType, difficulty, onVictory, onDefeat }: BossBattleArenaProps) {
  const [boss, setBoss] = useState<BossBattle | null>(null);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [currentAttack, setCurrentAttack] = useState<any>(null);
  const [showAttack, setShowAttack] = useState(false);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);

  useEffect(() => {
    const newBoss = gamificationEngine.createBossBattle(bossType, difficulty);
    setBoss(newBoss);
    addLog(`${newBoss.name} appears! Prepare for battle!`);
  }, [bossType, difficulty]);

  const addLog = (message: string) => {
    setBattleLog(prev => [...prev.slice(-4), message]);
  };

  const playerAttack = (damage: number) => {
    if (!boss || !isPlayerTurn) return;

    const newHealth = Math.max(0, boss.health - damage);
    setBoss({ ...boss, health: newHealth });
    addLog(`You deal ${damage} damage!`);

    if (newHealth <= 0) {
      addLog(`${boss.name} has been defeated!`);
      setTimeout(() => onVictory(boss.rewards), 2000);
      return;
    }

    setIsPlayerTurn(false);
    setTimeout(() => bossAttack(), 1500);
  };

  const bossAttack = () => {
    if (!boss) return;

    const attack = boss.attacks[Math.floor(Math.random() * boss.attacks.length)];
    setCurrentAttack(attack);
    setShowAttack(true);

    const newPlayerHealth = Math.max(0, playerHealth - attack.damage);
    setPlayerHealth(newPlayerHealth);
    addLog(`${boss.name} uses ${attack.name}! ${attack.damage} damage!`);

    setTimeout(() => {
      setShowAttack(false);
      setCurrentAttack(null);
      if (newPlayerHealth <= 0) {
        addLog('You have been defeated...');
        setTimeout(() => onDefeat(), 2000);
      } else {
        setIsPlayerTurn(true);
      }
    }, 2000);
  };

  if (!boss) return null;

  const healthPercentage = (boss.health / boss.maxHealth) * 100;
  const playerHealthPercentage = playerHealth;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900/20 to-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Boss Info */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gray-900/90 border-2 border-red-500 rounded-xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold text-red-400 flex items-center gap-3">
                <Skull className="w-8 h-8" />
                {boss.name}
              </h2>
              <p className="text-gray-400">Phase {boss.phase} • {boss.difficulty.toUpperCase()}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">{boss.health}</div>
              <div className="text-sm text-gray-400">/ {boss.maxHealth} HP</div>
            </div>
          </div>

          {/* Boss Health Bar */}
          <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden">
            <motion.div
              animate={{ width: `${healthPercentage}%` }}
              className="bg-gradient-to-r from-red-600 to-red-400 h-6 flex items-center justify-center"
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold text-white">{Math.round(healthPercentage)}%</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Battle Arena */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          {/* Boss Visual */}
          <motion.div
            animate={{ 
              scale: showAttack ? [1, 1.2, 1] : 1,
              rotate: showAttack ? [0, -5, 5, 0] : 0
            }}
            className="bg-gray-900/50 border-2 border-red-500/50 rounded-xl p-8 flex items-center justify-center relative overflow-hidden"
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-t from-red-900/50 to-transparent"
            />
            <Skull className="w-48 h-48 text-red-500 relative z-10" />
          </motion.div>

          {/* Player Visual */}
          <motion.div
            animate={{ 
              scale: isPlayerTurn ? [1, 1.05, 1] : 1
            }}
            className="bg-gray-900/50 border-2 border-purple-500/50 rounded-xl p-8 flex items-center justify-center relative overflow-hidden"
          >
            <motion.div
              animate={{ 
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"
            />
            <Shield className="w-48 h-48 text-purple-500 relative z-10" />
          </motion.div>
        </div>

        {/* Player Health */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-gray-900/90 border-2 border-purple-500 rounded-xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-purple-400 flex items-center gap-2">
              <Heart className="w-6 h-6" />
              Your Health
            </h3>
            <div className="text-2xl font-bold text-white">{playerHealth} / 100</div>
          </div>

          <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden">
            <motion.div
              animate={{ width: `${playerHealthPercentage}%` }}
              className="bg-gradient-to-r from-purple-600 to-purple-400 h-6 flex items-center justify-center"
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-bold text-white">{playerHealthPercentage}%</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Attack Buttons */}
        {isPlayerTurn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playerAttack(100)}
              className="bg-gradient-to-r from-red-600 to-red-700 p-4 rounded-xl text-white font-bold flex items-center justify-center gap-2"
            >
              <Swords className="w-5 h-5" />
              Light Attack (100)
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playerAttack(200)}
              className="bg-gradient-to-r from-orange-600 to-orange-700 p-4 rounded-xl text-white font-bold flex items-center justify-center gap-2"
            >
              <Zap className="w-5 h-5" />
              Heavy Attack (200)
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playerAttack(300)}
              className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 rounded-xl text-white font-bold flex items-center justify-center gap-2"
            >
              <Trophy className="w-5 h-5" />
              Ultimate (300)
            </motion.button>
          </motion.div>
        )}

        {/* Current Attack Display */}
        <AnimatePresence>
          {showAttack && currentAttack && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-red-900/95 border-2 border-red-500 p-8 rounded-xl shadow-2xl max-w-md"
            >
              <h3 className="text-2xl font-bold text-red-400 mb-2">{currentAttack.name}</h3>
              <p className="text-white mb-2">{currentAttack.description}</p>
              <p className="text-sm text-gray-400">💡 {currentAttack.counterHint}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Battle Log */}
        <div className="bg-gray-900/90 border border-gray-700 rounded-xl p-4">
          <h4 className="text-white font-semibold mb-2">Battle Log</h4>
          <div className="space-y-1">
            {battleLog.map((log, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-sm text-gray-400"
              >
                → {log}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
