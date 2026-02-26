import { motion, AnimatePresence } from 'framer-motion';
import { X, Volume2, VolumeX, Music, Bell, Eye, Palette, Zap, Save } from 'lucide-react';
import { useSound } from '../contexts/SoundContext';
import { useTheme } from '../contexts/ThemeContext';
import { useState, useEffect } from 'react';
import { musicSystem } from '../services/musicSystem';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { soundEnabled, toggleSound } = useSound();
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useState({
    musicVolume: 70,
    sfxVolume: 80,
    notifications: true,
    animations: true,
    particles: true,
    theme: 'dark' as 'dark' | 'darker' | 'blood',
  });

  useEffect(() => {
    // Load settings from localStorage
    const saved = localStorage.getItem('hauntHub_settings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, [isOpen]);

  const handleSave = () => {
    // Save settings to localStorage
    localStorage.setItem('hauntHub_settings', JSON.stringify(settings));
    
    // Update music system
    musicSystem.updateSettings(settings.musicVolume, soundEnabled);
    
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* Settings Panel */}
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[101] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="w-full max-w-xl max-h-[85vh] pointer-events-auto"
            >
              <div className="haunted-card rounded-xl p-5 nightmare-glow shadow-creature relative overflow-hidden h-full flex flex-col">
              <div className="fog-effect opacity-20" />

              {/* Header */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-haunted-orange drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" />
                  <h2 className="text-2xl font-black blood-text">⚙️ SETTINGS</h2>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-red-600/20 transition-colors"
                >
                  <X className="w-6 h-6 text-red-500" />
                </motion.button>
              </div>

              <div className="blood-drip mb-3" />

              {/* Settings Content - Scrollable */}
              <div className="space-y-3 relative z-10 overflow-y-auto flex-1 pr-2 custom-scrollbar">
                {/* Audio Settings */}
                <div className="haunted-card p-4 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-haunted-green" />
                    Audio Settings
                  </h3>

                  {/* Master Sound Toggle */}
                  <div className="flex items-center justify-between mb-3 p-2 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-2">
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4 text-haunted-green" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-red-500" />
                      )}
                      <span className="text-white text-sm font-semibold">Master Sound</span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={toggleSound}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        soundEnabled ? 'bg-haunted-green' : 'bg-gray-600'
                      }`}
                    >
                      <motion.div
                        animate={{ x: soundEnabled ? 24 : 2 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>

                  {/* Music Volume */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Music className="w-4 h-4 text-haunted-purple" />
                        <span className="text-gray-300 text-sm">Music Volume</span>
                      </div>
                      <span className="text-haunted-purple font-bold">{settings.musicVolume}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.musicVolume}
                      onChange={(e) => {
                        const newVolume = parseInt(e.target.value);
                        setSettings({ ...settings, musicVolume: newVolume });
                        musicSystem.setVolume(newVolume / 100);
                      }}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                      disabled={!soundEnabled}
                    />
                  </div>

                  {/* SFX Volume */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-haunted-orange" />
                        <span className="text-gray-300 text-sm">Sound Effects</span>
                      </div>
                      <span className="text-haunted-orange font-bold">{settings.sfxVolume}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={settings.sfxVolume}
                      onChange={(e) => setSettings({ ...settings, sfxVolume: parseInt(e.target.value) })}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                      disabled={!soundEnabled}
                    />
                  </div>
                </div>

                {/* Visual Settings */}
                <div className="haunted-card p-4 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-haunted-purple" />
                    Visual Settings
                  </h3>

                  {/* Animations Toggle */}
                  <div className="flex items-center justify-between mb-3 p-2 bg-gray-800/50 rounded-lg">
                    <span className="text-white text-sm font-semibold">Animations</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSettings({ ...settings, animations: !settings.animations })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        settings.animations ? 'bg-haunted-purple' : 'bg-gray-600'
                      }`}
                    >
                      <motion.div
                        animate={{ x: settings.animations ? 24 : 2 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>

                  {/* Particles Toggle */}
                  <div className="flex items-center justify-between mb-3 p-2 bg-gray-800/50 rounded-lg">
                    <span className="text-white text-sm font-semibold">Spooky Particles</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSettings({ ...settings, particles: !settings.particles })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        settings.particles ? 'bg-haunted-green' : 'bg-gray-600'
                      }`}
                    >
                      <motion.div
                        animate={{ x: settings.particles ? 24 : 2 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>

                  {/* Theme Selection */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Palette className="w-4 h-4 text-haunted-orange" />
                      <span className="text-white text-sm font-semibold">UI Theme</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTheme('horror')}
                        className={`p-2 rounded-lg border-2 transition-all ${
                          theme === 'horror'
                            ? 'border-haunted-orange bg-haunted-orange/20'
                            : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-white text-sm font-semibold">🎃 Horror</div>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTheme('professional')}
                        className={`p-2 rounded-lg border-2 transition-all ${
                          theme === 'professional'
                            ? 'border-haunted-orange bg-haunted-orange/20'
                            : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-white text-sm font-semibold">💼 Professional</div>
                      </motion.button>
                    </div>
                  </div>

                  {/* Color Theme (only for horror mode) */}
                  {theme === 'horror' && (
                    <div className="mt-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Palette className="w-4 h-4 text-haunted-orange" />
                        <span className="text-white text-sm font-semibold">Color Scheme</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(['dark', 'darker', 'blood'] as const).map((colorTheme) => (
                          <motion.button
                            key={colorTheme}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSettings({ ...settings, theme: colorTheme })}
                            className={`p-2 rounded-lg border-2 transition-all ${
                              settings.theme === colorTheme
                                ? 'border-haunted-orange bg-haunted-orange/20'
                                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                            }`}
                          >
                            <div className="text-white text-sm font-semibold capitalize">{colorTheme}</div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Notifications */}
                <div className="haunted-card p-4 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-haunted-orange" />
                    Notifications
                  </h3>

                  <div className="flex items-center justify-between p-2 bg-gray-800/50 rounded-lg">
                    <span className="text-white text-sm font-semibold">Achievement Notifications</span>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSettings({ ...settings, notifications: !settings.notifications })}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        settings.notifications ? 'bg-haunted-orange' : 'bg-gray-600'
                      }`}
                    >
                      <motion.div
                        animate={{ x: settings.notifications ? 24 : 2 }}
                        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg"
                      />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Save Button - Fixed at bottom */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="w-full mt-3 px-6 py-3 bg-gradient-to-r from-haunted-green to-emerald-600 rounded-lg font-bold text-base text-white flex items-center justify-center gap-2 shadow-lg relative z-10 flex-shrink-0"
              >
                <Save className="w-5 h-5" />
                Save Settings
              </motion.button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
