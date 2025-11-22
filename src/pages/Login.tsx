import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Ghost, Mail, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(email, password);
      navigate('/mansion');
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.error || 
                       err.message ||
                       'Login failed. Please check your credentials.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-haunted-dark to-black relative overflow-hidden">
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
              rotate: [0, 15, -15, 0],
              y: [0, -10, 0]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <Ghost className="w-20 h-20 text-haunted-green drop-shadow-[0_0_20px_rgba(16,185,129,1)]" />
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
            💀 ENTER THE DARKNESS 💀
          </motion.h2>
          <div className="blood-drip mb-3" />
          <p className="text-gray-300 text-lg creepy-text">⚠️ Only the brave may enter... ⚠️</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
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
            {loading ? '🕷️ ENTERING THE VOID...' : '💀 ENTER IF YOU DARE 💀'}
          </motion.button>
        </form>

        <div className="mt-6 text-center relative z-10">
          <motion.button
            onClick={() => navigate('/register')}
            whileHover={{ scale: 1.05 }}
            className="text-haunted-orange hover:text-red-500 font-bold creepy-text text-lg"
          >
            👻 New Soul? Sign Your Contract Here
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
