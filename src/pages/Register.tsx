import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ghost, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/mansion');
    } catch (err: any) {
      console.error('Registration error:', err);
      const errorMsg = err.response?.data?.error || 
                       err.response?.data?.details?.[0]?.message ||
                       err.message ||
                       'Registration failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-haunted-dark to-black py-12 relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent to-black opacity-50" style={{ zIndex: 0 }} />
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <div className="fog-effect opacity-20" />
      </div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="haunted-card p-10 rounded-2xl nightmare-glow shadow-creature max-w-md w-full mx-4 relative overflow-hidden"
        style={{ zIndex: 10 }}
      >
        <div className="fog-effect opacity-30" />
        
        <div className="text-center mb-8 relative z-10">
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Ghost className="w-20 h-20 text-haunted-orange drop-shadow-[0_0_20px_rgba(249,115,22,1)]" />
          </motion.div>
          <motion.h2 
            className="text-4xl font-black blood-text creepy-text mb-2"
            animate={{ 
              textShadow: [
                '0 0 10px #dc2626, 0 0 20px #dc2626',
                '0 0 20px #dc2626, 0 0 40px #dc2626',
                '0 0 10px #dc2626, 0 0 20px #dc2626'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💀 SIGN YOUR SOUL 💀
          </motion.h2>
          <div className="blood-drip mb-3" />
          <p className="text-gray-300 text-lg creepy-text">⚠️ No turning back... ⚠️</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm font-bold mb-2 text-gray-300 creepy-text">
              <User className="inline-block w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]" />
              YOUR NAME
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-black border-2 border-haunted-purple rounded-lg focus:outline-none focus:border-red-600 transition-all text-white haunted-glow"
              placeholder="The Damned One"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 text-gray-300 creepy-text">
              <Mail className="inline-block w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]" />
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-black border-2 border-haunted-purple rounded-lg focus:outline-none focus:border-red-600 transition-all text-white haunted-glow"
              placeholder="your.soul@haunthub.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 text-gray-300 creepy-text">
              <Lock className="inline-block w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]" />
              SECRET PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-black border-2 border-haunted-purple rounded-lg focus:outline-none focus:border-red-600 transition-all text-white haunted-glow"
              placeholder="••••••••"
              required
              minLength={8}
            />
            <p className="text-xs text-gray-500 mt-1 font-bold">
              ⚠️ Minimum 8 characters required
            </p>
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 text-gray-300 creepy-text">
              <Lock className="inline-block w-5 h-5 mr-2 drop-shadow-[0_0_5px_rgba(139,92,246,0.8)]" />
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 bg-black border-2 border-haunted-purple rounded-lg focus:outline-none focus:border-red-600 transition-all text-white haunted-glow"
              placeholder="••••••••"
              required
              minLength={8}
            />
          </div>

          {error && (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-4 nightmare-glow border-2 border-red-600 rounded-lg text-red-200 text-sm font-bold creepy-text"
            >
              ⚠️ {error}
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={loading}
            className="w-full py-4 eerie-button rounded-xl font-black text-lg nightmare-glow disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '🕷️ BINDING YOUR SOUL...' : '💀 SIGN THE CONTRACT 💀'}
          </motion.button>
        </form>

        <div className="mt-6 text-center relative z-10">
          <motion.button
            onClick={() => navigate('/login')}
            whileHover={{ scale: 1.05 }}
            className="text-haunted-orange hover:text-red-500 font-bold creepy-text text-lg"
          >
            👻 Already Cursed? Enter Here
          </motion.button>
        </div>

        <div className="mt-4 text-center relative z-10">
          <motion.button
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.05 }}
            className="text-gray-400 hover:text-white transition-colors font-bold"
          >
            ← Escape While You Can
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
