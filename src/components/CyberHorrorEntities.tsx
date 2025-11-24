import { motion } from 'framer-motion';
import { useEffect } from 'react';

// Professional cybersecurity-themed horror entities - NO EMOJIS
// Pure CSS/SVG art representing actual cyber threats
// Enhanced with haunting animations, sounds, and psychological horror

export const BruteForceEntity = () => {
  useEffect(() => {
    // Creepy keyboard typing sound effect
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playTypingSound = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 800 + Math.random() * 400;
      oscillator.type = 'square';
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.05);
    };
    
    const typingInterval = setInterval(playTypingSound, 100 + Math.random() * 200);
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Skeletal hacker with binary streaming from eyes */}
      <motion.div 
        className="relative" 
        style={{ width: '800px', height: '1000px' }}
        animate={{
          y: [0, -10, 0, -5, 0],
          rotate: [0, -1, 1, -0.5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Skull structure with breathing effect */}
        <motion.div 
          className="absolute top-1/4 left-1/2 transform -translate-x-1/2"
          animate={{
            scale: [1, 1.02, 1, 1.01, 1],
            boxShadow: [
              'inset 0 0 100px rgba(0,255,0,0.3), 0 0 150px rgba(0,255,0,0.5)',
              'inset 0 0 120px rgba(0,255,0,0.4), 0 0 180px rgba(0,255,0,0.6)',
              'inset 0 0 100px rgba(0,255,0,0.3), 0 0 150px rgba(0,255,0,0.5)'
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: '500px',
            height: '600px',
            background: 'radial-gradient(ellipse at center, #1a1a1a 0%, #000000 100%)',
            borderRadius: '50% 50% 40% 40%',
            border: '3px solid #00ff00'
          }}
        >
          {/* Binary code streaming from eye sockets - with glitch effect */}
          <div className="absolute top-1/3 left-1/4 w-32 h-40 overflow-hidden">
            <motion.div
              animate={{ 
                y: [-1000, 0],
                opacity: [1, 0.8, 1, 0.9, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-green-500 font-mono text-xs leading-tight"
            >
              {Array(100).fill(0).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.1, repeat: Infinity, delay: Math.random() }}
                >
                  {Math.random() > 0.5 ? '1' : '0'}
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="absolute top-1/3 right-1/4 w-32 h-40 overflow-hidden">
            <motion.div
              animate={{ 
                y: [-1000, 0],
                opacity: [1, 0.8, 1, 0.9, 1]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="text-green-500 font-mono text-xs leading-tight"
            >
              {Array(100).fill(0).map((_, i) => (
                <motion.div 
                  key={i}
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.1, repeat: Infinity, delay: Math.random() }}
                >
                  {Math.random() > 0.5 ? '1' : '0'}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Skeletal jaw with exposed teeth - chattering effect */}
          <motion.div 
            className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2"
            animate={{
              scaleY: [1, 0.95, 1, 0.98, 1],
              y: [0, 2, 0, 1, 0]
            }}
            transition={{ duration: 0.3, repeat: Infinity }}
            style={{
              width: '200px',
              height: '150px',
              background: 'radial-gradient(ellipse, #000000 0%, #0a0a0a 100%)',
              borderRadius: '50%',
              boxShadow: 'inset 0 0 60px #00ff00, 0 0 80px #00ff00',
              border: '4px solid #1a1a1a',
              position: 'relative'
            }}
          >
            {/* Exposed skeletal teeth */}
            {Array(16).fill(0).map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  opacity: [0.8, 1, 0.8],
                  y: i % 2 === 0 ? [0, -2, 0] : [0, 2, 0]
                }}
                transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.02 }}
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: `${i * 11 + 10}px`,
                  width: '8px',
                  height: '30px',
                  background: 'linear-gradient(180deg, #c0c0c0 0%, #606060 100%)',
                  clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                  boxShadow: '0 0 5px #00ff00'
                }}
              />
            ))}
            
            {/* Decaying gums */}
            <div style={{
              position: 'absolute',
              top: '15px',
              left: '10px',
              right: '10px',
              height: '20px',
              background: 'linear-gradient(90deg, #1a1a1a 0%, #0a0a0a 50%, #1a1a1a 100%)',
              borderRadius: '50%',
              opacity: 0.6
            }} />
          </motion.div>
          
          {/* Creepy whispered text */}
          <motion.div
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-green-500 font-mono text-sm"
            style={{ textShadow: '0 0 10px #00ff00' }}
          >
            password123... admin... 123456...
          </motion.div>
        </motion.div>
      
        {/* Floating "BRUTE FORCE ATTACK" text with glitch */}
        <motion.div
          animate={{ 
            opacity: [0, 1, 0, 1, 0],
            x: [-5, 5, -3, 3, 0]
          }}
          transition={{ duration: 0.3, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-green-500 font-mono text-4xl font-bold"
          style={{ textShadow: '0 0 20px #00ff00, 0 0 40px #10B981' }}
        >
          BRUTE FORCE ATTACK DETECTED
        </motion.div>
        
        {/* Creepy shadow hands reaching from edges */}
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: [0, 0.6, 0.4] }}
          transition={{ duration: 1.5 }}
          className="absolute left-0 top-1/2"
          style={{
            width: '150px',
            height: '200px',
            background: 'radial-gradient(ellipse, rgba(0,255,0,0.3) 0%, transparent 70%)',
            clipPath: 'polygon(0% 50%, 20% 30%, 40% 40%, 60% 20%, 80% 35%, 100% 50%, 80% 65%, 60% 80%, 40% 60%, 20% 70%)',
            filter: 'blur(3px)'
          }}
        />
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: [0, 0.6, 0.4] }}
          transition={{ duration: 1.5 }}
          className="absolute right-0 top-1/2"
          style={{
            width: '150px',
            height: '200px',
            background: 'radial-gradient(ellipse, rgba(0,255,0,0.3) 0%, transparent 70%)',
            clipPath: 'polygon(0% 50%, 20% 35%, 40% 20%, 60% 40%, 80% 30%, 100% 50%, 80% 70%, 60% 60%, 40% 80%, 20% 65%)',
            filter: 'blur(3px)'
          }}
        />
      </motion.div>
    </div>
  );
};

