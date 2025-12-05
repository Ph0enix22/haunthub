import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Clock, Eye, Shield, Star } from 'lucide-react';
import { gamificationEngine } from '../services/gamificationEngine';
import type { PowerUp } from '../types/gamification';

interface PowerUpBarProps {
  onActivate: (powerUpId: string) => void;
}

export default function PowerUpBar({ onActivate }: PowerUpBarProps) {
  const [powerUps, setPowerUps] = useState<PowerUp[]>([]);
  const [activePowerUp, setActivePowerUp] = useState<PowerUp | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});

  useEffect(() => {
    const initialPowerUps = gamificationEngine.createPowerUps();
    setPowerUps(initialPowerUps);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Update cooldowns
      setCooldowns(prev => {
        const updated = { ...prev };
        Object.keys(updated).forEach(key => {
          if (updated[key] > 0) {
            updated[key] = Math.max(0, updated[key] - 1);
          }
        });
        return updated;
      });

      // Update active power-up duration
      if (activePowerUp) {
        const remaining = activePowerUp.duration - 1;
        if (remaining <= 0) {
          setActivePowerUp(null);
        } else {
          setActivePowerUp({ ...activePowerUp, duration: remaining });
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activePowerUp]);

  const activatePowerUp = (powerUp: PowerUp) => {
    if (cooldowns[powerUp.id] > 0 || powerUp.charges <= 0) return;

    const updatedPowerUp = { ...powerUp, active: true, charges: powerUp.charges - 1 };
    setActivePowerUp(updatedPowerUp);
    setCooldowns(prev => ({ ...prev, [powerUp.id]: powerUp.cooldown }));
    onActivate(powerUp.id);

    // Update power-ups list
    setPowerUps(prev =>
      prev.map(p => (p.id === powerUp.id ? updatedPowerUp : p))
    );
  };

  const getPowerUpIcon = (type: string) => {
    switch (type) {
      case 'double_points': return <Star className="w-5 h-5" />;
      case 'time_freeze': return <Clock className="w-5 h-5" />;
      case 'hint_reveal': return <Eye className="w-5 h-5" />;
      case 'shield': return <Shield className="w-5 h-5" />;
      case 'vision': return <Zap className="w-5 h-5" />;
      default: return <Zap className="w-5 h-5" />;
    }
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
      {/* Active Power-Up Display */}
      <AnimatePresence>
        {activePowerUp && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-4 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                {getPowerUpIcon(activePowerUp.type)}
              </motion.div>
              <div>
                <div className="text-white font-bold">{activePowerUp.name} Active!</div>
                <div className="text-purple-200 text-sm">{activePowerUp.duration}s remaining</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Power-Up Bar */}
      <div className="bg-gray-900/90 backdrop-blur-lg border border-purple-500/30 rounded-xl p-3 shadow-2xl">
        <div className="flex gap-3">
          {powerUps.map((powerUp, index) => {
            const cooldown = cooldowns[powerUp.id] || 0;
            const isOnCooldown = cooldown > 0;
            const isOutOfCharges = powerUp.charges <= 0;
            const isDisabled = isOnCooldown || isOutOfCharges;

            return (
              <motion.button
                key={powerUp.id}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!isDisabled ? { scale: 1.1 } : {}}
                whileTap={!isDisabled ? { scale: 0.95 } : {}}
                onClick={() => !isDisabled && activatePowerUp(powerUp)}
                disabled={isDisabled}
                className={`relative w-16 h-16 rounded-xl flex items-center justify-center transition-all ${
                  isDisabled
                    ? 'bg-gray-800 cursor-not-allowed opacity-50'
                    : 'bg-gradient-to-br from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50'
                }`}
              >
                {/* Icon */}
                <div className="text-white">
                  {getPowerUpIcon(powerUp.type)}
                </div>

                {/* Charges Badge */}
                <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {powerUp.charges}
                </div>

                {/* Cooldown Overlay */}
                {isOnCooldown && (
                  <motion.div
                    initial={{ height: '100%' }}
                    animate={{ height: '0%' }}
                    transition={{ duration: powerUp.cooldown }}
                    className="absolute bottom-0 left-0 right-0 bg-black/60 rounded-xl flex items-center justify-center"
                  >
                    <span className="text-white text-xs font-bold">{cooldown}s</span>
                  </motion.div>
                )}

                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-900 text-white text-xs p-2 rounded whitespace-nowrap">
                  {powerUp.name}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Power-Up Info */}
        <div className="mt-2 text-center text-xs text-gray-400">
          Press to activate power-ups
        </div>
      </div>
    </div>
  );
}
