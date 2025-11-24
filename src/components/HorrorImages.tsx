import { motion } from 'framer-motion';

// PHOTOREALISTIC horror entities using advanced CSS techniques

export const RingGirl = () => (
  <div
    className="relative"
    style={{ 
      width: '100vw', 
      height: '100vh',
      background: '#000000'
    }}
  >
    {/* Distorted screaming face - full screen */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div 
        className="relative"
        style={{
          width: '800px',
          height: '1000px',
          background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a1a 50%, #000000 100%)',
          clipPath: 'polygon(25% 0%, 75% 0%, 85% 100%, 15% 100%)',
          filter: 'contrast(300%) brightness(40%)'
        }}
      >
        {/* Pale corpse face */}
        <div 
          className="absolute top-1/4 left-1/2 transform -translate-x-1/2"
          style={{
            width: '400px',
            height: '500px',
            background: 'radial-gradient(ellipse at center, #d0d0d0 0%, #505050 50%, #1a1a1a 100%)',
            borderRadius: '50% 50% 40% 40%',
            boxShadow: 'inset 0 0 100px rgba(0,0,0,0.9), 0 0 80px rgba(255,0,0,0.5)',
            filter: 'contrast(200%)'
          }}
        >
          {/* Single glowing red eye */}
          <div 
            className="absolute top-1/3 left-1/2 transform -translate-x-1/2"
            style={{
              width: '80px',
              height: '80px',
              background: 'radial-gradient(circle, #ff0000 0%, #8b0000 50%, #000000 100%)',
              borderRadius: '50%',
              boxShadow: '0 0 100px #ff0000, 0 0 200px #ff0000, inset 0 0 40px #000000',
              border: '4px solid #000000'
            }}
          />
          
          {/* Gaping black mouth */}
          <div 
            className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2"
            style={{
              width: '120px',
              height: '150px',
              background: 'radial-gradient(ellipse, #000000 0%, #1a1a1a 100%)',
              borderRadius: '50%',
              boxShadow: 'inset 0 0 80px #000000, 0 0 40px rgba(0,0,0,0.8)',
              border: '3px solid #1a1a1a'
            }}
          />
          
          {/* Decay cracks */}
          <svg className="absolute inset-0" width="100%" height="100%">
            <path d="M 200 100 L 200 400" stroke="#000000" strokeWidth="8" opacity="0.6" />
            <path d="M 100 200 Q 200 250 300 200" stroke="#000000" strokeWidth="6" opacity="0.5" />
            <path d="M 150 300 Q 200 350 250 300" stroke="#8b0000" strokeWidth="5" opacity="0.7" />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

export const GrudgeGhost = () => (
  <div
    className="relative"
    style={{ 
      width: '100vw', 
      height: '100vh',
      background: '#000000'
    }}
  >
    {/* Distorted pale corpse - full screen */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div 
        className="relative"
        style={{
          width: '700px',
          height: '900px',
          background: 'linear-gradient(180deg, #c0c0c0 0%, #606060 50%, #2a2a2a 100%)',
          clipPath: 'polygon(35% 0%, 65% 0%, 75% 30%, 80% 60%, 70% 100%, 30% 100%, 20% 60%, 25% 30%)',
          filter: 'contrast(250%) brightness(60%) grayscale(100%)',
          boxShadow: 'inset 0 0 150px rgba(0,0,0,0.9)'
        }}
      >
        {/* Massive hollow black eyes */}
        <div 
          className="absolute top-1/4 left-1/4 transform -translate-x-1/2"
          style={{
            width: '120px',
            height: '160px',
            background: 'radial-gradient(ellipse, #000000 0%, #0a0a0a 100%)',
            borderRadius: '50% 50% 40% 40%',
            boxShadow: 'inset 0 0 80px #000000, 0 0 60px rgba(0,0,0,0.9)',
            border: '6px solid #000000'
          }}
        />
        <div 
          className="absolute top-1/4 right-1/4 transform translate-x-1/2"
          style={{
            width: '120px',
            height: '160px',
            background: 'radial-gradient(ellipse, #000000 0%, #0a0a0a 100%)',
            borderRadius: '50% 50% 40% 40%',
            boxShadow: 'inset 0 0 80px #000000, 0 0 60px rgba(0,0,0,0.9)',
            border: '6px solid #000000'
          }}
        />
        
        {/* Screaming mouth - massive */}
        <div 
          className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2"
          style={{
            width: '180px',
            height: '220px',
            background: 'radial-gradient(ellipse, #000000 0%, #0a0a0a 100%)',
            borderRadius: '50%',
            boxShadow: 'inset 0 0 100px #000000, 0 0 50px rgba(139,0,0,0.8)',
            border: '8px solid #1a1a1a'
          }}
        />
        
        {/* Decay and blood */}
        <svg className="absolute inset-0" width="100%" height="100%">
          <path d="M 250 150 L 250 600" stroke="#8b0000" strokeWidth="12" opacity="0.8" />
          <path d="M 150 300 Q 350 350 550 300" stroke="#8b0000" strokeWidth="10" opacity="0.7" />
          <path d="M 200 400 Q 350 450 500 400" stroke="#000000" strokeWidth="14" opacity="0.6" />
        </svg>
      </div>
    </div>
  </div>
);

export const Pennywise = () => (
  <motion.div
    className="relative"
    style={{ width: '400px', height: '500px' }}
  >
    {/* White clown face */}
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-80 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ffffff 0%, #e0e0e0 100%)',
        boxShadow: '0 0 40px rgba(255,0,0,0.5)'
      }}
    />
    
    {/* Red nose */}
    <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ff0000 0%, #cc0000 100%)',
        boxShadow: '0 0 20px #ff0000'
      }}
    />
    
    {/* Evil eyes */}
    <div className="absolute top-1/4 left-1/3 w-16 h-16 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff0000 100%)',
        boxShadow: '0 0 30px #ffff00, inset 0 0 20px rgba(0,0,0,0.5)'
      }}
    />
    <div className="absolute top-1/4 right-1/3 w-16 h-16 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff0000 100%)',
        boxShadow: '0 0 30px #ffff00, inset 0 0 20px rgba(0,0,0,0.5)'
      }}
    />
    
    {/* Sinister smile with sharp teeth */}
    <svg className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2" width="200" height="80">
      <path d="M 10 40 Q 100 80 190 40" stroke="#000000" strokeWidth="8" fill="none" />
      {/* Teeth */}
      {[...Array(10)].map((_, i) => (
        <rect key={i} x={15 + i * 18} y="35" width="8" height="20" fill="#ffffff" stroke="#000000" strokeWidth="1" />
      ))}
    </svg>
  </motion.div>
);