export const RansomwareDemon = () => {
  useEffect(() => {
    // Deep demonic breathing sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playBreathing = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 60;
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.5);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 1.5);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 1.5);
    };
    
    const breathingInterval = setInterval(playBreathing, 3000);
    return () => clearInterval(breathingInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Demon with padlock eyes emerging from encrypted files */}
      <motion.div 
        className="relative" 
        style={{ width: '900px', height: '1100px' }}
        animate={{
          scale: [1, 1.05, 1, 1.02, 1],
          rotate: [0, -2, 2, -1, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Demonic face structure with pulsing effect */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            boxShadow: [
              '0 0 200px #ff0000, inset 0 0 100px rgba(0,0,0,0.9)',
              '0 0 250px #F97316, inset 0 0 120px rgba(0,0,0,0.8)',
              '0 0 200px #ff0000, inset 0 0 100px rgba(0,0,0,0.9)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            background: 'radial-gradient(circle, #8b0000 0%, #330000 100%)',
            clipPath: 'polygon(50% 0%, 80% 20%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 20% 20%)'
          }}
        >
          {/* Padlock symbol eyes with glowing effect */}
          <motion.svg 
            className="absolute top-1/3 left-1/4 w-32 h-32" 
            viewBox="0 0 100 100"
            animate={{ 
              filter: [
                'drop-shadow(0 0 20px #ff0000)',
                'drop-shadow(0 0 40px #F97316)',
                'drop-shadow(0 0 20px #ff0000)'
              ]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <rect x="20" y="40" width="60" height="50" fill="#ff0000" stroke="#000" strokeWidth="3" />
            <path d="M 30 40 L 30 25 Q 30 10 50 10 Q 70 10 70 25 L 70 40" fill="none" stroke="#ff0000" strokeWidth="8" />
            <circle cx="50" cy="65" r="8" fill="#000" />
          </motion.svg>
          <motion.svg 
            className="absolute top-1/3 right-1/4 w-32 h-32" 
            viewBox="0 0 100 100"
            animate={{ 
              filter: [
                'drop-shadow(0 0 20px #ff0000)',
                'drop-shadow(0 0 40px #F97316)',
                'drop-shadow(0 0 20px #ff0000)'
              ]
            }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
          >
            <rect x="20" y="40" width="60" height="50" fill="#ff0000" stroke="#000" strokeWidth="3" />
            <path d="M 30 40 L 30 25 Q 30 10 50 10 Q 70 10 70 25 L 70 40" fill="none" stroke="#ff0000" strokeWidth="8" />
            <circle cx="50" cy="65" r="8" fill="#000" />
          </motion.svg>
          
          {/* Gaping mouth with torn flesh - screaming effect */}
          <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2">
            {/* Screaming mouth cavity */}
            <motion.div
              animate={{ 
                scaleY: [1, 1.5, 1.2, 1.4, 1],
                scaleX: [1, 0.9, 1.1, 0.95, 1]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
              style={{
                width: '180px',
                height: '220px',
                background: 'radial-gradient(ellipse, #000000 0%, #1a0000 100%)',
                borderRadius: '50%',
                boxShadow: 'inset 0 0 80px #000000, 0 0 60px rgba(139,0,0,0.8)',
                border: '8px solid #330000',
                position: 'relative'
              }}
            >
              {/* Jagged teeth */}
              {Array(12).fill(0).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -3, 0],
                    opacity: [0.9, 1, 0.9]
                  }}
                  transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.05 }}
                  style={{
                    position: 'absolute',
                    top: i < 6 ? '10px' : 'auto',
                    bottom: i >= 6 ? '10px' : 'auto',
                    left: `${(i % 6) * 28 + 10}px`,
                    width: '20px',
                    height: '40px',
                    background: 'linear-gradient(180deg, #e0e0e0 0%, #808080 100%)',
                    clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                    boxShadow: '0 0 5px rgba(139,0,0,0.5)'
                  }}
                />
              ))}
              
              {/* Blood dripping from mouth */}
              {Array(5).fill(0).map((_, i) => (
                <motion.div
                  key={`blood-${i}`}
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ 
                    y: [0, 100, 0],
                    opacity: [1, 0.5, 0, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.4
                  }}
                  style={{
                    position: 'absolute',
                    bottom: '-10px',
                    left: `${i * 35 + 20}px`,
                    width: '8px',
                    height: '30px',
                    background: 'linear-gradient(180deg, #8b0000 0%, #330000 100%)',
                    borderRadius: '0 0 50% 50%',
                    boxShadow: '0 0 10px #8b0000'
                  }}
                />
              ))}
            </motion.div>
          </div>
          
          {/* Demonic horns with glow */}
          <motion.div
            className="absolute -top-20 left-1/4"
            animate={{ 
              rotate: [0, -10, 0],
              filter: [
                'drop-shadow(0 0 20px #ff0000)',
                'drop-shadow(0 0 40px #ff0000)',
                'drop-shadow(0 0 20px #ff0000)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '80px',
              height: '150px',
              background: 'linear-gradient(180deg, #000000 0%, #330000 100%)',
              clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 0 30px #ff0000'
            }}
          />
          <motion.div
            className="absolute -top-20 right-1/4"
            animate={{ 
              rotate: [0, 10, 0],
              filter: [
                'drop-shadow(0 0 20px #ff0000)',
                'drop-shadow(0 0 40px #ff0000)',
                'drop-shadow(0 0 20px #ff0000)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            style={{
              width: '80px',
              height: '150px',
              background: 'linear-gradient(180deg, #000000 0%, #330000 100%)',
              clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              boxShadow: '0 0 30px #ff0000'
            }}
          />
        </motion.div>
      
        {/* Floating ransom message with countdown */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-red-500 font-mono text-3xl font-bold text-center"
          style={{ textShadow: '0 0 30px #ff0000, 0 0 60px #F97316' }}
        >
          YOUR FILES ARE ENCRYPTED<br/>
          PAY 10 BTC TO DECRYPT<br/>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="text-2xl text-orange-500"
          >
            TIME REMAINING: 47:59:58
          </motion.span>
        </motion.div>
        
        {/* Creepy fire particles rising */}
        {Array(20).fill(0).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 0, opacity: 1, x: Math.random() * 900 }}
            animate={{ 
              y: -1100,
              opacity: [1, 0.8, 0],
              scale: [0.5, 1, 0.5]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3
            }}
            className="absolute bottom-0"
            style={{
              width: '10px',
              height: '10px',
              background: 'radial-gradient(circle, #F97316 0%, #ff0000 100%)',
              borderRadius: '50%',
              boxShadow: '0 0 20px #F97316',
              filter: 'blur(2px)'
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export const PhishingHorror = () => {
  useEffect(() => {
    // Whispered stolen credentials
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playWhisper = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 200 + Math.random() * 300;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.8);
    };
    
    const whisperInterval = setInterval(playWhisper, 2000);
    return () => clearInterval(whisperInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Stolen identity - face mask peeling away to reveal static */}
      <div className="relative" style={{ width: '700px', height: '900px' }}>
        {/* User avatar mask - twitching */}
        <motion.div
          animate={{ 
            rotateY: [0, 90, 180],
            x: [0, 100, 200],
            y: [0, -10, 10, -5, 0]
          }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/4 left-1/4"
          style={{
            width: '400px',
            height: '500px',
            background: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)',
            borderRadius: '50% 50% 40% 40%',
            boxShadow: '0 0 100px rgba(59, 130, 246, 0.8)',
            border: '4px solid #3b82f6'
          }}
        >
          {/* Generic user icon - glitching */}
          <motion.svg 
            className="absolute inset-0" 
            viewBox="0 0 100 100"
            animate={{
              opacity: [1, 0.8, 1],
              x: [0, -2, 2, 0]
            }}
            transition={{ duration: 0.2, repeat: Infinity }}
          >
            <circle cx="50" cy="35" r="20" fill="#1e293b" />
            <path d="M 20 80 Q 50 60 80 80" fill="#1e293b" />
          </motion.svg>
        </motion.div>
        
        {/* Static/corrupted face underneath - screaming */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0, 1, 0, 1],
            scale: [1, 1.1, 1, 1.05, 1]
          }}
          transition={{ duration: 0.2, repeat: Infinity }}
          className="absolute top-1/4 right-1/4"
          style={{
            width: '400px',
            height: '500px',
            background: 'repeating-linear-gradient(0deg, #fff 0px, #000 2px, #fff 4px)',
            borderRadius: '50% 50% 40% 40%',
            boxShadow: '0 0 100px rgba(239, 68, 68, 0.8)',
            filter: 'contrast(300%)'
          }}
        >
          {/* Screaming mouth in static */}
          <motion.div
            animate={{ scaleY: [1, 1.5, 1] }}
            transition={{ duration: 0.3, repeat: Infinity }}
            className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2"
            style={{
              width: '80px',
              height: '100px',
              background: '#000000',
              borderRadius: '50%'
            }}
          />
        </motion.div>
        
        {/* Warning text with glitch */}
        <motion.div
          animate={{ 
            opacity: [0, 1, 0, 1, 0],
            x: [-5, 5, -3, 3, 0]
          }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-blue-500 font-mono text-4xl font-bold text-center"
          style={{ textShadow: '0 0 30px #3b82f6, 0 0 60px #8B5CF6' }}
        >
          CREDENTIALS STOLEN<br/>
          IDENTITY COMPROMISED
        </motion.div>
        
        {/* Floating stolen data */}
        <motion.div
          animate={{ 
            y: [0, -50, -100],
            opacity: [0, 1, 0]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-purple-500 font-mono text-sm"
          style={{ textShadow: '0 0 10px #8B5CF6' }}
        >
          password: ******** | email: user@domain.com
        </motion.div>
        
        {/* Veins spreading across screen like infection */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
          {Array(8).fill(0).map((_, i) => (
            <motion.path
              key={i}
              d={`M ${Math.random() * 700} 0 Q ${Math.random() * 700} ${Math.random() * 450} ${Math.random() * 700} 900`}
              stroke="#8B5CF6"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: i * 0.2 }}
              style={{
                filter: 'drop-shadow(0 0 5px #8B5CF6)'
              }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export const DDoSFlood = () => {
  useEffect(() => {
    // Overwhelming static/white noise
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playStatic = () => {
      const bufferSize = audioContext.sampleRate * 0.1;
      const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const source = audioContext.createBufferSource();
      const gainNode = audioContext.createGain();
      source.buffer = buffer;
      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      gainNode.gain.value = 0.05;
      source.start();
    };
    
    const staticInterval = setInterval(playStatic, 500);
    return () => clearInterval(staticInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Thousands of decaying corpse faces flooding the screen */}
      <div className="absolute inset-0">
        {Array(50).fill(0).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: -100,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: window.innerHeight + 100,
              rotate: Math.random() * 360
            }}
            transition={{ 
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
            className="absolute"
            style={{
              width: '100px',
              height: '120px',
              background: 'radial-gradient(circle, #7c3aed 0%, #4c1d95 100%)',
              borderRadius: '50% 50% 40% 40%',
              boxShadow: '0 0 40px #7c3aed',
              opacity: 0.7,
              position: 'relative'
            }}
          >
            {/* Sunken, hollow eye sockets with decay */}
            <div className="absolute top-1/3 left-1/4 w-8 h-10" style={{
              background: 'radial-gradient(circle, #000000 0%, #1a0a1a 100%)',
              borderRadius: '50%',
              boxShadow: 'inset 0 0 15px #000000'
            }} />
            <div className="absolute top-1/3 right-1/4 w-8 h-10" style={{
              background: 'radial-gradient(circle, #000000 0%, #1a0a1a 100%)',
              borderRadius: '50%',
              boxShadow: 'inset 0 0 15px #000000'
            }} />
            
            {/* Gaping screaming mouth with visible throat */}
            <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-10 h-16" style={{
              background: 'radial-gradient(ellipse, #000000 0%, #1a0000 100%)',
              borderRadius: '50%',
              boxShadow: 'inset 0 0 20px #000000'
            }} />
            
            {/* Decay marks and wounds */}
            <div className="absolute top-1/2 left-1/4 w-4 h-6" style={{
              background: '#330000',
              borderRadius: '30%',
              opacity: 0.6
            }} />
            <div className="absolute top-2/3 right-1/3 w-3 h-5" style={{
              background: '#330000',
              borderRadius: '40%',
              opacity: 0.5
            }} />
          </motion.div>
        ))}
      </div>
      
      {/* DDoS warning */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 0.3, repeat: Infinity }}
        className="relative z-10 text-purple-500 font-mono text-6xl font-black text-center"
        style={{ textShadow: '0 0 50px #7c3aed' }}
      >
        DDoS ATTACK<br/>
        SYSTEM OVERLOAD<br/>
        <div className="mt-4 flex justify-center gap-1">
          {Array(20).fill(0).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                scaleY: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 0.3,
                repeat: Infinity,
                delay: i * 0.05
              }}
              style={{
                width: '12px',
                height: '40px',
                background: 'linear-gradient(180deg, #7c3aed 0%, #4c1d95 100%)',
                boxShadow: '0 0 10px #7c3aed'
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export const ZeroDayExploit = () => {
  useEffect(() => {
    // Distorted reality-breaking sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playGlitch = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 100 + Math.random() * 800;
      oscillator.type = 'square';
      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    };
    
    const glitchInterval = setInterval(playGlitch, 150);
    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Reality-breaking creature phasing through firewalls */}
      <div className="relative" style={{ width: '800px', height: '1000px' }}>
        {/* Glitching entity with torn reality */}
        <motion.div
          animate={{
            x: [-50, 50, -30, 30, 0],
            y: [-30, 30, -20, 20, 0],
            scaleX: [1, 1.2, 0.8, 1.1, 1],
            scaleY: [1, 0.8, 1.2, 0.9, 1]
          }}
          transition={{ duration: 0.1, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            width: '600px',
            height: '800px',
            background: 'linear-gradient(45deg, #eab308 0%, #ca8a04 50%, #000000 100%)',
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            boxShadow: '0 0 150px #eab308, inset 0 0 100px rgba(0,0,0,0.8)',
            filter: 'contrast(200%)'
          }}
        >
          {/* Glitch layers */}
          <motion.div
            animate={{ opacity: [0, 1, 0], x: [-20, 20, -10, 10, 0] }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="absolute inset-0 bg-red-500 mix-blend-screen"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 33%, 0 33%)' }}
          />
          <motion.div
            animate={{ opacity: [0, 1, 0], x: [20, -20, 10, -10, 0] }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="absolute inset-0 bg-cyan-500 mix-blend-screen"
            style={{ clipPath: 'polygon(0 66%, 100% 66%, 100% 100%, 0 100%)' }}
          />
          
          {/* Hollow void eyes with reality tears */}
          <motion.div 
            className="absolute top-1/3 left-1/4"
            animate={{
              scaleX: [1, 1.3, 0.7, 1],
              scaleY: [1, 0.7, 1.3, 1]
            }}
            transition={{ duration: 0.2, repeat: Infinity }}
            style={{
              width: '100px',
              height: '120px',
              background: 'radial-gradient(circle, #000000 0%, transparent 100%)',
              boxShadow: 'inset 0 0 60px #eab308',
              position: 'relative'
            }}
          >
            {/* Cracks spreading from eye */}
            <svg className="absolute inset-0" width="100%" height="100%">
              <motion.path
                d="M 50 60 L 20 100"
                stroke="#eab308"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.path
                d="M 50 60 L 80 90"
                stroke="#eab308"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
            </svg>
          </motion.div>
          <motion.div 
            className="absolute top-1/3 right-1/4"
            animate={{
              scaleX: [1, 0.7, 1.3, 1],
              scaleY: [1, 1.3, 0.7, 1]
            }}
            transition={{ duration: 0.2, repeat: Infinity }}
            style={{
              width: '100px',
              height: '120px',
              background: 'radial-gradient(circle, #000000 0%, transparent 100%)',
              boxShadow: 'inset 0 0 60px #eab308',
              position: 'relative'
            }}
          >
            {/* Cracks spreading from eye */}
            <svg className="absolute inset-0" width="100%" height="100%">
              <motion.path
                d="M 50 60 L 80 100"
                stroke="#eab308"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5 }}
              />
              <motion.path
                d="M 50 60 L 20 90"
                stroke="#eab308"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              />
            </svg>
          </motion.div>
          
          {/* Torn flesh/reality wounds */}
          {Array(6).fill(0).map((_, i) => (
            <motion.div
              key={i}
              animate={{
                opacity: [0, 0.8, 0],
                scale: [0.5, 1.2, 0.5]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2
              }}
              style={{
                position: 'absolute',
                top: `${Math.random() * 80}%`,
                left: `${Math.random() * 80}%`,
                width: '40px',
                height: '60px',
                background: 'linear-gradient(45deg, #eab308 0%, #000000 100%)',
                clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                boxShadow: '0 0 20px #eab308',
                filter: 'blur(1px)'
              }}
            />
          ))}
        </motion.div>
      </div>
      
      {/* Exploit code fragments */}
      <motion.div
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-yellow-500 font-mono text-3xl font-bold text-center"
        style={{ textShadow: '0 0 30px #eab308' }}
      >
        CVE-2024-XXXXX<br/>
        ZERO-DAY EXPLOIT ACTIVE<br/>
        FIREWALL BYPASSED
      </motion.div>
    </div>
  );
};

export const BotnetZombies = () => {
  useEffect(() => {
    // Synchronized mechanical groaning
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playGroan = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 80 + Math.random() * 40;
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0.06, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 1);
    };
    
    const groanInterval = setInterval(playGroan, 2000);
    return () => clearInterval(groanInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Synchronized shambling zombies with dead pixel eyes */}
      <div className="absolute inset-0 grid grid-cols-5 gap-4 p-8">
        {Array(15).fill(0).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -20, 0],
              rotate: [-5, 5, -5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: (i % 5) * 0.2
            }}
            className="relative"
            style={{
              width: '200px',
              height: '300px',
              background: 'linear-gradient(180deg, #374151 0%, #1f2937 100%)',
              borderRadius: '20% 20% 40% 40%',
              boxShadow: '0 0 60px rgba(107, 114, 128, 0.8)',
              border: '3px solid #6b7280',
              position: 'relative'
            }}
          >
            {/* Dead pixel eyes with glitch */}
            <motion.div 
              className="absolute top-1/3 left-1/4 w-8 h-8 bg-gray-900 border-2 border-gray-600"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, delay: Math.random() }}
            />
            <motion.div 
              className="absolute top-1/3 right-1/4 w-8 h-8 bg-gray-900 border-2 border-gray-600"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, delay: Math.random() }}
            />
            
            {/* Slack jaw with decay */}
            <motion.div
              animate={{ scaleY: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
              className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2"
              style={{
                width: '40px',
                height: '50px',
                background: 'radial-gradient(ellipse, #000000 0%, #1f2937 100%)',
                borderRadius: '50%',
                border: '2px solid #374151'
              }}
            />
            
            {/* Decay patches */}
            <div className="absolute top-1/2 left-1/4 w-6 h-8" style={{
              background: '#1f2937',
              opacity: 0.6,
              borderRadius: '30%'
            }} />
            
            {/* Network connection lines - pulsing */}
            <svg className="absolute -top-10 left-1/2 transform -translate-x-1/2" width="100" height="50">
              <motion.line 
                x1="50" 
                y1="0" 
                x2="50" 
                y2="50" 
                stroke="#6b7280" 
                strokeWidth="2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: (i % 5) * 0.2 }}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    
    {/* Botnet warning */}
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1, repeat: Infinity }}
      className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-gray-400 font-mono text-5xl font-black text-center z-10"
      style={{ textShadow: '0 0 40px #6b7280' }}
    >
      BOTNET DETECTED<br/>
      10,000+ INFECTED HOSTS
    </motion.div>
  </div>
  );
};

