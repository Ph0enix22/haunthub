import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, FileSearch, HardDrive, Clock, ArrowLeft, CheckCircle, XCircle, Fingerprint, AlertTriangle, Zap, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Jumpscare, useJumpscare } from '../components/JumpscareSystem';
import HelpChatbot from '../components/HelpChatbot';
import AchievementSystem, { useAchievements } from '../components/AchievementSystem';
import TimedChallenge from '../components/TimedChallenge';

interface Evidence {
  id: string;
  type: 'file' | 'log' | 'memory' | 'network';
  name: string;
  content: string;
  timestamp: string;
  suspicious: boolean;
  description: string;
}

interface ForensicsCase {
  id: string;
  title: string;
  description: string;
  scenario: string;
  evidence: Evidence[];
  questions: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
  timeLimit: number;
}

export default function ForensicsRoom() {
  const navigate = useNavigate();
  const [currentCase, setCurrentCase] = useState<ForensicsCase | null>(null);
  const [selectedEvidence, setSelectedEvidence] = useState<Evidence | null>(null);
  const [foundEvidence, setFoundEvidence] = useState<Set<string>>(new Set());
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [casesSolved, setCasesSolved] = useState(0);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'evidence' | 'timeline'>('evidence');
  const [filterType, setFilterType] = useState<string>('all');
  const [hintsUsed, setHintsUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [showDifficultySelector, setShowDifficultySelector] = useState(false);
  const { jumpscareState, triggerJumpscare } = useJumpscare();
  const { achievements, updateProgress } = useAchievements('forensics');

  useEffect(() => {
    loadCase();
  }, []);

  const loadCase = async (selectedDifficulty?: string) => {
    setLoading(true);
    const difficultyLevel = selectedDifficulty || difficulty;
    try {
      console.log('🔍 Loading forensics case with difficulty:', difficultyLevel);
      const response = await fetch(`http://localhost:3000/api/forensics/case?difficulty=${difficultyLevel}`);
      console.log('📡 Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('📦 Received data:', data);
      
      if (data.success && data.case) {
        console.log('✅ Case loaded successfully:', data.case.title);
        setCurrentCase(data.case);
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setShowResult(false);
        setFoundEvidence(new Set());
        setShowDifficultySelector(false);
      } else {
        console.warn('⚠️ API returned success=false, using fallback');
        loadLocalCase();
      }
    } catch (error) {
      console.error('❌ Error loading case:', error);
      console.log('🔄 Falling back to local case generation');
      loadLocalCase();
    } finally {
      setLoading(false);
    }
  };

  const loadLocalCase = () => {
    // Fallback: Generate a forensics case locally
    const newCase: ForensicsCase = {
      id: 'case_001',
      title: '🔍 The Midnight Breach',
      description: 'A company server was compromised at 2:47 AM. Analyze the evidence to determine how the attacker gained access.',
      scenario: 'Security logs show unusual activity on the web server. Multiple failed login attempts were followed by a successful authentication. Investigate the evidence to piece together the attack.',
      evidence: [
        {
          id: 'ev1',
          type: 'log',
          name: 'access.log',
          content: `192.168.1.100 - - [05/Dec/2024:02:45:12] "POST /login HTTP/1.1" 401
192.168.1.100 - - [05/Dec/2024:02:45:15] "POST /login HTTP/1.1" 401
192.168.1.100 - - [05/Dec/2024:02:45:18] "POST /login HTTP/1.1" 401
192.168.1.100 - - [05/Dec/2024:02:47:23] "POST /login HTTP/1.1" 200
192.168.1.100 - admin [05/Dec/2024:02:47:45] "GET /admin/users HTTP/1.1" 200
192.168.1.100 - admin [05/Dec/2024:02:48:12] "POST /admin/users/export HTTP/1.1" 200`,
          timestamp: '2024-12-05 02:45:12',
          suspicious: true,
          description: 'Web server access logs showing authentication attempts'
        },
        {
          id: 'ev2',
          type: 'file',
          name: 'passwords.txt',
          content: `admin:password123
admin:admin123
admin:P@ssw0rd!
admin:Admin2024
admin:Welcome123`,
          timestamp: '2024-12-05 02:44:30',
          suspicious: true,
          description: 'Suspicious file found in /tmp directory'
        },
        {
          id: 'ev3',
          type: 'network',
          name: 'network_capture.pcap',
          content: `Source: 192.168.1.100
Destination: 10.0.0.50:443
Protocol: HTTPS
Payload: Encrypted user data export (2.3 MB)
Timestamp: 2024-12-05 02:48:15`,
          timestamp: '2024-12-05 02:48:15',
          suspicious: true,
          description: 'Network traffic capture showing data exfiltration'
        },
        {
          id: 'ev4',
          type: 'log',
          name: 'system.log',
          content: `[2024-12-05 02:30:15] INFO: System backup completed
[2024-12-05 02:35:22] INFO: Scheduled maintenance task executed
[2024-12-05 02:40:10] INFO: Database optimization completed
[2024-12-05 02:44:28] WARNING: New file created in /tmp: passwords.txt
[2024-12-05 02:47:50] WARNING: Admin user accessed from new IP: 192.168.1.100`,
          timestamp: '2024-12-05 02:30:15',
          suspicious: false,
          description: 'System event logs'
        }
      ],
      questions: [
        {
          question: 'What type of attack was used to gain initial access?',
          options: [
            'SQL Injection',
            'Brute Force / Password Spraying',
            'Cross-Site Scripting (XSS)',
            'Man-in-the-Middle Attack'
          ],
          correctAnswer: 1,
          explanation: 'The access logs show multiple failed login attempts followed by a successful one, and a passwords.txt file was found, indicating a brute force or password spraying attack.'
        },
        {
          question: 'What was the attacker\'s IP address?',
          options: [
            '10.0.0.50',
            '192.168.1.1',
            '192.168.1.100',
            '172.16.0.1'
          ],
          correctAnswer: 2,
          explanation: 'The IP address 192.168.1.100 appears in all suspicious activities in the access logs.'
        },
        {
          question: 'What did the attacker do after gaining access?',
          options: [
            'Deleted system files',
            'Installed ransomware',
            'Exported user data',
            'Created new admin accounts'
          ],
          correctAnswer: 2,
          explanation: 'The logs show the attacker accessed /admin/users/export and network capture shows 2.3 MB of encrypted data being sent out.'
        }
      ],
      timeLimit: 300
    };

    setCurrentCase(newCase);
  };

  const handleEvidenceClick = (evidence: Evidence) => {
    setSelectedEvidence(evidence);
    setAnalysisResult(null);
    if (evidence.suspicious && !foundEvidence.has(evidence.id)) {
      setFoundEvidence(prev => new Set([...prev, evidence.id]));
      setScore(prev => prev + 10);
      updateProgress('first_challenge', 1);
    }
  };

  const analyzeEvidence = async () => {
    if (!selectedEvidence) return;
    
    setAnalyzing(true);
    try {
      const response = await fetch('http://localhost:3000/api/forensics/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          evidenceId: selectedEvidence.id,
          analysisType: 'deep'
        })
      });
      
      const data = await response.json();
      if (data.success) {
        setAnalysisResult(`🔍 Analysis Complete: ${data.analysis.confidence}% confidence\n${data.analysis.findings.join('\n')}`);
        setScore(prev => prev + 5);
      }
    } catch (error) {
      setAnalysisResult('⚠️ Analysis failed. Try examining the evidence manually.');
    } finally {
      setAnalyzing(false);
    }
  };

  const getFilteredEvidence = () => {
    if (!currentCase) return [];
    if (filterType === 'all') return currentCase.evidence;
    if (filterType === 'suspicious') return currentCase.evidence.filter(e => e.suspicious);
    return currentCase.evidence.filter(e => e.type === filterType);
  };

  const getTimelineSortedEvidence = () => {
    if (!currentCase) return [];
    return [...currentCase.evidence].sort((a, b) => 
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null || !currentCase) return;

    const question = currentCase.questions[currentQuestion];
    const correct = selectedAnswer === question.correctAnswer;
    setShowResult(true);

    if (correct) {
      setScore(prev => prev + 50);
      updateProgress('first_challenge', 1);
    } else {
      triggerJumpscare('breach');
    }
  };

  const handleNextQuestion = () => {
    if (!currentCase) return;

    if (currentQuestion < currentCase.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // Case complete
      const bonusPoints = Math.max(0, 100 - (hintsUsed * 10));
      setScore(prev => prev + bonusPoints);
      setCasesSolved(prev => prev + 1);
      updateProgress('score_milestone', score + bonusPoints);
      
      // Show completion message
      setTimeout(() => {
        alert(`🎉 Case Solved!\n\n✅ Evidence Found: ${foundEvidence.size}/${currentCase.evidence.filter(e => e.suspicious).length}\n💡 Hints Used: ${hintsUsed}\n🎁 Bonus Points: +${bonusPoints}\n\nGreat detective work!`);
        setShowDifficultySelector(true);
        setHintsUsed(0);
        setShowHint(false);
      }, 500);
    }
  };

  const startNewCase = (newDifficulty: 'easy' | 'medium' | 'hard') => {
    setDifficulty(newDifficulty);
    loadCase(newDifficulty);
  };

  const useHint = () => {
    if (!currentCase || hintsUsed >= 3) return;
    setShowHint(true);
    setHintsUsed(prev => prev + 1);
    setScore(prev => Math.max(0, prev - 10));
  };

  const getEvidenceIcon = (type: string) => {
    switch (type) {
      case 'file': return <FileSearch className="w-5 h-5" />;
      case 'log': return <Clock className="w-5 h-5" />;
      case 'memory': return <HardDrive className="w-5 h-5" />;
      case 'network': return <Search className="w-5 h-5" />;
      default: return <FileSearch className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black flex items-center justify-center">
        <div className="text-center">
          <motion.div 
            animate={{ rotate: 360 }} 
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="mb-4"
          >
            <Fingerprint className="w-16 h-16 text-haunted-purple mx-auto" />
          </motion.div>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-haunted-orange font-semibold"
          >
            🔍 Loading forensic case...
          </motion.p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-haunted-dark to-black p-8">
      <Jumpscare {...jumpscareState} />
      <AchievementSystem achievements={achievements} />

      <div className="max-w-7xl mx-auto">
        {/* Difficulty Selector Modal */}
        {showDifficultySelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gray-900 rounded-lg p-8 border-2 border-haunted-purple max-w-md"
            >
              <h2 className="text-2xl font-bold text-haunted-purple mb-4 text-center">
                🔍 Select Case Difficulty
              </h2>
              <p className="text-gray-400 text-center mb-6">
                Choose your next forensic investigation
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => startNewCase('easy')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg font-semibold transition-all"
                >
                  🟢 Easy • 10 minutes • +50 points
                </button>
                <button
                  onClick={() => startNewCase('medium')}
                  className="w-full bg-haunted-orange hover:bg-opacity-90 text-white px-6 py-4 rounded-lg font-semibold transition-all"
                >
                  🟠 Medium • 5 minutes • +100 points
                </button>
                <button
                  onClick={() => startNewCase('hard')}
                  className="w-full bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-lg font-semibold transition-all"
                >
                  🔴 Hard • 3 minutes • +200 points
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/mansion')}
              className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-haunted-purple flex items-center gap-2">
                <Fingerprint className="w-8 h-8" />
                👻 Digital Forensics Lab
              </h1>
              <p className="text-gray-400">Investigate cyber crimes and analyze evidence</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="text-sm text-gray-400">Score</div>
              <div className="text-2xl font-bold text-haunted-orange">{score}</div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="text-sm text-gray-400">Cases Solved</div>
              <div className="text-2xl font-bold text-haunted-green">{casesSolved}</div>
            </div>
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <div className="text-sm text-gray-400">Evidence Found</div>
              <div className="text-2xl font-bold text-haunted-purple">
                {foundEvidence.size}/{currentCase?.evidence.filter(e => e.suspicious).length || 0}
              </div>
            </div>
            <button
              onClick={() => setShowDifficultySelector(true)}
              className="bg-haunted-purple hover:bg-opacity-90 px-4 py-2 rounded-lg font-semibold transition-all"
            >
              🔄 New Case
            </button>
          </div>
        </div>

        {!currentCase && !loading && (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center max-w-md">
              <AlertTriangle className="w-16 h-16 text-haunted-orange mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">No Case Loaded</h3>
              <p className="text-gray-400 mb-4">Unable to load forensic case from the server.</p>
              <div className="bg-gray-800 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-gray-300 mb-2">🔍 Troubleshooting:</p>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Check if backend server is running on port 3000</li>
                  <li>• Open browser console (F12) to see error details</li>
                  <li>• Verify CORS settings allow localhost:5173</li>
                </ul>
              </div>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => loadCase()}
                  className="bg-haunted-purple hover:bg-opacity-90 px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  🔄 Retry Loading
                </button>
                <button
                  onClick={() => loadLocalCase()}
                  className="bg-haunted-orange hover:bg-opacity-90 px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  📁 Use Offline Mode
                </button>
              </div>
            </div>
          </div>
        )}

        {currentCase && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Evidence Panel */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-lg p-6 border-2 border-haunted-purple">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileSearch className="w-6 h-6 text-haunted-orange" />
                    Evidence ({foundEvidence.size}/{currentCase.evidence.filter(e => e.suspicious).length})
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode('evidence')}
                      className={`p-2 rounded ${viewMode === 'evidence' ? 'bg-haunted-purple' : 'bg-gray-700'}`}
                      title="Evidence View"
                    >
                      <FileSearch className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('timeline')}
                      className={`p-2 rounded ${viewMode === 'timeline' ? 'bg-haunted-purple' : 'bg-gray-700'}`}
                      title="Timeline View"
                    >
                      <TrendingUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Filter */}
                <div className="mb-4">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm text-white"
                  >
                    <option value="all">All Evidence</option>
                    <option value="suspicious">Suspicious Only</option>
                    <option value="file">Files</option>
                    <option value="log">Logs</option>
                    <option value="network">Network</option>
                    <option value="memory">Memory</option>
                  </select>
                </div>

                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {(viewMode === 'timeline' ? getTimelineSortedEvidence() : getFilteredEvidence()).map((evidence) => (
                    <motion.button
                      key={evidence.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleEvidenceClick(evidence)}
                      className={`
                        w-full text-left p-4 rounded-lg border-2 transition-all
                        ${selectedEvidence?.id === evidence.id
                          ? 'border-haunted-purple bg-purple-900 bg-opacity-20'
                          : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        }
                        ${foundEvidence.has(evidence.id) && evidence.suspicious
                          ? 'border-haunted-green'
                          : ''
                        }
                      `}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-haunted-orange">
                          {getEvidenceIcon(evidence.type)}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-white">{evidence.name}</div>
                          <div className="text-xs text-gray-400">{evidence.type}</div>
                        </div>
                        {foundEvidence.has(evidence.id) && evidence.suspicious && (
                          <CheckCircle className="w-5 h-5 text-haunted-green" />
                        )}
                      </div>
                      <div className="text-sm text-gray-400">{evidence.description}</div>
                      {viewMode === 'timeline' && (
                        <div className="text-xs text-haunted-orange mt-2">
                          ⏰ {evidence.timestamp}
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Timer */}
              <div className="mt-4">
                <TimedChallenge
                  timeLimit={currentCase.timeLimit}
                  onTimeUp={() => {
                    alert('⏰ Time\'s up! Case failed.');
                    loadCase();
                  }}
                />
              </div>
            </div>

            {/* Main Panel */}
            <div className="lg:col-span-2">
              {/* Case Info */}
              <div className="bg-gray-900 rounded-lg p-6 border-2 border-haunted-orange mb-6">
                <h2 className="text-2xl font-bold text-haunted-orange mb-3">{currentCase.title}</h2>
                <p className="text-gray-300 mb-4">{currentCase.description}</p>
                <div className="bg-gray-800 rounded-lg p-4 border-l-4 border-haunted-purple">
                  <h4 className="font-semibold text-haunted-purple mb-2">📋 Scenario</h4>
                  <p className="text-sm text-gray-300">{currentCase.scenario}</p>
                </div>
              </div>

              {/* Evidence Viewer */}
              {selectedEvidence && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gray-900 rounded-lg p-6 border-2 border-gray-700 mb-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      {getEvidenceIcon(selectedEvidence.type)}
                      {selectedEvidence.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      {selectedEvidence.suspicious && (
                        <div className="flex items-center gap-2 text-red-400">
                          <AlertTriangle className="w-5 h-5" />
                          <span className="text-sm font-semibold">SUSPICIOUS</span>
                        </div>
                      )}
                      <button
                        onClick={analyzeEvidence}
                        disabled={analyzing}
                        className="flex items-center gap-2 bg-haunted-purple hover:bg-opacity-80 disabled:opacity-50 px-4 py-2 rounded-lg text-sm font-semibold transition-all"
                      >
                        <Zap className="w-4 h-4" />
                        {analyzing ? 'Analyzing...' : 'Deep Scan'}
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4 font-mono text-sm overflow-x-auto mb-3">
                    <pre className="text-haunted-green whitespace-pre-wrap">{selectedEvidence.content}</pre>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                    <span>Timestamp: {selectedEvidence.timestamp}</span>
                    <span className="uppercase bg-gray-800 px-2 py-1 rounded">{selectedEvidence.type}</span>
                  </div>

                  {analysisResult && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-haunted-purple bg-opacity-20 border-2 border-haunted-purple rounded-lg p-4"
                    >
                      <h4 className="font-bold text-haunted-purple mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Analysis Results
                      </h4>
                      <pre className="text-sm text-gray-300 whitespace-pre-wrap">{analysisResult}</pre>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* Questions */}
              <div className="bg-gray-900 rounded-lg p-6 border-2 border-haunted-purple">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">
                    Question {currentQuestion + 1} of {currentCase.questions.length}
                  </h3>
                  <div className="flex gap-1">
                    {currentCase.questions.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-2 h-2 rounded-full ${
                          idx === currentQuestion
                            ? 'bg-haunted-purple w-6'
                            : idx < currentQuestion
                            ? 'bg-haunted-green'
                            : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-lg text-gray-300 mb-4">
                  {currentCase.questions[currentQuestion].question}
                </p>

                {/* Hint System */}
                <div className="mb-4 flex items-center justify-between">
                  <button
                    onClick={useHint}
                    disabled={hintsUsed >= 3 || showHint}
                    className="text-sm text-haunted-orange hover:text-haunted-purple disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    💡 Use Hint ({3 - hintsUsed} remaining) • -10 points
                  </button>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sm text-haunted-green"
                    >
                      💡 Check the {currentCase.evidence[currentQuestion]?.type || 'evidence'} carefully!
                    </motion.div>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {currentCase.questions[currentQuestion].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => !showResult && setSelectedAnswer(idx)}
                      disabled={showResult}
                      className={`
                        w-full text-left p-4 rounded-lg border-2 transition-all
                        ${selectedAnswer === idx
                          ? showResult
                            ? idx === currentCase.questions[currentQuestion].correctAnswer
                              ? 'border-haunted-green bg-green-900 bg-opacity-20'
                              : 'border-red-500 bg-red-900 bg-opacity-20'
                            : 'border-haunted-purple bg-purple-900 bg-opacity-20'
                          : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                        }
                        ${showResult && idx === currentCase.questions[currentQuestion].correctAnswer
                          ? 'border-haunted-green bg-green-900 bg-opacity-20'
                          : ''
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-8 h-8 rounded-full flex items-center justify-center font-bold
                          ${selectedAnswer === idx
                            ? showResult
                              ? idx === currentCase.questions[currentQuestion].correctAnswer
                                ? 'bg-haunted-green text-black'
                                : 'bg-red-500 text-white'
                              : 'bg-haunted-purple text-white'
                            : 'bg-gray-700 text-white'
                          }
                          ${showResult && idx === currentCase.questions[currentQuestion].correctAnswer
                            ? 'bg-haunted-green text-black'
                            : ''
                          }
                        `}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span className="text-white">{option}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                {!showResult ? (
                  <button
                    onClick={handleAnswerSubmit}
                    disabled={selectedAnswer === null}
                    className="w-full bg-haunted-purple hover:bg-opacity-90 disabled:opacity-50 px-6 py-3 rounded-lg font-semibold transition-all"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <div className="space-y-4">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className={`p-4 rounded-lg border-2 ${
                        selectedAnswer === currentCase.questions[currentQuestion].correctAnswer
                          ? 'bg-green-900 bg-opacity-20 border-haunted-green'
                          : 'bg-red-900 bg-opacity-20 border-red-500'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        {selectedAnswer === currentCase.questions[currentQuestion].correctAnswer ? (
                          <CheckCircle className="w-6 h-6 text-haunted-green" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-400" />
                        )}
                        <h4 className="font-bold text-white">
                          {selectedAnswer === currentCase.questions[currentQuestion].correctAnswer
                            ? '✅ Correct!'
                            : '❌ Incorrect'}
                        </h4>
                      </div>
                      <p className="text-sm text-gray-300">
                        {currentCase.questions[currentQuestion].explanation}
                      </p>
                    </motion.div>

                    <button
                      onClick={handleNextQuestion}
                      className="w-full bg-haunted-orange hover:bg-opacity-90 px-6 py-3 rounded-lg font-semibold transition-all"
                    >
                      {currentQuestion < currentCase.questions.length - 1 ? 'Next Question →' : 'Complete Case 🎉'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <HelpChatbot currentRoom="forensics" currentLevel={score} />
    </div>
  );
}