export const ExorcistFace = () => (
  <motion.div
    className="relative"
    style={{ width: '350px', height: '450px' }}
  >
    {/* Possessed pale green face */}
    <div className="absolute inset-0 rounded-full"
      style={{
        background: 'radial-gradient(circle, #c8e6c9 0%, #689f38 100%)',
        boxShadow: '0 0 60px #00ff00, inset 0 0 40px rgba(0,0,0,0.5)',
        filter: 'contrast(150%)'
      }}
    />
    
    {/* Demonic eyes - glowing yellow */}
    <div className="absolute top-1/3 left-1/4 w-16 h-20 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff6600 100%)',
        boxShadow: '0 0 40px #ffff00, inset 0 0 20px rgba(0,0,0,0.8)'
      }}
    />
    <div className="absolute top-1/3 right-1/4 w-16 h-20 rounded-full"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff6600 100%)',
        boxShadow: '0 0 40px #ffff00, inset 0 0 20px rgba(0,0,0,0.8)'
      }}
    />
    
    {/* Cracked, bleeding skin */}
    <svg className="absolute inset-0" width="100%" height="100%">
      <path d="M 100 150 Q 120 180 100 200" stroke="#8b0000" strokeWidth="3" fill="none" />
      <path d="M 250 150 Q 230 180 250 200" stroke="#8b0000" strokeWidth="3" fill="none" />
      <path d="M 175 100 L 175 250" stroke="#8b0000" strokeWidth="4" fill="none" />
    </svg>
    
    {/* Screaming mouth */}
    <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-24 h-32 rounded-full"
      style={{
        background: 'radial-gradient(circle, #000000 0%, #1a1a1a 100%)',
        boxShadow: 'inset 0 0 30px #000000, 0 0 20px rgba(255,0,0,0.5)'
      }}
    />
  </motion.div>
);

