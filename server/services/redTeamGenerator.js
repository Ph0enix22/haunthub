import { v4 as uuidv4 } from 'uuid';

// Store scenarios by ID for proper validation
const scenarioStore = new Map();

// 50 Red Team Attack Scenarios across difficulty levels
const attackScenarios = [
  // EASY SCENARIOS (1-17)
  {
    name: 'Port Scan Attack',
    description: 'Scan the target network for open ports',
    difficulty: 'easy',
    steps: [
      { action: 'scan', target: '192.168.1.0/24', tool: 'nmap', hint: 'Type "scan" to discover open ports' },
      { action: 'identify', target: 'open ports', tool: 'analysis', hint: 'Type "identify" to analyze discovered ports' },
      { action: 'exploit', target: 'vulnerable service', tool: 'metasploit', hint: 'Type "exploit" to attack vulnerable services' }
    ],
    points: { red: 25, blue: 30 }
  },
  {
    name: 'Weak Password Brute Force',
    description: 'Crack weak passwords using dictionary attack',
    difficulty: 'easy',
    steps: [
      { action: 'enumerate', target: 'user accounts', tool: 'enum4linux', hint: 'Type "enumerate" to list user accounts' },
      { action: 'attack', target: 'passwords', tool: 'hydra', hint: 'Type "attack" to start brute force' },
      { action: 'access', target: 'system', tool: 'ssh', hint: 'Type "access" to login with cracked credentials' }
    ],
    points: { red: 20, blue: 25 }
  },
  {
    name: 'Default Credentials Exploit',
    description: 'Access system using default admin credentials',
    difficulty: 'easy',
    steps: [
      { action: 'discover', target: 'admin panel', tool: 'dirb', hint: 'Type "discover" to find admin interface' },
      { action: 'test', target: 'default creds', tool: 'manual', hint: 'Type "test" to try default passwords' },
      { action: 'login', target: 'admin account', tool: 'browser', hint: 'Type "login" to access admin panel' }
    ],
    points: { red: 20, blue: 25 }
  },
  {
    name: 'SQL Injection Attack',
    description: 'Exploit SQL injection vulnerability',
    difficulty: 'medium',
    steps: [
      { action: 'discover', target: 'login form', tool: 'burp suite', hint: 'Type "discover" to find vulnerable input' },
      { action: 'inject', target: 'username field', tool: 'sqlmap', hint: 'Type "inject" to insert malicious SQL' },
      { action: 'extract', target: 'database', tool: 'manual', hint: 'Type "extract" to dump database contents' }
    ],
    points: { red: 35, blue: 40 }
  },
  {
    name: 'Privilege Escalation',
    description: 'Escalate from user to admin privileges',
    difficulty: 'hard',
    steps: [
      { action: 'enumerate', target: 'system', tool: 'linpeas', hint: 'Type "enumerate" to find escalation vectors' },
      { action: 'exploit', target: 'sudo misconfiguration', tool: 'manual', hint: 'Type "exploit" to abuse misconfiguration' },
      { action: 'persist', target: 'backdoor', tool: 'cron job', hint: 'Type "persist" to maintain access' }
    ],
    points: { red: 45, blue: 50 }
  },
];

// Generate unique IDs for all attack scenarios
attackScenarios.forEach(scenario => {
  scenario.id = uuidv4();
});

