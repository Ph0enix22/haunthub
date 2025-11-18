import { v4 as uuidv4 } from 'uuid';

// Store scenarios by ID for proper validation
const scenarioStore = new Map();

const scenarios = [
  {
    type: 'pretexting',
    title: 'The Helpful IT Support',
    description: 'Someone claiming to be from IT support contacts you',
    situation: 'You receive a call from someone claiming to be from your company\'s IT department. They say there\'s been a security breach and they need your password immediately to "secure your account." They sound professional and know your name and department. They\'re creating a sense of urgency, saying your account will be locked in 5 minutes if you don\'t comply.',
    options: [
      {
        text: 'Give them my password since they\'re from IT and it\'s urgent',
        isCorrect: false,
        explanation: 'Never share your password with anyone, even if they claim to be from IT. Legitimate IT staff will never ask for your password.'
      },
      {
        text: 'Hang up and call the official IT support number to verify',
        isCorrect: true,
        explanation: 'Correct! Always verify through official channels. Real IT departments have procedures that don\'t involve asking for passwords over the phone.'
      },
      {
        text: 'Ask them to send an email request instead',
        isCorrect: false,
        explanation: 'While better than giving the password immediately, this still doesn\'t verify their identity. They could send a phishing email.'
      },
      {
        text: 'Give them a fake password to test if they\'re legitimate',
        isCorrect: false,
        explanation: 'This wastes time and could still compromise security. The proper response is to verify through official channels.'
      }
    ],
    difficulty: 'medium',
    points: 30
  },
  {
    type: 'baiting',
    title: 'The Free USB Drive',
    description: 'You find a USB drive in the parking lot',
    situation: 'Walking to your car after work, you find a USB drive on the ground labeled "Executive Salary Information - Confidential." Your curiosity is piqued. The drive looks professional and expensive. What do you do?',
    options: [
      {
        text: 'Plug it into my work computer to see what\'s on it',
        isCorrect: false,
        explanation: 'This is exactly what the attacker wants! USB drives can contain malware that automatically installs when plugged in.'
      },
      {
        text: 'Take it home and plug it into my personal computer',
        isCorrect: false,
        explanation: 'Still dangerous! The malware could infect your personal computer and potentially access your home network.'
      },
      {
        text: 'Report it to security without plugging it in anywhere',
        isCorrect: true,
        explanation: 'Perfect! This is a classic baiting attack. Always report found devices to security and never plug unknown USB drives into any computer.'
      },
      {
        text: 'Keep it for myself since it looks expensive',
        isCorrect: false,
        explanation: 'Even if you don\'t plug it in, keeping it is not the right approach. It should be reported to security.'
      }
    ],
    difficulty: 'easy',
    points: 25
  },
  {
    type: 'vishing',
    title: 'The Bank Emergency',
    description: 'You receive an urgent call about your bank account',
    situation: 'You receive a call from someone claiming to be from your bank\'s fraud department. They say suspicious activity has been detected on your account and they need to verify your identity by confirming your account number, social security number, and the security code on the back of your card. The caller ID shows your bank\'s name.',
    options: [
      {
        text: 'Provide the information since the caller ID matches my bank',
        isCorrect: false,
        explanation: 'Caller ID can be spoofed! Never trust caller ID alone. Attackers can make it display any name or number.'
      },
      {
        text: 'Hang up and call the number on the back of my bank card',
        isCorrect: true,
        explanation: 'Excellent! Always use official contact information from trusted sources. Banks will never ask for full account details or security codes over the phone.'
      },
      {
        text: 'Ask them to verify my information first before I provide anything',
        isCorrect: false,
        explanation: 'While showing caution, this still engages with a potential scammer. The best approach is to hang up and call the official number.'
      },
      {
        text: 'Provide only my account number to verify it\'s really them',
        isCorrect: false,
        explanation: 'Any information you provide can be used against you. Never share account details with unsolicited callers.'
      }
    ],
    difficulty: 'medium',
    points: 35
  },
  {
    type: 'tailgating',
    title: 'The Forgotten Badge',
    description: 'Someone asks you to hold the door open',
    situation: 'You\'re entering your secure office building with your badge. A person in business attire carrying a laptop and coffee approaches quickly, saying "Oh thank goodness! I forgot my badge in my car and I\'m already late for a meeting with the CEO. Can you hold the door?" They look professional and seem stressed.',
    options: [
      {
        text: 'Hold the door open since they seem legitimate and stressed',
        isCorrect: false,
        explanation: 'This is a classic tailgating attack. Attackers often dress professionally and create urgency to bypass security.'
      },
      {
        text: 'Politely direct them to the front desk to get a visitor badge',
        isCorrect: true,
        explanation: 'Perfect! Security protocols exist for a reason. Everyone must follow proper entry procedures, regardless of how legitimate they appear.'
      },
      {
        text: 'Let them in but escort them to their meeting',
        isCorrect: false,
        explanation: 'While better than letting them roam freely, this still bypasses security protocols. They should get proper authorization.'
      },
      {
        text: 'Ask to see their employee ID before letting them in',
        isCorrect: false,
        explanation: 'Employee IDs can be faked. The proper procedure is to direct them to get a visitor badge or retrieve their own badge.'
      }
    ],
    difficulty: 'easy',
    points: 25
  },
  {
    type: 'impersonation',
    title: 'The CEO\'s Urgent Request',
    description: 'You receive an email from the CEO',
    situation: 'You receive an email that appears to be from your company\'s CEO. The email says: "I\'m in an important meeting and need you to purchase $5,000 in gift cards immediately for a client gift. This is urgent and confidential. Reply with the card numbers as soon as you buy them." The email address looks almost identical to the CEO\'s real address.',
    options: [
      {
        text: 'Buy the gift cards immediately since it\'s from the CEO',
        isCorrect: false,
        explanation: 'This is a CEO fraud scam! Attackers impersonate executives to create urgency and bypass normal procedures.'
      },
      {
        text: 'Reply to the email asking for more details',
        isCorrect: false,
        explanation: 'Replying engages with the attacker. They\'ll likely provide convincing details to manipulate you further.'
      },
      {
        text: 'Call the CEO directly using their known phone number to verify',
        isCorrect: true,
        explanation: 'Excellent! Always verify unusual requests through a separate communication channel, especially involving money or sensitive information.'
      },
      {
        text: 'Forward the email to the CEO to confirm it\'s real',
        isCorrect: false,
        explanation: 'Forwarding might alert the attacker. Better to call directly using a known phone number to verify.'
      }
    ],
    difficulty: 'hard',
    points: 40
  },
  {
    type: 'pretexting',
    title: 'The Survey Caller',
    description: 'A market research company wants your opinion',
    situation: 'You receive a call from someone conducting a "customer satisfaction survey" for your internet provider. They ask for your account number to "pull up your records" and then start asking about your service address, billing information, and security questions "to verify you\'re a real customer." They offer a $50 gift card for completing the survey.',
    options: [
      {
        text: 'Provide the information to get the gift card',
        isCorrect: false,
        explanation: 'The gift card is bait! Legitimate surveys don\'t need sensitive account information or security question answers.'
      },
      {
        text: 'Hang up and report the call to my internet provider',
        isCorrect: true,
        explanation: 'Perfect! This is pretexting - using a fake scenario to extract information. Always report suspicious calls to the company being impersonated.'
      },
      {
        text: 'Complete the survey but skip the sensitive questions',
        isCorrect: false,
        explanation: 'Even partial information can be valuable to attackers. The entire call is likely a scam designed to gather intelligence.'
      },
      {
        text: 'Ask them to call back later when I have more time',
        isCorrect: false,
        explanation: 'This keeps you engaged with a potential scammer. The best response is to hang up and report the call.'
      }
    ],
    difficulty: 'medium',
    points: 30
  },
  {
    type: 'baiting',
    title: 'The Urgent Software Update',
    description: 'A pop-up warns about a critical security issue',
    situation: 'While browsing the web, a pop-up appears claiming to be from Microsoft Security. It says your computer is infected with 5 viruses and you must call their support number immediately or download their "security tool" to remove the threats. The pop-up won\'t close and shows a countdown timer.',
    options: [
      {
        text: 'Call the number to get help removing the viruses',
        isCorrect: false,
        explanation: 'This is a tech support scam! The number leads to scammers who will try to gain remote access to your computer or charge for fake services.'
      },
      {
        text: 'Download their security tool to remove the viruses',
        isCorrect: false,
        explanation: 'The "security tool" is likely malware! Never download software from pop-ups or unsolicited warnings.'
      },
      {
        text: 'Close the browser using Task Manager and run a real antivirus scan',
        isCorrect: true,
        explanation: 'Correct! Force-close the browser, then scan with legitimate antivirus software. Real security warnings come from your installed antivirus, not pop-ups.'
      },
      {
        text: 'Click the X button to close the pop-up',
        isCorrect: false,
        explanation: 'The X button might trigger a download or redirect. Better to force-close the entire browser using Task Manager.'
      }
    ],
    difficulty: 'easy',
    points: 25
  },
  {
    type: 'vishing',
    title: 'The IRS Investigation',
    description: 'You receive a threatening call about taxes',
    situation: 'You receive a voicemail from someone claiming to be an IRS agent. They say you owe back taxes and there\'s a warrant for your arrest. You must call them back immediately and pay with gift cards or cryptocurrency to avoid being arrested within 24 hours. They provide a case number and badge number.',
    options: [
      {
        text: 'Call them back immediately to resolve the issue',
        isCorrect: false,
        explanation: 'This is a classic IRS scam! The real IRS never threatens arrest over the phone or demands payment via gift cards.'
      },
      {
        text: 'Pay with gift cards to avoid arrest',
        isCorrect: false,
        explanation: 'The IRS never accepts gift cards or cryptocurrency. This is 100% a scam designed to steal your money.'
      },
      {
        text: 'Ignore the voicemail - it\'s a scam',
        isCorrect: true,
        explanation: 'Absolutely correct! The IRS contacts taxpayers by mail, not threatening phone calls. They never demand immediate payment or threaten arrest.'
      },
      {
        text: 'Call the IRS directly to check if I owe taxes',
        isCorrect: false,
        explanation: 'While verifying is good practice, this particular call has all the hallmarks of a scam. You can check your tax status online or through official IRS channels.'
      }
    ],
    difficulty: 'medium',
    points: 30
  },
  {
    type: 'impersonation',
    title: 'The LinkedIn Recruiter',
    description: 'A recruiter offers an amazing job opportunity',
    situation: 'You receive a LinkedIn message from a recruiter at a prestigious company offering a high-paying remote position. They want to interview you immediately via a messaging app you\'ve never heard of. They ask you to fill out a "background check form" that requests your SSN, date of birth, bank account for direct deposit setup, and copies of your driver\'s license and passport.',
    options: [
      {
        text: 'Provide all the information to secure this great opportunity',
        isCorrect: false,
        explanation: 'This is identity theft in progress! Legitimate recruiters never ask for SSN, bank details, or ID copies before an official job offer.'
      },
      {
        text: 'Research the company and recruiter, then contact them through official channels',
        isCorrect: true,
        explanation: 'Perfect! Always verify job offers through the company\'s official website and HR department. Scammers create fake profiles to steal identities.'
      },
      {
        text: 'Provide only my SSN since that\'s normal for background checks',
        isCorrect: false,
        explanation: 'Background checks happen after a job offer, not during initial contact. Never share SSN with unsolicited recruiters.'
      },
      {
        text: 'Download the messaging app to do the interview',
        isCorrect: false,
        explanation: 'Unknown messaging apps could contain malware. Legitimate companies use standard platforms like Zoom, Teams, or phone calls.'
      }
    ],
    difficulty: 'hard',
    points: 40
  },
  {
    type: 'tailgating',
    title: 'The Delivery Person',
    description: 'Someone needs access to deliver a package',
    situation: 'You\'re working in your secure office when someone in a delivery uniform knocks on the locked door holding a large package. They say they have a delivery for someone on your floor but their access card isn\'t working. They ask you to let them in so they can deliver the package. You don\'t recognize them.',
    options: [
      {
        text: 'Let them in since they have a package to deliver',
        isCorrect: false,
        explanation: 'Attackers often pose as delivery personnel to gain physical access. Uniforms and packages can be easily faked.'
      },
      {
        text: 'Direct them to the main reception to get proper access',
        isCorrect: true,
        explanation: 'Correct! All deliveries should go through proper channels. Reception can verify the delivery and escort them if needed.'
      },
      {
        text: 'Take the package from them at the door',
        isCorrect: false,
        explanation: 'While this prevents unauthorized access, you should still verify the delivery is legitimate through proper channels.'
      },
      {
        text: 'Call the person the package is for to come get it',
        isCorrect: false,
        explanation: 'This still doesn\'t verify the delivery is legitimate. The proper procedure is to direct them to reception.'
      }
    ],
    difficulty: 'easy',
    points: 25
  }
];