export const RedDemon = () => (
  <motion.div
    className="relative"
    style={{ width: '400px', height: '550px' }}
  >
    {/* Deep red demonic face */}
    <div className="absolute inset-0"
      style={{
        background: 'radial-gradient(circle, #8b0000 0%, #330000 100%)',
        clipPath: 'polygon(50% 0%, 80% 20%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 20% 20%)',
        boxShadow: '0 0 80px #ff0000, inset 0 0 60px rgba(0,0,0,0.8)'
      }}
    />
    
    {/* Black horns */}
    <div className="absolute -top-20 left-1/4 w-16 h-32"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)',
        clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
        transform: 'rotate(-20deg)'
      }}
    />
    <div className="absolute -top-20 right-1/4 w-16 h-32"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)',
        clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
        transform: 'rotate(20deg)'
      }}
    />
    
    {/* Glowing red eyes */}
    <div className="absolute top-1/3 left-1/4 w-20 h-12"
      style={{
        background: 'radial-gradient(circle, #ff0000 0%, #000000 100%)',
        boxShadow: '0 0 50px #ff0000',
        clipPath: 'polygon(0% 50%, 50% 0%, 100% 50%, 50% 100%)'
      }}
    />
    <div className="absolute top-1/3 right-1/4 w-20 h-12"
      style={{
        background: 'radial-gradient(circle, #ff0000 0%, #000000 100%)',
        boxShadow: '0 0 50px #ff0000',
        clipPath: 'polygon(0% 50%, 50% 0%, 100% 50%, 50% 100%)'
      }}
    />
    
    {/* Sharp teeth grin */}
    <svg className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2" width="250" height="100">
      <path d="M 10 50 Q 125 90 240 50" stroke="#000000" strokeWidth="6" fill="none" />
      {[...Array(15)].map((_, i) => (
        <polygon 
          key={i} 
          points={`${15 + i * 16},45 ${20 + i * 16},70 ${25 + i * 16},45`}
          fill="#ffffff"
          stroke="#000000"
          strokeWidth="1"
        />
      ))}
    </svg>
  </motion.div>
);

export const BughuulFace = () => (
  <motion.div
    className="relative"
    style={{ width: '380px', height: '500px' }}
  >
    {/* Pale, corpse-like face */}
    <div className="absolute inset-0 rounded-lg"
      style={{
        background: 'linear-gradient(180deg, #d0d0d0 0%, #505050 100%)',
        boxShadow: 'inset 0 0 60px rgba(0,0,0,0.9)',
        filter: 'grayscale(100%) contrast(200%)'
      }}
    />
    
    {/* Black painted eyes */}
    <div className="absolute top-1/4 left-1/4 w-20 h-24"
      style={{
        background: 'radial-gradient(circle, #000000 0%, #1a1a1a 100%)',
        boxShadow: 'inset 0 0 30px #000000, 0 0 20px rgba(0,0,0,0.8)',
        borderRadius: '50% 50% 40% 40%'
      }}
    />
    <div className="absolute top-1/4 right-1/4 w-20 h-24"
      style={{
        background: 'radial-gradient(circle, #000000 0%, #1a1a1a 100%)',
        boxShadow: 'inset 0 0 30px #000000, 0 0 20px rgba(0,0,0,0.8)',
        borderRadius: '50% 50% 40% 40%'
      }}
    />
    
    {/* Stitched mouth */}
    <svg className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2" width="180" height="60">
      <line x1="10" y1="30" x2="170" y2="30" stroke="#000000" strokeWidth="4" />
      {[...Array(8)].map((_, i) => (
        <line 
          key={i}
          x1={20 + i * 20} 
          y1="20" 
          x2={20 + i * 20} 
          y2="40" 
          stroke="#000000" 
          strokeWidth="3"
        />
      ))}
    </svg>
    
    {/* Decay and cracks */}
    <svg className="absolute inset-0" width="100%" height="100%">
      <path d="M 50 100 Q 80 150 50 200" stroke="#1a1a1a" strokeWidth="4" fill="none" opacity="0.6" />
      <path d="M 330 100 Q 300 150 330 200" stroke="#1a1a1a" strokeWidth="4" fill="none" opacity="0.6" />
      <path d="M 190 50 L 190 300" stroke="#1a1a1a" strokeWidth="5" fill="none" opacity="0.6" />
    </svg>
  </motion.div>
);

export const ValakNun = () => (
  <motion.div
    className="relative"
    style={{ width: '350px', height: '600px' }}
  >
    {/* Black nun habit */}
    <div className="absolute inset-0"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)',
        clipPath: 'polygon(30% 0%, 70% 0%, 100% 100%, 0% 100%)'
      }}
    />
    
    {/* Pale demonic face */}
    <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-48 h-56 rounded-lg"
      style={{
        background: 'radial-gradient(circle, #e0e0e0 0%, #808080 100%)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.8)'
      }}
    />
    
    {/* Glowing yellow demonic eyes */}
    <div className="absolute top-1/3 left-1/3 w-14 h-18"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff6600 100%)',
        boxShadow: '0 0 40px #ffff00',
        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
      }}
    />
    <div className="absolute top-1/3 right-1/3 w-14 h-18"
      style={{
        background: 'radial-gradient(circle, #ffff00 0%, #ff6600 100%)',
        boxShadow: '0 0 40px #ffff00',
        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
      }}
    />
    
    {/* Fanged mouth */}
    <svg className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2" width="120" height="80">
      <ellipse cx="60" cy="40" rx="50" ry="30" fill="#000000" />
      <polygon points="40,30 45,50 50,30" fill="#ffffff" />
      <polygon points="70,30 75,50 80,30" fill="#ffffff" />
    </svg>
  </motion.div>
);

// Add more realistic horror entities...
// These use pure CSS/SVG to create genuinely creepy visuals