export const SQLInjectionTentacles = () => {
  useEffect(() => {
    // Wet, slithering sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playSlither = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 150 + Math.random() * 200;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.04, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    };
    
    const slitherInterval = setInterval(playSlither, 800);
    return () => clearInterval(slitherInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* SQL injection tentacles wrapping around screen */}
      <div className="absolute inset-0">
        {/* Organic tentacles from all sides */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: i * 0.2 }}
            className="absolute"
            style={{
              left: `${i * 20}%`,
              top: 0,
              width: '100px',
              height: '100%'
            }}
          >
            <svg width="100%" height="100%" className="absolute inset-0">
              {/* Main tentacle body */}
              <motion.path
                d={`M 50 0 Q ${Math.random() * 100} ${Math.random() * 500} 50 ${window.innerHeight}`}
                stroke="#10b981"
                strokeWidth="25"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: 0.8,
                  strokeWidth: [25, 30, 25]
                }}
                transition={{ 
                  pathLength: { duration: 1.5, delay: i * 0.1 },
                  strokeWidth: { duration: 2, repeat: Infinity }
                }}
                style={{
                  filter: 'drop-shadow(0 0 20px #10b981)',
                  strokeLinecap: 'round'
                }}
              />
              
              {/* Suction cups along tentacle */}
              {Array(8).fill(0).map((_, j) => (
                <motion.circle
                  key={j}
                  cx="50"
                  cy={j * 120 + 60}
                  r="8"
                  fill="#0a4d2e"
                  stroke="#10b981"
                  strokeWidth="2"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1, 0.8, 1] }}
                  transition={{ 
                    duration: 0.5, 
                    delay: i * 0.1 + j * 0.1 
                  }}
                  style={{
                    filter: 'drop-shadow(0 0 5px #10b981)'
                  }}
                />
              ))}
            </svg>
          </motion.div>
        ))}
      </div>
    
    {/* SQL injection code */}
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 0.5, repeat: Infinity }}
      className="relative z-10 text-green-500 font-mono text-4xl font-bold text-center"
      style={{ textShadow: '0 0 40px #10b981' }}
    >
      SQL INJECTION DETECTED<br/>
      <span className="text-2xl">
        ' OR '1'='1' --<br/>
        DATABASE COMPROMISED<br/>
        EXTRACTING ALL RECORDS...
      </span>
    </motion.div>
  </div>
  );
};

