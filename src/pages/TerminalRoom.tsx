import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, ArrowLeft, Zap, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { terminalAPI } from '../services/api';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';

interface CommandHistory {
  command: string;
  output: string;
  timestamp: Date;
}

export default function TerminalRoom() {
  const navigate = useNavigate();
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [currentPath, setCurrentPath] = useState('~');
  const [score, setScore] = useState(0);
  const [commandCount, setCommandCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { jumpscareState, triggerJumpscare } = useJumpscare();

  useEffect(() => {
    // Auto-scroll to bottom
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  // Welcome message
  useEffect(() => {
    setHistory([{
      command: '',
      output: `👻 Welcome to the Haunted Terminal Simulator
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎃 Linux Command Training Environment
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🖥️  41 Commands Available!

Type 'tools' to see all 41 available tools
Type 'help' for detailed command descriptions
Type 'tutorial' for a guided learning tour
Type 'clear' to clear the screen

Ready to haunt some commands! 👻
`,
      timestamp: new Date()
    }]);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || loading) return;

    const cmd = command.trim();
    setCommand('');
    setLoading(true);

    try {
      // Handle local commands
      if (cmd === 'clear') {
        setHistory([]);
        setLoading(false);
        return;
      }

      // Send command to backend
      const response = await terminalAPI.executeCommand(cmd, currentPath);
      
      setHistory(prev => [...prev, {
        command: cmd,
        output: response.output,
        timestamp: new Date()
      }]);

      if (response.path) {
        setCurrentPath(response.path);
      }

      if (response.points) {
        setScore(prev => prev + response.points);
      }

      setCommandCount(prev => prev + 1);
    } catch (error: any) {
      // CRITICAL JUMPSCARE on dangerous command!
      if (error.message && error.message.includes('dangerous')) {
        triggerJumpscare('critical');
      } else {
        triggerJumpscare('exploit');
      }
      
      setHistory(prev => [...prev, {
        command: cmd,
        output: `Error: ${error.response?.data?.error || 'Command execution failed'}`,
        timestamp: new Date()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // TODO: Add command history navigation with up/down arrows
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      // Navigate to previous command
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      // Navigate to next command
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      {/* ZOMBIE JUMPSCARE System */}
      <Jumpscare {...jumpscareState} />
      
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/mansion')}
              className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-haunted-green flex items-center gap-2">
                <TerminalIcon className="w-8 h-8" />
                Terminal Simulator
              </h1>
              <p className="text-gray-400">Master Linux commands in a safe environment</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-haunted-orange" />
                <span className="text-white font-semibold">{score} pts</span>
              </div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-haunted-purple" />
                <span className="text-white font-semibold">{commandCount} commands</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="bg-gray-900 rounded-lg border-2 border-haunted-green shadow-2xl overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-gray-800 px-4 py-2 flex items-center gap-2 border-b border-gray-700">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <span className="text-gray-400 text-sm ml-4">ghost@haunthub: {currentPath}</span>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalRef}
            className="p-4 h-[600px] overflow-y-auto font-mono text-sm"
            style={{ backgroundColor: '#0a0a0a' }}
            onClick={() => inputRef.current?.focus()}
          >
            {/* Command History */}
            {history.map((entry, index) => (
              <div key={index} className="mb-4">
                {entry.command && (
                  <div className="flex items-center gap-2 text-haunted-green">
                    <span className="text-haunted-purple">ghost@haunthub</span>
                    <span className="text-gray-500">:</span>
                    <span className="text-haunted-orange">{currentPath}</span>
                    <span className="text-gray-500">$</span>
                    <span>{entry.command}</span>
                  </div>
                )}
                <pre className="text-gray-300 whitespace-pre-wrap mt-1">{entry.output}</pre>
              </div>
            ))}

            {/* Current Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <span className="text-haunted-purple">ghost@haunthub</span>
              <span className="text-gray-500">:</span>
              <span className="text-haunted-orange">{currentPath}</span>
              <span className="text-gray-500">$</span>
              <input
                ref={inputRef}
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                className="flex-1 bg-transparent text-haunted-green outline-none border-none"
                autoFocus
                spellCheck={false}
              />
              {loading && (
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-haunted-green"
                >
                  ▊
                </motion.div>
              )}
            </form>
          </div>
        </div>

        {/* Quick Commands */}
        <div className="mt-4 grid grid-cols-5 gap-2">
          {['tools', 'ls -la', 'pwd', 'whoami', 'help'].map((cmd) => (
            <button
              key={cmd}
              onClick={() => setCommand(cmd)}
              className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded text-sm text-gray-300 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      </motion.div>

      <HelpChatbot currentRoom="terminal" currentLevel={score} />
    </div>
  );
}
