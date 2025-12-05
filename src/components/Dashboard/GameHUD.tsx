import { motion } from 'framer-motion';
import { Ghost, Flame, Trophy, Target, Clock, Zap } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { useEffect, useState } from 'react';

// ============================================================================
// GAME HUD - Top overlay showing player stats
// ============================================================================

export const GameHUD = () => {
  const player = useGameStore((state) => state.player);
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m ${secs}s`;
  };

  const xpToNextLevel = 1000 - (player.experience % 1000);
  const levelProgress = (player.experience % 1000) / 1000 * 100;
  const stats = { level: player.level, soulPoints: player.soulPoints, experiencePoints: player.experience, streak: 0, accuracy: 0, totalChallengesCompleted: 0 };
  const username = 'Ghost Hunter';

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
    >
      <div className="relative bg-gradient-to-b from-background/95 via-background/90 to-transparent backdrop-blur-xl border-b border-primary/20 shadow-2xl">
        {/* Ethereal Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 py-3 relative">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Player Identity */}
            <div className="flex items-center gap-3 pointer-events-auto">
              <motion.div 
                className="relative"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
                <Ghost className="w-10 h-10 text-primary relative z-10" />
                <motion.div 
                  className="absolute -top-1 -right-1 bg-gradient-to-br from-accent to-accent/80 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-lg"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  {stats.level}
                </motion.div>
              </motion.div>
              <div>
                <div className="text-foreground font-bold text-sm tracking-wide">{username || 'Ghost Hunter'}</div>
                <div className="text-primary text-xs">Level {stats.level}</div>
              </div>
            </div>

            {/* Center: Core Stats */}
            <div className="flex items-center gap-6 pointer-events-auto">
              
              {/* Soul Points */}
              <StatBadge
                icon={<Flame className="w-5 h-5" />}
                label="Soul Points"
                value={stats.soulPoints.toLocaleString()}
                color="orange"
                glow
              />

              {/* XP Progress */}
              <div className="flex flex-col gap-1 min-w-[120px] px-4 py-2 rounded-xl bg-background/40 backdrop-blur-md border border-primary/20">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-primary font-semibold">XP</span>
                  <span className="text-foreground font-mono">{xpToNextLevel} to next</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden border border-primary/30 shadow-inner">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent shadow-glow"
                    initial={{ width: 0 }}
                    animate={{ width: `${levelProgress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Streak */}
              {stats.streak > 0 && (
                <StatBadge
                  icon={<Zap className="w-5 h-5" />}
                  label="Streak"
                  value={`${stats.streak}x`}
                  color="yellow"
                  pulse
                />
              )}

              {/* Accuracy */}
              <StatBadge
                icon={<Target className="w-5 h-5" />}
                label="Accuracy"
                value={`${stats.accuracy.toFixed(0)}%`}
                color="green"
              />
            </div>

            {/* Right: Session Info */}
            <div className="flex items-center gap-4 pointer-events-auto">
              <div className="flex items-center gap-2 text-muted-foreground text-sm px-3 py-1.5 rounded-lg bg-background/30 backdrop-blur-sm border border-border/30">
                <Clock className="w-4 h-4" />
                <span className="font-mono">{formatTime(sessionTime)}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm px-3 py-1.5 rounded-lg bg-background/30 backdrop-blur-sm border border-border/30">
                <Trophy className="w-4 h-4 text-accent" />
                <span className="font-mono">{stats.totalChallengesCompleted}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================================================
// STAT BADGE COMPONENT
// ============================================================================

interface StatBadgeProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: 'orange' | 'purple' | 'green' | 'yellow';
  glow?: boolean;
  pulse?: boolean;
}

const StatBadge = ({ icon, label, value, color, glow, pulse }: StatBadgeProps) => {
  const colorClasses = {
    orange: 'text-accent border-accent/30 bg-accent/5',
    purple: 'text-primary border-primary/30 bg-primary/5',
    green: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
    yellow: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/5'
  };

  const glowClasses = {
    orange: 'shadow-lg shadow-accent/40',
    purple: 'shadow-lg shadow-primary/40',
    green: 'shadow-lg shadow-emerald-500/40',
    yellow: 'shadow-lg shadow-yellow-500/40'
  };

  const iconColorClasses = {
    orange: 'text-accent drop-shadow-[0_0_8px_rgba(249,115,22,0.6)]',
    purple: 'text-primary drop-shadow-[0_0_8px_rgba(139,92,246,0.6)]',
    green: 'text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]',
    yellow: 'text-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.6)]'
  };

  return (
    <motion.div
      className={`
        relative flex items-center gap-3 px-4 py-2.5 rounded-xl border backdrop-blur-md
        ${colorClasses[color]}
        ${glow ? glowClasses[color] : ''}
      `}
      animate={pulse ? { scale: [1, 1.08, 1] } : {}}
      transition={pulse ? { repeat: Infinity, duration: 1, ease: "easeInOut" } : {}}
      whileHover={{ scale: 1.05 }}
    >
      {/* Glass morphism effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-xl pointer-events-none" />
      
      <div className={iconColorClasses[color]}>
        {icon}
      </div>
      <div className="flex flex-col relative z-10">
        <span className="text-muted-foreground text-xs leading-none uppercase tracking-wider">{label}</span>
        <motion.span 
          className="text-foreground font-bold text-sm leading-none mt-1 font-mono"
          key={value}
          initial={glow ? { scale: 1.2, opacity: 0 } : {}}
          animate={glow ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.3 }}
        >
          {value}
        </motion.span>
      </div>
    </motion.div>
  );
};