export const CryptojackerGhost = () => {
  useEffect(() => {
    // Ethereal draining sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playDrain = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 300;
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.03, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 2);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 2);
    };
    
    const drainInterval = setInterval(playDrain, 3000);
    return () => clearInterval(drainInterval);
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Translucent ghost draining resources with empty eye sockets */}
      <motion.div
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.1, 1],
          y: [0, -30, 0]
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="relative"
        style={{ width: '600px', height: '800px' }}
      >
      {/* Ghost body */}
      <div 
        style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(ellipse at top, rgba(251, 191, 36, 0.6) 0%, rgba(217, 119, 6, 0.3) 100%)',
          clipPath: 'polygon(50% 0%, 80% 10%, 90% 30%, 95% 60%, 85% 80%, 75% 90%, 65% 95%, 55% 100%, 45% 100%, 35% 95%, 25% 90%, 15% 80%, 5% 60%, 10% 30%, 20% 10%)',
          boxShadow: '0 0 150px rgba(251, 191, 36, 0.8), inset 0 0 100px rgba(0, 0, 0, 0.5)',
          filter: 'blur(2px)'
        }}
      >
        {/* Empty eye sockets with void */}
        <motion.div 
          className="absolute top-1/3 left-1/4"
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              'inset 0 0 40px #000000',
              'inset 0 0 60px #fbbf24',
              'inset 0 0 40px #000000'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            width: '80px',
            height: '100px',
            background: 'radial-gradient(circle, #000000 0%, transparent 100%)',
            borderRadius: '50%'
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4"
          animate={{
            scale: [1, 1.1, 1],
            boxShadow: [
              'inset 0 0 40px #000000',
              'inset 0 0 60px #fbbf24',
              'inset 0 0 40px #000000'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          style={{
            width: '80px',
            height: '100px',
            background: 'radial-gradient(circle, #000000 0%, transparent 100%)',
            borderRadius: '50%'
          }}
        />
        
        {/* Energy being drained upward - multiple streams */}
        {Array(5).fill(0).map((_, i) => (
          <motion.div
            key={i}
            animate={{ y: [50, -200], opacity: [1, 0] }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              delay: i * 0.4
            }}
            className="absolute top-2/3 transform -translate-x-1/2"
            style={{ left: `${30 + i * 10}%` }}
          >
            <svg width="30" height="100" viewBox="0 0 30 100">
              <motion.path
                d="M 15 100 Q 10 50 15 0"
                stroke="#fbbf24"
                strokeWidth="3"
                fill="none"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{
                  filter: 'drop-shadow(0 0 10px #fbbf24)'
                }}
              />
            </svg>
          </motion.div>
        ))}
        
        {/* Wispy trails */}
        {Array(8).fill(0).map((_, i) => (
          <motion.div
            key={`wisp-${i}`}
            animate={{
              y: [0, -100, -200],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.3
            }}
            style={{
              position: 'absolute',
              bottom: '20%',
              left: `${20 + i * 10}%`,
              width: '20px',
              height: '40px',
              background: 'linear-gradient(180deg, rgba(251, 191, 36, 0.6) 0%, transparent 100%)',
              borderRadius: '50%',
              filter: 'blur(3px)'
            }}
          />
        ))}
      </div>
    </motion.div>
    
    {/* Resource drain warning */}
    <motion.div
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 1, repeat: Infinity }}
      className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-yellow-500 font-mono text-4xl font-bold text-center"
      style={{ textShadow: '0 0 30px #fbbf24' }}
    >
      CRYPTOJACKER ACTIVE<br/>
      CPU: 100% | MINING FOR ATTACKER
    </motion.div>
  </div>
  );
};