export function getSocialEngScenario() {
  const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
  const id = uuidv4();
  const scenarioWithId = {
    id,
    ...scenario
  };
  
  // Store scenario for validation
  scenarioStore.set(id, scenarioWithId);
  
  // Clean up old scenarios (older than 15 minutes)
  const fifteenMinutesAgo = Date.now() - 15 * 60 * 1000;
  for (const [storedId, data] of scenarioStore.entries()) {
    if (data.timestamp && data.timestamp < fifteenMinutesAgo) {
      scenarioStore.delete(storedId);
    }
  }
  
  scenarioWithId.timestamp = Date.now();
  
  return scenarioWithId;
}

export function validateSocialEngResponse(scenarioId, selectedOption, timeElapsed) {
  const scenario = scenarioStore.get(scenarioId);
  
  if (!scenario) {
    return {
      correct: false,
      explanation: 'Scenario not found or expired. Please try again.',
      points: 0,
      speedBonus: 0
    };
  }
  
  const option = scenario.options[selectedOption];
  
  if (!option) {
    return {
      correct: false,
      explanation: 'Invalid option selected',
      points: 0,
      speedBonus: 0
    };
  }
  
  let points = 0;
  let speedBonus = 0;
  
  if (option.isCorrect) {
    points = scenario.points;
    // Speed bonus
    if (timeElapsed < 30) {
      speedBonus = 10;
      points += speedBonus;
    } else if (timeElapsed < 60) {
      speedBonus = 5;
      points += speedBonus;
    }
  }
  
  // Clean up used scenario
  scenarioStore.delete(scenarioId);
  
  return {
    correct: option.isCorrect,
    explanation: option.explanation,
    points,
    speedBonus,
    scenarioType: scenario.type,
    difficulty: scenario.difficulty
  };
}

// Get statistics about available scenarios
export function getScenarioStats() {
  const stats = {
    total: scenarios.length,
    byType: {},
    byDifficulty: {}
  };
  
  scenarios.forEach(scenario => {
    // Count by type
    stats.byType[scenario.type] = (stats.byType[scenario.type] || 0) + 1;
    
    // Count by difficulty
    stats.byDifficulty[scenario.difficulty] = (stats.byDifficulty[scenario.difficulty] || 0) + 1;
  });
  
  return stats;
}

// Get all scenario types
export function getScenarioTypes() {
  return [
    { id: 'pretexting', name: 'Pretexting', description: 'Creating false scenarios to extract information' },
    { id: 'baiting', name: 'Baiting', description: 'Luring victims with promises or curiosity' },
    { id: 'vishing', name: 'Vishing', description: 'Voice phishing via phone calls' },
    { id: 'tailgating', name: 'Tailgating', description: 'Unauthorized physical access attempts' },
    { id: 'impersonation', name: 'Impersonation', description: 'Pretending to be someone else' }
  ];
}
