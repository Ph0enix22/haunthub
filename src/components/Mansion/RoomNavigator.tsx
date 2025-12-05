import { motion } from 'framer-motion';
import { Lock, CheckCircle, ArrowRight, Target, Clock } from 'lucide-react';
import { useGameStore } from '../../store/gameStore';
import { ROOM_CONFIGS, canUnlockRoom } from '../../store/roomConfig';
import { RoomId } from '../../store/gameStore';

// ============================================================================
// ROOM NAVIGATOR - Grid view of all mansion rooms
// ============================================================================

interface RoomNavigatorProps {
  onRoomSelect: (roomId: RoomId) => void;
}

export const RoomNavigator = ({ onRoomSelect }: RoomNavigatorProps) => {
  const player = useGameStore((state) => state.player);
  const rooms: Record<string, any> = {};
  const stats = { level: player.level, soulPoints: player.soulPoints };

  const roomOrder: RoomId[] = [
    'entrance',
    'phishing-parlor',
    'anomaly-attic',
    'password-crypt',
    'network-dungeon',
    'social-engineering-chamber',
    'crypto-vault',
    'web-security-lab',
    'wireless-tower',
    'redteam-arena'
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {roomOrder.map((roomId) => {
        const config = ROOM_CONFIGS[roomId];
        const roomState = rooms[roomId] || { unlocked: false, visited: false, completionPercentage: 0 };
        
        const unlockStatus = canUnlockRoom(
          roomId,
          stats.level,
          stats.soulPoints,
          player.completedRooms
        );

        return (
          <RoomCard
            key={roomId}
            config={config}
            state={roomState}
            unlockStatus={unlockStatus}
            onSelect={() => onRoomSelect(roomId)}
          />
        );
      })}
    </div>
  );
};

// ============================================================================
// ROOM CARD COMPONENT
// ============================================================================

interface RoomCardProps {
  config: typeof ROOM_CONFIGS[RoomId];
  state: any;
  unlockStatus: { canUnlock: boolean; reason?: string };
  onSelect: () => void;
}

const RoomCard = ({ config, state, unlockStatus, onSelect }: RoomCardProps) => {
  const isLocked = !state.unlocked && !unlockStatus.canUnlock;
  const isCompleted = state.completionPercentage === 100;

  const difficultyColors = {
    beginner: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    intermediate: 'text-yellow-400 border-yellow-500/40 bg-yellow-500/10',
    advanced: 'text-accent border-accent/40 bg-accent/10',
    expert: 'text-red-400 border-red-500/40 bg-red-500/10'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={!isLocked ? { 
        scale: 1.03, 
        y: -8,
        rotateX: 5,
        transition: { duration: 0.3 }
      } : {}}
      whileTap={!isLocked ? { scale: 0.97 } : {}}
      style={{ perspective: 1000 }}
      className={`
        group relative overflow-hidden rounded-2xl border-2 transition-all duration-500
        ${isLocked 
          ? 'border-border/30 bg-muted/20 cursor-not-allowed blur-[2px] grayscale' 
          : 'border-primary/40 bg-background/60 cursor-pointer hover:border-primary/70 hover:shadow-2xl hover:shadow-primary/30'
        }
        backdrop-blur-xl
      `}
      onClick={!isLocked ? onSelect : undefined}
    >
      {/* 3D Card Effect - Gradient Overlay */}
      <div 
        className={`absolute inset-0 opacity-20 transition-opacity duration-500 ${!isLocked && 'group-hover:opacity-30'}`}
        style={{
          background: `linear-gradient(135deg, ${config.theme.primaryColor}, ${config.theme.accentColor})`
        }}
      />

      {/* Ethereal Glow for Unlocked Rooms */}
      {!isLocked && (
        <motion.div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${config.theme.primaryColor}40, transparent 70%)`
          }}
        />
      )}

      {/* Fog Effect for Locked Rooms */}
      {isLocked && (
        <div className="absolute inset-0 bg-gradient-to-b from-muted/40 via-muted/20 to-transparent backdrop-blur-[1px]" />
      )}

      {/* Portal Shimmer Effect */}
      {!isLocked && (
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
            backgroundSize: '200% 200%'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      )}

      {/* Content */}
      <div className="relative p-6 transform transition-transform duration-300 group-hover:translate-z-10">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className={`text-xl font-bold mb-2 transition-colors ${isLocked ? 'text-muted-foreground' : 'text-foreground group-hover:text-primary'}`}>
              {config.name}
            </h3>
            <p className={`text-sm ${isLocked ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>
              {config.description}
            </p>
          </div>
          
          {/* Status Icon with Glow */}
          <motion.div 
            className="ml-4 relative"
            animate={!isLocked && !isCompleted ? { rotate: [0, 10, -10, 0] } : {}}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            {isLocked ? (
              <>
                <div className="absolute inset-0 bg-muted/20 rounded-full blur-md" />
                <Lock className="w-7 h-7 text-muted-foreground relative" />
              </>
            ) : isCompleted ? (
              <>
                <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-lg animate-pulse" />
                <CheckCircle className="w-7 h-7 text-emerald-400 relative drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </>
            ) : state.visited ? (
              <>
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg animate-pulse" />
                <ArrowRight className="w-7 h-7 text-primary relative drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
              </>
            ) : null}
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-3 mb-4 text-sm flex-wrap">
          <span className={`px-3 py-1.5 rounded-lg border backdrop-blur-sm font-semibold ${difficultyColors[config.difficulty]}`}>
            {config.difficulty}
          </span>
          <span className={`${isLocked ? 'text-muted-foreground/50' : 'text-muted-foreground'} flex items-center gap-1`}>
            <Target className="w-4 h-4" />
            {config.challengeCount} challenges
          </span>
          <span className={`${isLocked ? 'text-muted-foreground/50' : 'text-muted-foreground'} flex items-center gap-1`}>
            <Clock className="w-4 h-4" />
            ~{config.estimatedTime}min
          </span>
        </div>

        {/* Progress Bar */}
        {!isLocked && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-muted-foreground uppercase tracking-wider">Progress</span>
              <span className="text-foreground font-mono font-bold">{state.completionPercentage.toFixed(0)}%</span>
            </div>
            <div className="h-2.5 bg-muted/30 rounded-full overflow-hidden border border-primary/20 shadow-inner">
              <motion.div
                className="h-full bg-gradient-to-r from-primary via-secondary to-accent shadow-glow relative"
                initial={{ width: 0 }}
                animate={{ width: `${state.completionPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
              </motion.div>
            </div>
          </div>
        )}

        {/* Rewards */}
        <div className={`flex items-center gap-4 text-sm font-semibold ${isLocked ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>
          <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-accent/10 border border-accent/20">
            🔥 {config.rewards.soulPoints} SP
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-primary/10 border border-primary/20">
            ⭐ {config.rewards.experiencePoints} XP
          </span>
        </div>

        {/* Lock Reason */}
        {isLocked && unlockStatus.reason && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-3 bg-muted/30 rounded-lg border border-border/30 backdrop-blur-sm"
          >
            <p className="text-xs text-muted-foreground">{unlockStatus.reason}</p>
          </motion.div>
        )}

        {/* Unlock Button */}
        {!state.unlocked && unlockStatus.canUnlock && (
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139,92,246,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 w-full py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground rounded-xl font-bold transition-all shadow-lg border border-primary/30"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
          >
            🔓 Unlock Portal
          </motion.button>
        )}
      </div>

      {/* 3D Card Edge Highlight */}
      {!isLocked && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>
      )}
    </motion.div>
  );
};