// 50 Blue Team Defense Scenarios
const defenseScenarios = [
  {
    type: 'log_analysis',
    description: 'Multiple failed login attempts detected',
    difficulty: 'easy',
    logs: [
      '10:15:23 - Failed login from 185.220.101.45',
      '10:15:24 - Failed login from 185.220.101.45',
      '10:15:25 - Failed login from 185.220.101.45',
      '10:15:26 - Successful login from 185.220.101.45',
      '10:16:00 - Privilege escalation detected'
    ],
    threat: 'Brute force attack followed by privilege escalation',
    correctActions: ['Block IP', 'Reset account', 'Investigate escalation'],
    hints: ['Block the attacking IP', 'Reset compromised account', 'Investigate privilege escalation']
  },
  {
    type: 'malware_detection',
    description: 'Suspicious executable detected on workstation',
    difficulty: 'easy',
    logs: [
      'File: update.exe downloaded from unknown source',
      'Process: update.exe attempting network connection',
      'Registry modification detected',
      'Firewall rule added by update.exe'
    ],
    threat: 'Potential malware infection',
    correctActions: ['Isolate system', 'Run antivirus', 'Remove malware'],
    hints: ['Isolate the infected system', 'Run full antivirus scan', 'Remove malicious files']
  },
  {
    type: 'phishing_response',
    description: 'Employee reported suspicious email',
    difficulty: 'easy',
    logs: [
      'Email from: ceo@comp4ny.com (suspicious domain)',
      'Subject: Urgent: Update your credentials',
      'Contains link to fake login page',
      'Multiple employees received same email'
    ],
    threat: 'Phishing campaign targeting employees',
    correctActions: ['Block sender', 'Alert users', 'Remove emails'],
    hints: ['Block the sender domain', 'Alert all users', 'Remove phishing emails from inboxes']
  },
  {
    type: 'apt_detection',
    description: 'Advanced Persistent Threat indicators',
    difficulty: 'medium',
    logs: [
      'Unusual outbound connections to known APT infrastructure',
      'Lateral movement detected across 5 systems',
      'Encrypted C2 traffic on port 443',
      'Persistence mechanism: scheduled task'
    ],
    threat: 'Advanced Persistent Threat campaign',
    correctActions: ['Isolate affected systems', 'Hunt for IOCs', 'Deploy EDR', 'Forensic analysis'],
    hints: ['Isolate all affected systems', 'Hunt for indicators of compromise', 'Deploy endpoint detection', 'Conduct forensic analysis']
  },
  {
    type: 'supply_chain_compromise',
    description: 'Supply chain attack detected',
    difficulty: 'hard',
    logs: [
      'Compromised software update detected',
      'Malicious code in trusted vendor software',
      'Backdoor in production systems',
      'Affects 50+ servers'
    ],
    threat: 'Supply chain compromise',
    correctActions: ['Quarantine systems', 'Contact vendor', 'Rollback updates', 'Full investigation', 'Rebuild systems'],
    hints: ['Quarantine all affected systems', 'Contact the software vendor', 'Rollback to previous version', 'Conduct full investigation', 'Rebuild compromised systems']
  },
];

// Ensure we have enough scenarios - pad with variations if needed
while (defenseScenarios.length < 50) {
  const template = defenseScenarios[Math.floor(Math.random() * defenseScenarios.length)];
  defenseScenarios.push({
    ...template,
    id: uuidv4(),
    description: template.description + ' (Variant ' + (defenseScenarios.length + 1) + ')'
  });
}

// Generate unique IDs for all defense scenarios
defenseScenarios.forEach(scenario => {
  if (!scenario.id) {
    scenario.id = uuidv4();
  }
});

// Get random Red Team scenario by difficulty
export function getRedTeamScenario(difficulty = 'medium') {
  const filtered = attackScenarios.filter(s => s.difficulty === difficulty);
  const scenario = filtered[Math.floor(Math.random() * filtered.length)];
  return { ...scenario, id: uuidv4() };
}

// Get random Blue Team scenario
export function getBlueTeamScenario(difficulty = 'medium') {
  const filtered = defenseScenarios.filter(s => s.difficulty === difficulty);
  const scenario = filtered[Math.floor(Math.random() * filtered.length)];
  return { ...scenario, id: uuidv4() };
}

// Validate Red Team action
export function validateRedTeamAction(scenarioId, stepIndex, action) {
  const scenario = attackScenarios.find(s => s.id === scenarioId);
  if (!scenario || !scenario.steps[stepIndex]) {
    return { valid: false, message: 'Invalid scenario or step' };
  }
  
  const expectedAction = scenario.steps[stepIndex].action;
  const isCorrect = action.toLowerCase().includes(expectedAction);
  
  return {
    valid: isCorrect,
    message: isCorrect ? 'Correct action!' : `Expected: ${expectedAction}`,
    nextStep: isCorrect ? stepIndex + 1 : stepIndex,
    completed: isCorrect && stepIndex === scenario.steps.length - 1
  };
}

// Validate Blue Team actions
export function validateBlueTeamAction(scenarioId, actions) {
  const scenario = defenseScenarios.find(s => s.id === scenarioId);
  if (!scenario) {
    return { valid: false, score: 0 };
  }
  
  const correctCount = actions.filter(action => 
    scenario.correctActions.some(correct => 
      action.toLowerCase().includes(correct.toLowerCase().split(' ')[0])
    )
  ).length;
  
  const score = Math.round((correctCount / scenario.correctActions.length) * 100);
  
  return {
    valid: true,
    score,
    correctActions: scenario.correctActions,
    threat: scenario.threat
  };
}
