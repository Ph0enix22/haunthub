import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Skull, Zap, Ghost } from 'lucide-react';
import { horrorEngine } from '../services/horrorEngine';
import type { FearLevel, HorrorEvent, HauntingEntity, AtmosphericState } from '../types/horror';

interface HorrorAtmosphereProps {
  roomType: string;
  failureCount: number;
  timeInRoom: number;
  onFearChange?: (level: number) => void;
}

export default function HorrorAtmosphere({ roomType, failureCount, timeInRoom, onFearChange }: HorrorAtmosphereProps) {
  const [fearLevel, setFearLevel] = useState<FearLevel>({ current: 0, threshold: 75, intensity: 'calm' });
  const [atmosphere, setAtmosphere] = useState<AtmosphericState | null>(null);
  const [currentEvent, setCurrentEvent] = useState<HorrorEvent | null>(null);
  const [entities, setEntities] = useState<HauntingEntity[]>([]);
  const [showEntity, setShowEntity] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update fear based on failures and time
      const fearIncrease = failureCount * 5 + Math.floor(timeInRoom / 60);
      const newFear = horrorEngine.updateFearLevel('increase', fearIncrease);
      setFearLevel(newFear);
      onFearChange?.(newFear.current);

      // Update atmosphere
      const hour = new Date().getHours();
      const atmo = horrorEngine.calculateAtmosphericState(newFear.current, hour);
      setAtmosphere(atmo);

      // Generate horror events
      const event = horrorEngine.generateHorrorEvent(newFear.current, roomType);
      if (event) {
        setCurrentEvent(event);
        setTimeout(() => setCurrentEvent(null), 5000);

        // Spawn entity on high intensity events
        if (event.intensity >= 7) {
          const entity = horrorEngine.spawnEntity(newFear.current);
          setEntities(prev => [...prev, entity]);
          setShowEntity(true);
          setTimeout(() => setShowEntity(false), 8000);
        }
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [roomType, failureCount, timeInRoom, onFearChange]);

  const dismissEntity = (entityId: string) => {
    horrorEngine.dismissEntity(entityId);
    setEntities(prev => prev.filter(e => e.id !== entityId));
    setShowEntity(false);
  };

  const intensityColors = {
    calm: 'from-green-500 to-emerald-600',
    tense: 'from-yellow-500 to-orange-600',
    anxious: 'from-orange-500 to-red-600',
    terrified: 'from-red-500 to-purple-900',
  };

  return (
    <>
      {/* Fear Meter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed top-4 left-4 z-40 w-64"
      >
        <div className="bg-gray-900/90 backdrop-blur-lg border border-red-500/30 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-semibold flex items-center gap-2">
              <Eye className="w-4 h-4 text-red-400" />
              Fear Level
            </span>
            <span className="text-sm text-gray-400">{fearLevel.intensity.toUpperCase()}</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
            <motion.div
              animate={{ width: `${fearLevel.current}%` }}
              className={`bg-gradient-to-r ${intensityColors[fearLevel.intensity]} h-3`}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            {fearLevel.current < 25 && '😌 Stay calm...'}
            {fearLevel.current >= 25 && fearLevel.current < 50 && '😰 Something feels off...'}
            {fearLevel.current >= 50 && fearLevel.current < 75 && '😱 The darkness grows...'}
            {fearLevel.current >= 75 && '💀 THEY ARE HERE'}
          </div>
        </div>
      </motion.div>

      {/* Atmospheric Effects */}
      {atmosphere && (
        <>
          {/* Fog Overlay */}
          <motion.div
            animate={{ opacity: atmosphere.fogDensity / 100 }}
            className="fixed inset-0 pointer-events-none z-10"
            style={{
              background: 'radial-gradient(circle, transparent 0%, rgba(0,0,0,0.8) 100%)',
            }}
          />

          {/* Lighting Effect */}
          <motion.div
            animate={{ opacity: 1 - (atmosphere.lighting / 100) }}
            className="fixed inset-0 bg-black pointer-events-none z-10"
          />

          {/* Glitch Effect */}
          {atmosphere.glitchLevel > 50 && (
            <motion.div
              animate={{
                opacity: [0, 0.3, 0],
                x: [0, -5, 5, 0],
              }}
              transition={{
                duration: 0.2,
                repeat: Infinity,
                repeatDelay: Math.random() * 3,
              }}
              className="fixed inset-0 pointer-events-none z-20"
              style={{
                background: 'repeating-linear-gradient(0deg, rgba(255,0,0,0.1) 0px, transparent 2px)',
                mixBlendMode: 'difference',
              }}
            />
          )}
        </>
      )}

      {/* Horror Event Display */}
      <AnimatePresence>
        {currentEvent && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 max-w-md"
          >
            <div className="bg-red-900/90 border-2 border-red-500 rounded-xl p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                {currentEvent.type === 'jumpscare' && <Skull className="w-6 h-6 text-red-400" />}
                {currentEvent.type === 'ambient' && <Ghost className="w-6 h-6 text-purple-400" />}
                {currentEvent.type === 'psychological' && <Eye className="w-6 h-6 text-yellow-400" />}
                {currentEvent.type === 'environmental' && <Zap className="w-6 h-6 text-blue-400" />}
                <p className="text-white font-medium">{currentEvent.description}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Haunting Entity */}
      <AnimatePresence>
        {showEntity && entities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => dismissEntity(entities[entities.length - 1].id)}
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="relative"
            >
              {/* Entity Visual */}
              <div className="relative">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                  className="absolute inset-0 bg-red-500/20 blur-3xl"
                />
                <Skull className="w-64 h-64 text-red-500 relative z-10" />
              </div>

              {/* Entity Info */}
              <div className="mt-8 text-center">
                <h2 className="text-4xl font-bold text-red-400 mb-2">
                  {entities[entities.length - 1].name}
                </h2>
                <p className="text-xl text-gray-300 mb-4">
                  {entities[entities.length - 1].message}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-sm text-gray-400">Threat Level:</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={`w-2 h-6 rounded ${
                          i < entities[entities.length - 1].threatLevel
                            ? 'bg-red-500'
                            : 'bg-gray-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">Click anywhere to dismiss...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient Sound Indicator */}
      {atmosphere && atmosphere.soundIntensity > 50 && (
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="fixed top-1/2 left-8 z-30"
        >
          <div className="text-red-500/50 text-6xl">🔊</div>
        </motion.div>
      )}
    </>
  );
}
