// Wireless Security Challenge Generator

const ssidTemplates = [
  'CoffeeShop_WiFi', 'HomeNetwork', 'Office_Guest', 'Linksys', 
  'NETGEAR', 'TP-Link_5G', 'Xfinity', 'ATT-WiFi',
  'FREE_WIFI', 'Public_Network', 'Guest_Access', 'Starbucks',
  'Airport_WiFi', 'Hotel_Guest', 'Library_Public', 'McDonalds'
];

const threats = [
  {
    name: 'Evil Twin',
    description: 'Fake AP mimicking legitimate network to steal credentials',
    cve: 'CAPEC-94'
  },
  {
    name: 'Deauth Attack',
    description: 'Forces clients to disconnect and reconnect to rogue AP',
    cve: 'CVE-2019-15126'
  },
  {
    name: 'Packet Sniffing',
    description: 'Intercepting unencrypted network traffic',
    cve: 'CWE-319'
  },
  {
    name: 'MITM Attack',
    description: 'Man-in-the-middle attack intercepting communications',
    cve: 'CWE-300'
  },
  {
    name: 'WEP Cracking',
    description: 'Exploiting weak WEP encryption to gain network access',
    cve: 'CVE-2001-0819'
  },
  {
    name: 'KRACK Attack',
    description: 'Key Reinstallation Attack against WPA2',
    cve: 'CVE-2017-13077'
  }
];

function generateMAC() {
  return Array(6).fill(0)
    .map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0'))
    .join(':');
}

function generateChallenge(level = 1) {
  const numAPs = 8 + level * 2;
  const numRogues = 2 + level;
  const accessPoints = [];

  for (let i = 0; i < numAPs; i++) {
    const isRogue = i < numRogues;
    const isMalicious = isRogue && Math.random() > 0.5;
    const threat = isMalicious ? threats[Math.floor(Math.random() * threats.length)] : null;
    
    const ssid = ssidTemplates[Math.floor(Math.random() * ssidTemplates.length)] + 
                 (isRogue ? '_' + Math.random().toString(36).substr(2, 4) : '');
    
    const encryption = isRogue 
      ? (Math.random() > 0.7 ? 'Open' : 'WEP')
      : ['WPA2', 'WPA3'][Math.floor(Math.random() * 2)];

    accessPoints.push({
      id: i,
      ssid,
      signal: Math.floor(Math.random() * 40) + 60,
      encryption,
      isRogue,
      isMalicious,
      channel: Math.floor(Math.random() * 11) + 1,
      mac: generateMAC(),
      threat: threat ? threat.name : '',
      threatDescription: threat ? threat.description : '',
      cve: threat ? threat.cve : '',
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 10
    });
  }

  return {
    level,
    accessPoints,
    totalRogues: numRogues,
    timeLimit: 60,
    hints: [
      'WEP and Open networks are highly vulnerable',
      'Check for suspicious SSID names with random characters',
      'Rogue APs often use weak or no encryption',
      'Look for duplicate network names (Evil Twin attacks)',
      'Unusual channels may indicate rogue access points'
    ]
  };
}

function validateAnswer(apId, userSaysRogue, level) {
  // In a real implementation, this would check against stored challenge data
  // For now, we'll return a generic response
  return {
    correct: true, // This should be calculated based on actual AP data
    points: userSaysRogue ? 100 : 50,
    explanation: userSaysRogue 
      ? 'Correct! This was a rogue access point with weak security.'
      : 'Correct! This is a legitimate access point with proper encryption.'
  };
}

function getSecurityTips() {
  return [
    {
      title: 'Use WPA3 Encryption',
      description: 'WPA3 is the latest and most secure WiFi encryption standard. It provides better protection against brute-force attacks.',
      category: 'encryption'
    },
    {
      title: 'Disable WPS',
      description: 'WiFi Protected Setup (WPS) has known vulnerabilities. Disable it on your router.',
      category: 'configuration'
    },
    {
      title: 'Change Default Credentials',
      description: 'Always change the default admin username and password on your router.',
      category: 'authentication'
    },
    {
      title: 'Enable MAC Filtering',
      description: 'Restrict network access to known device MAC addresses.',
      category: 'access-control'
    },
    {
      title: 'Hide SSID',
      description: 'Disabling SSID broadcast adds a layer of obscurity (though not true security).',
      category: 'configuration'
    },
    {
      title: 'Use VPN on Public WiFi',
      description: 'Always use a VPN when connecting to public or untrusted networks.',
      category: 'best-practices'
    },
    {
      title: 'Regular Firmware Updates',
      description: 'Keep your router firmware updated to patch security vulnerabilities.',
      category: 'maintenance'
    },
    {
      title: 'Strong WiFi Password',
      description: 'Use a long, complex password with mixed characters for your WiFi network.',
      category: 'authentication'
    }
  ];
}

export default {
  generateChallenge,
  validateAnswer,
  getSecurityTips
};
