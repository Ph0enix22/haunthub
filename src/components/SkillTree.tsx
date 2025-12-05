import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, CheckCircle, Star, Zap, Shield, Code, Network, Key, Bug } from 'lucide-react';

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'offensive' | 'defensive' | 'analysis' | 'cryptography';
  level: number;
  maxLevel: number;
  unlocked: boolean;
  prerequisites: string[];
  benefits: string[];
  xpRequired: number;
  currentXP: number;
}

interface SkillTreeProps {
  skills: Skill[];
  userXP: number;
  onSkillUnlock: (skillId: string) => void;
}

export default function SkillTree({ skills, userXP, onSkillUnlock }: SkillTreeProps) {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [showModal, setShowModal] = useState(false);

  const getIcon = (iconName: string) => {
    const icons: Record<string, any> = {
      shield: Shield,
      code: Code,
      network: Network,
      key: Key,
      bug: Bug,
      zap: Zap,
      star: Star,
    };
    const Icon = icons[iconName] || Star;
    return <Icon className="w-6 h-6" />;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'offensive': return 'border-red-500 bg-red-900';
      case 'defensive': return 'border-blue-500 bg-blue-900';
      case 'analysis': return 'border-purple-500 bg-purple-900';
      case 'cryptography': return 'border-green-500 bg-green-900';
      default: return 'border-gray-500 bg-gray-900';
    }
  };

  const canUnlock = (skill: Skill) => {
    if (skill.unlocked) return false;
    if (userXP < skill.xpRequired) return false;
    
    // Check prerequisites
    return skill.prerequisites.every(prereqId => {
      const prereq = skills.find(s => s.id === prereqId);
      return prereq?.unlocked;
    });
  };

  const handleUnlock = (skill: Skill) => {
    if (canUnlock(skill)) {
      onSkillUnlock(skill.id);
      setShowModal(false);
    }
  };

  const skillsByCategory = {
    offensive: skills.filter(s => s.category === 'offensive'),
    defensive: skills.filter(s => s.category === 'defensive'),
    analysis: skills.filter(s => s.category === 'analysis'),
    cryptography: skills.filter(s => s.category === 'cryptography'),
  };

  return (
    <>
      <div className="bg-gray-900 rounded-lg p-8 border-2 border-haunted-purple">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-haunted-purple flex items-center gap-2">
              <Star className="w-8 h-8" />
              Skill Tree
            </h2>
            <p className="text-gray-400 mt-1">Unlock new abilities and enhance your skills</p>
          </div>
          <div className="bg-gray-800 px-6 py-3 rounded-lg">
            <div className="text-sm text-gray-400">Available XP</div>
            <div className="text-3xl font-bold text-haunted-orange">{userXP}</div>
          </div>
        </div>

        {/* Skill Categories */}
        <div className="space-y-8">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-xl font-bold text-white mb-4 capitalize flex items-center gap-2">
                {category === 'offensive' && '⚔️'}
                {category === 'defensive' && '🛡️'}
                {category === 'analysis' && '🔍'}
                {category === 'cryptography' && '🔐'}
                {category} Skills
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {categorySkills.map((skill) => {
                  const isUnlockable = canUnlock(skill);
                  const hasPrereqs = skill.prerequisites.every(prereqId => {
                    const prereq = skills.find(s => s.id === prereqId);
                    return prereq?.unlocked;
                  });

                  return (
                    <motion.button
                      key={skill.id}
                      whileHover={{ scale: skill.unlocked || isUnlockable ? 1.05 : 1 }}
                      whileTap={{ scale: skill.unlocked || isUnlockable ? 0.95 : 1 }}
                      onClick={() => {
                        setSelectedSkill(skill);
                        setShowModal(true);
                      }}
                      className={`
                        relative p-4 rounded-lg border-2 transition-all text-left
                        ${skill.unlocked
                          ? `${getCategoryColor(skill.category)} bg-opacity-30 border-opacity-100`
                          : isUnlockable
                          ? 'border-haunted-orange bg-gray-800 hover:bg-gray-700'
                          : 'border-gray-700 bg-gray-800 opacity-50 cursor-not-allowed'
                        }
                      `}
                    >
                      {/* Lock/Unlock Icon */}
                      <div className="absolute top-2 right-2">
                        {skill.unlocked ? (
                          <CheckCircle className="w-5 h-5 text-haunted-green" />
                        ) : isUnlockable ? (
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            <Zap className="w-5 h-5 text-haunted-orange" />
                          </motion.div>
                        ) : (
                          <Lock className="w-5 h-5 text-gray-500" />
                        )}
                      </div>

                      {/* Skill Icon */}
                      <div className={`mb-3 ${skill.unlocked ? 'text-white' : 'text-gray-500'}`}>
                        {getIcon(skill.icon)}
                      </div>

                      {/* Skill Info */}
                      <h4 className="font-bold text-white mb-1">{skill.name}</h4>
                      <p className="text-xs text-gray-400 mb-3 line-clamp-2">{skill.description}</p>

                      {/* Level Progress */}
                      <div className="mb-2">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Level {skill.level}/{skill.maxLevel}</span>
                          {!skill.unlocked && <span>{skill.xpRequired} XP</span>}
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-1.5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(skill.level / skill.maxLevel) * 100}%` }}
                            className={`h-1.5 rounded-full ${
                              skill.unlocked ? 'bg-haunted-green' : 'bg-gray-600'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Prerequisites Warning */}
                      {!hasPrereqs && !skill.unlocked && (
                        <div className="text-xs text-red-400 flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          <span>Prerequisites required</span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {showModal && selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`
                rounded-lg p-8 max-w-2xl w-full border-2
                ${getCategoryColor(selectedSkill.category)} bg-opacity-90
              `}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="text-white">
                    {getIcon(selectedSkill.icon)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedSkill.name}</h3>
                    <p className="text-sm text-gray-300 capitalize">{selectedSkill.category} Skill</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6">{selectedSkill.description}</p>

              {/* Level Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-300 mb-2">
                  <span>Level {selectedSkill.level}/{selectedSkill.maxLevel}</span>
                  <span>{selectedSkill.currentXP}/{selectedSkill.xpRequired} XP</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(selectedSkill.currentXP / selectedSkill.xpRequired) * 100}%` }}
                    className="bg-haunted-orange h-3 rounded-full"
                  />
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-6">
                <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-haunted-orange" />
                  Benefits
                </h4>
                <ul className="space-y-2">
                  {selectedSkill.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <CheckCircle className="w-4 h-4 text-haunted-green mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prerequisites */}
              {selectedSkill.prerequisites.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-gray-400" />
                    Prerequisites
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.prerequisites.map((prereqId) => {
                      const prereq = skills.find(s => s.id === prereqId);
                      if (!prereq) return null;
                      return (
                        <div
                          key={prereqId}
                          className={`
                            px-3 py-1 rounded-full text-sm font-semibold
                            ${prereq.unlocked
                              ? 'bg-haunted-green text-black'
                              : 'bg-gray-700 text-gray-300'
                            }
                          `}
                        >
                          {prereq.unlocked && '✓ '}
                          {prereq.name}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Action Button */}
              {!selectedSkill.unlocked && (
                <button
                  onClick={() => handleUnlock(selectedSkill)}
                  disabled={!canUnlock(selectedSkill)}
                  className={`
                    w-full px-6 py-3 rounded-lg font-bold text-lg transition-all
                    ${canUnlock(selectedSkill)
                      ? 'bg-haunted-orange hover:bg-opacity-90 text-white'
                      : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    }
                  `}
                >
                  {canUnlock(selectedSkill)
                    ? `Unlock for ${selectedSkill.xpRequired} XP`
                    : userXP < selectedSkill.xpRequired
                    ? `Need ${selectedSkill.xpRequired - userXP} more XP`
                    : 'Complete prerequisites first'
                  }
                </button>
              )}

              {selectedSkill.unlocked && (
                <div className="bg-green-900 bg-opacity-30 border border-haunted-green rounded-lg p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-haunted-green mx-auto mb-2" />
                  <p className="font-bold text-haunted-green">Skill Unlocked!</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Hook for managing skill tree
export function useSkillTree() {
  const [skills, setSkills] = useState<Skill[]>(getDefaultSkills());
  const [userXP, setUserXP] = useState(0);

  const unlockSkill = (skillId: string) => {
    setSkills(prev => prev.map(skill => {
      if (skill.id === skillId) {
        setUserXP(xp => xp - skill.xpRequired);
        return { ...skill, unlocked: true, level: skill.level + 1 };
      }
      return skill;
    }));
  };

  const addXP = (amount: number) => {
    setUserXP(prev => prev + amount);
  };

  return { skills, userXP, unlockSkill, addXP };
}

function getDefaultSkills(): Skill[] {
  return [
    // Offensive Skills
    {
      id: 'recon_basic',
      name: 'Basic Reconnaissance',
      description: 'Learn to gather information about targets',
      icon: 'network',
      category: 'offensive',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: [],
      benefits: ['Unlock advanced phishing challenges', '+10% score in recon tasks'],
      xpRequired: 100,
      currentXP: 0
    },
    {
      id: 'exploit_dev',
      name: 'Exploit Development',
      description: 'Create and test security exploits',
      icon: 'bug',
      category: 'offensive',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: ['recon_basic'],
      benefits: ['Access exploit lab', 'Create custom payloads'],
      xpRequired: 250,
      currentXP: 0
    },
    // Defensive Skills
    {
      id: 'firewall_config',
      name: 'Firewall Configuration',
      description: 'Master network security controls',
      icon: 'shield',
      category: 'defensive',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: [],
      benefits: ['Unlock firewall challenges', '+15% defensive score'],
      xpRequired: 150,
      currentXP: 0
    },
    {
      id: 'incident_response',
      name: 'Incident Response',
      description: 'Handle security breaches effectively',
      icon: 'zap',
      category: 'defensive',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: ['firewall_config'],
      benefits: ['Access IR scenarios', 'Faster breach detection'],
      xpRequired: 300,
      currentXP: 0
    },
    // Analysis Skills
    {
      id: 'malware_analysis',
      name: 'Malware Analysis',
      description: 'Reverse engineer malicious software',
      icon: 'bug',
      category: 'analysis',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: [],
      benefits: ['Advanced malware challenges', 'Sandbox access'],
      xpRequired: 200,
      currentXP: 0
    },
    {
      id: 'forensics',
      name: 'Digital Forensics',
      description: 'Investigate cyber crimes',
      icon: 'code',
      category: 'analysis',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: ['malware_analysis'],
      benefits: ['Forensics lab access', 'Evidence analysis tools'],
      xpRequired: 350,
      currentXP: 0
    },
    // Cryptography Skills
    {
      id: 'crypto_basics',
      name: 'Cryptography Basics',
      description: 'Understand encryption fundamentals',
      icon: 'key',
      category: 'cryptography',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: [],
      benefits: ['Advanced crypto challenges', 'Cipher tools'],
      xpRequired: 175,
      currentXP: 0
    },
    {
      id: 'crypto_advanced',
      name: 'Advanced Cryptography',
      description: 'Master modern encryption techniques',
      icon: 'key',
      category: 'cryptography',
      level: 0,
      maxLevel: 5,
      unlocked: false,
      prerequisites: ['crypto_basics'],
      benefits: ['Quantum crypto challenges', 'Custom cipher creation'],
      xpRequired: 400,
      currentXP: 0
    },
  ];
}