export const PrivilegeEscalationNightmare = () => {
  useEffect(() => {
    // Deep rumbling growth sound
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const playRumble = () => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.frequency.value = 40;
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 2);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 2);
    };
    
    playRumble();
  }, []);

  return (
    <div className="relative w-screen h-screen bg-black flex items-center justify-center">
      {/* Entity growing impossibly large */}
      <motion.div
        initial={{ scale: 0.1 }}
        animate={{ scale: [0.1, 5, 10] }}
        transition={{ duration: 2 }}
        className="relative"
        style={{
          width: '400px',
          height: '500px',
          background: 'radial-gradient(circle, #dc2626 0%, #7f1d1d 100%)',
          borderRadius: '50% 50% 40% 40%',
          boxShadow: '0 0 300px #dc2626, inset 0 0 150px rgba(0,0,0,0.8)',
          border: '5px solid #991b1b',
          position: 'relative'
        }}
      >
        {/* Crown symbol (admin privileges) - pulsing */}
        <motion.svg 
          className="absolute -top-20 left-1/2 transform -translate-x-1/2" 
          width="200" 
          height="100" 
          viewBox="0 0 100 50"
          animate={{
            filter: [
              'drop-shadow(0 0 20px #fbbf24)',
              'drop-shadow(0 0 40px #F97316)',
              'drop-shadow(0 0 20px #fbbf24)'
            ]
          }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <polygon points="10,40 25,10 50,25 75,10 90,40" fill="#fbbf24" stroke="#000" strokeWidth="2" />
          <circle cx="25" cy="10" r="5" fill="#dc2626" />
          <circle cx="50" cy="25" r="5" fill="#dc2626" />
          <circle cx="75" cy="10" r="5" fill="#dc2626" />
        </motion.svg>
        
        {/* Glowing red eyes with veins */}
        <motion.div 
          className="absolute top-1/3 left-1/4"
          animate={{
            boxShadow: [
              '0 0 80px #ff0000',
              '0 0 120px #F97316',
              '0 0 80px #ff0000'
            ]
          }}
          transition={{ duration: 1, repeat: Infinity }}
          style={{
            width: '60px',
            height: '80px',
            background: 'radial-gradient(circle, #ff0000 0%, #000000 100%)',
            position: 'relative'
          }}
        >
          {/* Blood vessels */}
          <svg className="absolute inset-0" width="100%" height="100%">
            <path d="M 30 0 L 30 80" stroke="#8b0000" strokeWidth="2" opacity="0.6" />
            <path d="M 0 40 L 60 40" stroke="#8b0000" strokeWidth="2" opacity="0.6" />
          </svg>
        </motion.div>
        <motion.div 
          className="absolute top-1/3 right-1/4"
          animate={{
            boxShadow: [
              '0 0 80px #ff0000',
              '0 0 120px #F97316',
              '0 0 80px #ff0000'
            ]
          }}
          transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
          style={{
            width: '60px',
            height: '80px',
            background: 'radial-gradient(circle, #ff0000 0%, #000000 100%)',
            position: 'relative'
          }}
        >
          {/* Blood vessels */}
          <svg className="absolute inset-0" width="100%" height="100%">
            <path d="M 30 0 L 30 80" stroke="#8b0000" strokeWidth="2" opacity="0.6" />
            <path d="M 0 40 L 60 40" stroke="#8b0000" strokeWidth="2" opacity="0.6" />
          </svg>
        </motion.div>
        
        {/* Pulsing veins spreading across body */}
        <svg className="absolute inset-0" width="100%" height="100%">
          {Array(12).fill(0).map((_, i) => (
            <motion.path
              key={i}
              d={`M ${Math.random() * 400} 0 Q ${Math.random() * 400} ${Math.random() * 250} ${Math.random() * 400} 500`}
              stroke="#8b0000"
              strokeWidth="3"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: i * 0.1 }}
              style={{ opacity: 0.4 }}
            />
          ))}
        </svg>
      </motion.div>
      
      {/* Privilege escalation warning */}
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.3, repeat: Infinity }}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-red-500 font-mono text-5xl font-black text-center z-10"
        style={{ textShadow: '0 0 50px #dc2626' }}
      >
        PRIVILEGE ESCALATION<br/>
        ROOT ACCESS GRANTED<br/>
        SYSTEM COMPROMISED
      </motion.div>
    </div>
  );
};
