import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Ghost, Lightbulb, Target, Shield } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface HelpChatbotProps {
  currentRoom: string;
  currentLevel?: number;
  lastAction?: string;
  wrongAttempts?: number;
  timeStuck?: number; // seconds stuck on same level
}

export default function HelpChatbot({ currentRoom, currentLevel, lastAction, wrongAttempts = 0, timeStuck = 0 }: HelpChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasOfferedHelp, setHasOfferedHelp] = useState(false);
  const [pulseHelp, setPulseHelp] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(getWelcomeMessage());
    }
  }, [isOpen]);

  // Context-aware help when user is stuck
  useEffect(() => {
    if (lastAction === 'wrong' && isOpen) {
      setTimeout(() => {
        addBotMessage(getStuckHelp());
      }, 1000);
    }
  }, [lastAction]);

  // Proactive help when user is really stuck
  useEffect(() => {
    if (!hasOfferedHelp && !isOpen) {
      // Offer help after 3 wrong attempts
      if (wrongAttempts >= 3) {
        setPulseHelp(true);
        setHasOfferedHelp(true);
      }
      // Or after being stuck for 2 minutes
      else if (timeStuck >= 120) {
        setPulseHelp(true);
        setHasOfferedHelp(true);
      }
    }
  }, [wrongAttempts, timeStuck, hasOfferedHelp, isOpen]);

  // Reset help offer when level changes
  useEffect(() => {
    setHasOfferedHelp(false);
    setPulseHelp(false);
  }, [currentLevel]);

  const addBotMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        text,
        sender: 'bot',
        timestamp: new Date()
      }]);
      setIsTyping(false);
    }, 500);
  };

  const getWelcomeMessage = () => {
    const roomHelp: Record<string, string> = {
      mansion: "🏰 Welcome to the Haunted Mansion! I'm your ghostly guide. Click on any door to enter a security challenge room. Need help navigating? Just ask!",
      phishing: "👻 Welcome to the Phishing Crypt! I'm your ghostly guide. Need help spotting fake emails? Ask me anything!",
      password: "🔐 Password Vault here! I can help you understand password strength. What's confusing you?",
      network: "🌐 Network Chamber guide at your service! Stuck on packet analysis? I'm here to help!",
      malware: "🦠 Malware Lab assistant here! Need help identifying malicious files? Just ask!",
      crypto: "🔑 Cryptography Chamber guide! Stuck on a cipher? I can give you hints!",
      websec: "🌍 Web Security Quest helper! Need hints on XSS, SQLi, or CSRF? I got you!",
      apisec: "⚡ API Security guide here! Confused about REST vulnerabilities? Ask away!",
      redteam: "⚔️ Red vs Blue mentor! Need attack or defense strategies? I'm here!",
      socialeng: "🎭 Social Engineering coach! Stuck on manipulation detection? Let's talk!",
      wireless: "📡 Wireless Security expert! Confused about rogues or packet capture? Ask me!",
      terminal: "💻 Terminal guide here! Need help with Linux commands? I'll explain!"
    };

    return roomHelp[currentRoom] || "👻 HauntHub Helper here! What room are you in? I can guide you through any challenge!";
  };

  const getStuckHelp = () => {
    const stuckHelp: Record<string, string> = {
      phishing: "Got it wrong? Look for: suspicious sender addresses, urgent language, spelling errors, and mismatched URLs. Hover over links to see the real destination!",
      password: "Password rejected? Remember: 12+ characters, mix uppercase/lowercase, numbers, symbols. Avoid dictionary words and common patterns!",
      network: "Wrong packet? Check: source/destination IPs, port numbers, protocol type. Suspicious traffic often uses non-standard ports!",
      malware: "Missed the malware? Look for: suspicious file extensions (.exe, .scr), obfuscated code, registry modifications, and network connections!",
      crypto: "Cipher stumping you? Try: frequency analysis for substitution, look for patterns, check common cipher types (Caesar, Vigenère, RSA)!",
      websec: "Vulnerability missed? Check for: unvalidated inputs, missing authentication, exposed endpoints, weak session management!",
      apisec: "API challenge failed? Look for: missing authentication, rate limiting issues, exposed sensitive data, improper error handling!",
      redteam: "Attack failed? Remember: reconnaissance first, find vulnerabilities, exploit carefully, maintain access, cover tracks!",
      socialeng: "Manipulation missed? Watch for: authority pressure, urgency tactics, emotional manipulation, too-good-to-be-true offers!",
      wireless: "Rogue detection failed? Use Advanced Analysis! Check: vendor mismatches, short uptime, erratic signals, aggressive beaconing, non-standard channels!",
      terminal: "Command failed? Check syntax! Common commands: ls (list), cd (change dir), cat (read file), grep (search), chmod (permissions)!"
    };

    return stuckHelp[currentRoom] || "Don't give up! Try analyzing the challenge more carefully. What specific part is confusing you?";
  };

  const getContextualResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();

    // Room-specific responses
    if (currentRoom === 'mansion') {
      if (msg.includes('room') || msg.includes('door') || msg.includes('enter')) {
        return "Click on any glowing door to enter a challenge room! Each room teaches different security skills: Phishing (emails), Passwords, Network Analysis, Malware Detection, Cryptography, Web Security, API Security, Terminal Commands, Social Engineering, Red Team, and Wireless Security!";
      }
      if (msg.includes('navigate') || msg.includes('control') || msg.includes('move')) {
        return "Use your mouse to rotate the mansion view! Scroll to zoom in/out. Click the zoom buttons in the top-right for quick controls. Click on doors to enter rooms!";
      }
      if (msg.includes('start') || msg.includes('begin') || msg.includes('first')) {
        return "New to HauntHub? Start with easier rooms: Phishing (spot fake emails), Password (learn password strength), or Terminal (basic Linux commands). Work your way up to harder challenges like Crypto, Red Team, and Wireless Security!";
      }
      if (msg.includes('progress') || msg.includes('score') || msg.includes('stats')) {
        return "Your progress is tracked automatically! Complete challenges to earn points, build streaks, and climb the leaderboard. Check the top-left corner for your current score and stats!";
      }
      if (msg.includes('difficulty') || msg.includes('hard') || msg.includes('easy')) {
        return "Rooms by difficulty: EASY (Phishing, Password, Terminal), MEDIUM (Network, Malware, Social Engineering), HARD (Crypto, Web Security, API Security, Red Team, Wireless Security). Start easy and level up!";
      }
    }

    if (currentRoom === 'wireless') {
      if (msg.includes('rogue') || msg.includes('detect')) {
        return "To detect rogues: 1) Look for duplicate SSIDs with different vendors (Evil Twin!), 2) Check uptime - rogues have short uptime (<1 day), 3) Use Advanced Analysis to see signal stability graphs, 4) Check beacon intervals (<95ms = suspicious), 5) Non-standard channels (not 1, 6, 11) are red flags!";
      }
      if (msg.includes('packet') || msg.includes('capture')) {
        return "Packet Capture tips: Only click GREEN packets labeled 'HANDSHAKE'! Red and gray packets will cost you a life. Handshakes are rare (10% spawn rate), so stay focused and click fast when you see green!";
      }
      if (msg.includes('deauth') || msg.includes('defense')) {
        return "Deauth Defense strategy: 1) Scan immediately (you only get 1 scan!), 2) Study the AP list and memorize which are rogues (look for Unknown vendors, short uptime), 3) When RED ALERT appears, check if it's a rogue, 4) ONLY block if it's a rogue - blocking legitimate = lose life!";
      }
      if (msg.includes('wps') || msg.includes('pin')) {
        return "WPS Cracking tips: Rogue APs use these common PINs: 12345670 (most common), 00000000, 11111111, 12341234, 87654321. Try these on suspicious APs (Unknown vendor, short uptime). Wrong guess = lose life + lose 200 points!";
      }
    }

    if (currentRoom === 'phishing') {
      if (msg.includes('how') || msg.includes('detect') || msg.includes('spot')) {
        return "Phishing detection checklist: 1) Check sender email (does it match the company?), 2) Look for urgency/threats, 3) Hover over links (do they match?), 4) Check for spelling errors, 5) Verify attachments, 6) Look for generic greetings!";
      }
      if (msg.includes('link') || msg.includes('url')) {
        return "URL analysis: Hover over links to see the real destination. Phishing links often use: misspelled domains (g00gle.com), suspicious TLDs (.tk, .ml), IP addresses, or URL shorteners!";
      }
      if (msg.includes('sender') || msg.includes('email') || msg.includes('from')) {
        return "Check sender carefully! Phishing emails use: fake domains (paypa1.com), free email services (gmail for 'banks'), misspellings, or completely unrelated domains. Legitimate companies use their official domain!";
      }
      if (msg.includes('urgent') || msg.includes('threat')) {
        return "Urgency is a RED FLAG! Phishers create panic: 'Account will be closed!', 'Verify NOW!', 'Suspicious activity detected!'. Real companies give you time and multiple contact options.";
      }
    }

    if (currentRoom === 'password') {
      if (msg.includes('strong') || msg.includes('secure') || msg.includes('good')) {
        return "Strong passwords need: 12+ characters, uppercase + lowercase, numbers, symbols, NO dictionary words, NO personal info (birthdays, names), NO patterns (123, abc). Use passphrases like 'Coffee!Mug$Blue7Sky'!";
      }
      if (msg.includes('weak') || msg.includes('bad') || msg.includes('crack')) {
        return "Weak passwords to AVOID: password123, qwerty, 12345678, admin, your name/birthday, single words, keyboard patterns. These crack in seconds!";
      }
      if (msg.includes('length') || msg.includes('long')) {
        return "Length matters! 8 chars = crackable in hours. 12 chars = years. 16+ chars = centuries! Each extra character exponentially increases security.";
      }
    }

    if (currentRoom === 'network') {
      if (msg.includes('packet') || msg.includes('traffic')) {
        return "Analyze packets by: 1) Source/Destination IPs (internal vs external), 2) Port numbers (80=HTTP, 443=HTTPS, 22=SSH, 3389=RDP), 3) Protocol (TCP, UDP, ICMP), 4) Payload size, 5) Frequency. Anomalies = threats!";
      }
      if (msg.includes('port') || msg.includes('service')) {
        return "Common ports: 80 (HTTP), 443 (HTTPS), 22 (SSH), 21 (FTP), 25 (SMTP), 3389 (RDP), 3306 (MySQL). Suspicious: high ports (>10000), non-standard services, or unusual combinations!";
      }
      if (msg.includes('suspicious') || msg.includes('anomaly')) {
        return "Suspicious traffic signs: 1) Unusual ports, 2) Large data transfers at odd hours, 3) Connections to unknown IPs, 4) Port scanning patterns, 5) Encrypted traffic to weird destinations, 6) Repeated failed connections!";
      }
    }

    if (currentRoom === 'malware') {
      if (msg.includes('detect') || msg.includes('identify') || msg.includes('find')) {
        return "Malware indicators: 1) Suspicious extensions (.exe, .scr, .bat, .vbs), 2) Obfuscated code, 3) Registry modifications, 4) Network connections, 5) File system changes, 6) Process injection, 7) Anti-analysis techniques!";
      }
      if (msg.includes('behavior') || msg.includes('action')) {
        return "Malware behaviors: Creates files in system folders, modifies registry, connects to C&C servers, injects into processes, disables security tools, encrypts files (ransomware), steals credentials, keylogging!";
      }
      if (msg.includes('type') || msg.includes('kind')) {
        return "Malware types: Virus (infects files), Worm (self-replicates), Trojan (disguised), Ransomware (encrypts), Spyware (steals data), Rootkit (hides), Keylogger (records keys), Botnet (remote control)!";
      }
    }

    if (currentRoom === 'crypto') {
      if (msg.includes('caesar') || msg.includes('shift')) {
        return "Caesar cipher: Each letter is shifted by a fixed number. Try all 26 possible shifts! Look for common words like 'THE', 'AND', 'IS' to identify the correct shift. ROT13 is Caesar with shift 13!";
      }
      if (msg.includes('frequency')) {
        return "Frequency analysis: Count letter occurrences. In English, E is most common (12.7%), followed by T (9.1%), A (8.2%), O (7.5%), I (7.0%), N (6.7%). Match the most frequent cipher letter to E!";
      }
      if (msg.includes('vigenere') || msg.includes('keyword')) {
        return "Vigenère cipher: Uses a keyword for multiple shifts. Find the keyword length using Kasiski examination or index of coincidence, then solve each Caesar shift! Common keywords: short words (3-7 letters).";
      }
      if (msg.includes('base64') || msg.includes('encoding')) {
        return "Base64 encoding: Converts binary to text using A-Z, a-z, 0-9, +, /. Look for '=' padding at end. Not encryption, just encoding! Decode to reveal hidden data.";
      }
      if (msg.includes('hash') || msg.includes('md5') || msg.includes('sha')) {
        return "Hashes: One-way functions (can't reverse). MD5 (32 hex chars), SHA1 (40 hex), SHA256 (64 hex). Crack using rainbow tables or brute force. Check hash databases online!";
      }
      if (msg.includes('rsa') || msg.includes('public') || msg.includes('private')) {
        return "RSA: Public key encrypts, private key decrypts. Based on prime factorization. Small keys (<1024 bits) are vulnerable. Look for weak primes or small exponents!";
      }
    }

    if (currentRoom === 'websec') {
      if (msg.includes('xss') || msg.includes('script')) {
        return "XSS (Cross-Site Scripting): Inject JavaScript into web pages. Try: <script>alert(1)</script>, <img src=x onerror=alert(1)>, <svg onload=alert(1)>. Look for unvalidated inputs!";
      }
      if (msg.includes('sql') || msg.includes('injection')) {
        return "SQL Injection: Manipulate database queries. Try: ' OR '1'='1, '; DROP TABLE users--, ' UNION SELECT * FROM passwords--. Look for login forms, search boxes, URL parameters!";
      }
      if (msg.includes('csrf') || msg.includes('forgery')) {
        return "CSRF (Cross-Site Request Forgery): Force users to execute unwanted actions. Check for missing CSRF tokens, predictable requests, or lack of origin validation!";
      }
      if (msg.includes('lfi') || msg.includes('file') || msg.includes('path')) {
        return "LFI (Local File Inclusion): Access unauthorized files. Try: ../../etc/passwd, ..\\..\\windows\\system32\\config\\sam. Look for file parameters in URLs!";
      }
      if (msg.includes('auth') || msg.includes('bypass')) {
        return "Auth bypass: Look for: missing authentication checks, weak session management, predictable tokens, privilege escalation, insecure direct object references (IDOR)!";
      }
    }

    if (currentRoom === 'apisec') {
      if (msg.includes('rest') || msg.includes('endpoint')) {
        return "REST API security: Check for: missing authentication, broken object level authorization (BOLA), excessive data exposure, lack of rate limiting, mass assignment, security misconfiguration!";
      }
      if (msg.includes('auth') || msg.includes('token') || msg.includes('jwt')) {
        return "API authentication: Look for: missing tokens, weak JWT secrets, token in URL (should be header), no expiration, predictable tokens, lack of refresh mechanism!";
      }
      if (msg.includes('rate') || msg.includes('limit')) {
        return "Rate limiting: APIs should limit requests to prevent abuse. Test by: sending many requests quickly, checking for 429 status, looking for X-RateLimit headers. No limit = vulnerability!";
      }
      if (msg.includes('data') || msg.includes('exposure')) {
        return "Data exposure: APIs often leak sensitive data. Check responses for: passwords, tokens, internal IDs, PII, system info. Only return what's needed!";
      }
    }

    if (currentRoom === 'redteam') {
      if (msg.includes('attack') || msg.includes('red') || msg.includes('offensive')) {
        return "Red Team strategy: 1) Reconnaissance (scan, enumerate), 2) Identify vulnerabilities, 3) Exploit weaknesses, 4) Maintain access, 5) Cover tracks. Always think like an attacker!";
      }
      if (msg.includes('defend') || msg.includes('blue') || msg.includes('defensive')) {
        return "Blue Team strategy: 1) Monitor logs, 2) Detect anomalies, 3) Block attacks quickly, 4) Patch vulnerabilities, 5) Investigate incidents. Think prevention and detection!";
      }
      if (msg.includes('recon') || msg.includes('scan')) {
        return "Reconnaissance: Gather info before attacking. Use: nmap (port scan), whois (domain info), DNS enumeration, Google dorking, social media OSINT. Knowledge is power!";
      }
      if (msg.includes('exploit') || msg.includes('vulnerability')) {
        return "Exploitation: Once you find a vuln, exploit it! Use: Metasploit, custom scripts, known CVEs. Always have a backup plan and know your exit strategy!";
      }
      if (msg.includes('persist') || msg.includes('maintain')) {
        return "Persistence: Maintain access after initial compromise. Methods: backdoors, scheduled tasks, registry keys, rootkits, compromised accounts. Stay hidden!";
      }
    }

    if (currentRoom === 'socialeng') {
      if (msg.includes('detect') || msg.includes('spot') || msg.includes('identify')) {
        return "Social engineering red flags: 1) Urgency/pressure, 2) Authority claims, 3) Emotional manipulation, 4) Too good to be true, 5) Requests for sensitive info, 6) Unusual requests, 7) Inconsistencies!";
      }
      if (msg.includes('phishing') || msg.includes('email')) {
        return "Phishing tactics: Fake urgency, impersonation, malicious links/attachments, spoofed sender, poor grammar, generic greetings. Always verify sender through official channels!";
      }
      if (msg.includes('pretexting') || msg.includes('story')) {
        return "Pretexting: Attacker creates fake scenario to gain trust. They research you, build believable story, ask seemingly innocent questions. Verify identity before sharing anything!";
      }
      if (msg.includes('baiting') || msg.includes('offer')) {
        return "Baiting: Offering something enticing (free gift, job offer, prize) to trick you. If it's too good to be true, it probably is! Verify legitimacy independently.";
      }
      if (msg.includes('tailgating') || msg.includes('physical')) {
        return "Physical social engineering: Tailgating (following into secure areas), dumpster diving (trash for info), shoulder surfing (watching screens/keyboards). Always be aware of surroundings!";
      }
    }

    if (currentRoom === 'terminal') {
      if (msg.includes('command') || msg.includes('linux') || msg.includes('bash')) {
        return "Essential commands: ls (list files), cd (change directory), cat (read file), grep (search), find (locate files), chmod (permissions), sudo (admin). Type 'help' in terminal for more!";
      }
      if (msg.includes('file') || msg.includes('directory')) {
        return "File operations: ls (list), cd (navigate), pwd (current dir), mkdir (create dir), rm (delete), cp (copy), mv (move), cat (view), nano/vim (edit). Use 'man <command>' for help!";
      }
      if (msg.includes('permission') || msg.includes('chmod')) {
        return "Permissions: Read (r=4), Write (w=2), Execute (x=1). chmod 755 = rwxr-xr-x (owner full, others read+execute). chmod 644 = rw-r--r-- (owner read+write, others read only)!";
      }
      if (msg.includes('search') || msg.includes('find') || msg.includes('grep')) {
        return "Search tools: grep (search in files): grep 'pattern' file.txt, find (locate files): find / -name 'file.txt', locate (fast search): locate filename. Use -i for case-insensitive!";
      }
    }

    // General responses
    if (msg.includes('hint') || msg.includes('help') || msg.includes('stuck')) {
      return getStuckHelp();
    }

    if (msg.includes('combo') || msg.includes('power')) {
      return "Build combos by making correct decisions in a row! Earn power-ups: 5 combo = Extra Scan, 7 combo = Shield, 10 combo = Reveal Rogue, 15 combo = Slow Time. Higher combo = higher multiplier (up to 3x)!";
    }

    if (msg.includes('score') || msg.includes('points')) {
      return "Maximize score by: 1) Building high combos for multipliers, 2) Completing levels quickly, 3) Avoiding mistakes (breaks combo), 4) Using power-ups strategically, 5) Unlocking achievements!";
    }

    if (msg.includes('level') || msg.includes('progress')) {
      return `You're on level ${currentLevel || 1}! Complete challenges to advance. Each level gets harder but rewards more points. Keep your combo high for maximum score!`;
    }

    if (msg.includes('achievement') || msg.includes('unlock')) {
      return "Achievements unlock through: high combos, perfect levels, speed runs, using power-ups, completing rooms. Check your stats to see progress!";
    }

    // Default response
    return "I'm here to help! Ask me about: specific challenges, game mechanics, security concepts, or strategies. What's confusing you?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    
    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Show typing indicator
    setIsTyping(true);

    try {
      // Try AI response first
      const response = await fetch('http://localhost:3000/api/chatbot/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          room: currentRoom,
          context: {
            level: currentLevel,
            wrongAttempts,
            timeStuck,
            lastAction
          }
        })
      });

      const data = await response.json();

      if (data.fallback || !response.ok) {
        // Fall back to rule-based response
        const fallbackResponse = getContextualResponse(userMessage);
        addBotMessage(fallbackResponse);
      } else {
        // Use AI response
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          text: data.reply,
          sender: 'bot',
          timestamp: new Date()
        }]);
      }
    } catch (error) {
      // Network error - use fallback
      console.error('Chat error:', error);
      const fallbackResponse = getContextualResponse(userMessage);
      addBotMessage(fallbackResponse);
    }
  };

  const getQuickHelp = () => {
    const roomQuickHelp: Record<string, Array<{ icon: any; text: string; query: string }>> = {
      phishing: [
        { icon: Target, text: "How to detect phishing?", query: "how to detect phishing" },
        { icon: Lightbulb, text: "Check sender email", query: "sender email" },
        { icon: Shield, text: "Analyze URLs", query: "url analysis" },
        { icon: Ghost, text: "Urgency red flags", query: "urgent threats" }
      ],
      password: [
        { icon: Target, text: "Strong password tips", query: "strong password" },
        { icon: Lightbulb, text: "What makes weak?", query: "weak password" },
        { icon: Shield, text: "Password length", query: "password length" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      network: [
        { icon: Target, text: "Analyze packets", query: "packet analysis" },
        { icon: Lightbulb, text: "Common ports", query: "port numbers" },
        { icon: Shield, text: "Suspicious traffic", query: "suspicious traffic" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      malware: [
        { icon: Target, text: "Detect malware", query: "detect malware" },
        { icon: Lightbulb, text: "Malware behaviors", query: "malware behavior" },
        { icon: Shield, text: "Malware types", query: "malware types" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      crypto: [
        { icon: Target, text: "Caesar cipher help", query: "caesar cipher" },
        { icon: Lightbulb, text: "Frequency analysis", query: "frequency analysis" },
        { icon: Shield, text: "Hash cracking", query: "hash cracking" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      websec: [
        { icon: Target, text: "XSS attacks", query: "xss injection" },
        { icon: Lightbulb, text: "SQL injection", query: "sql injection" },
        { icon: Shield, text: "CSRF explained", query: "csrf attack" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      apisec: [
        { icon: Target, text: "API vulnerabilities", query: "rest api security" },
        { icon: Lightbulb, text: "Authentication", query: "api authentication" },
        { icon: Shield, text: "Rate limiting", query: "rate limiting" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      redteam: [
        { icon: Target, text: "Attack strategy", query: "red team attack" },
        { icon: Lightbulb, text: "Defense strategy", query: "blue team defend" },
        { icon: Shield, text: "Reconnaissance", query: "recon scanning" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      socialeng: [
        { icon: Target, text: "Detect manipulation", query: "detect social engineering" },
        { icon: Lightbulb, text: "Phishing tactics", query: "phishing email" },
        { icon: Shield, text: "Pretexting signs", query: "pretexting story" },
        { icon: Ghost, text: "Give me a hint", query: "hint" }
      ],
      wireless: [
        { icon: Target, text: "Detect rogues", query: "how to detect rogues" },
        { icon: Lightbulb, text: "Packet capture", query: "packet capture" },
        { icon: Shield, text: "Deauth defense", query: "deauth defense" },
        { icon: Ghost, text: "WPS cracking", query: "wps pin" }
      ],
      terminal: [
        { icon: Target, text: "Linux commands", query: "linux commands" },
        { icon: Lightbulb, text: "File operations", query: "file directory" },
        { icon: Shield, text: "Permissions", query: "chmod permissions" },
        { icon: Ghost, text: "Search tools", query: "grep find" }
      ]
    };

    return roomQuickHelp[currentRoom] || [
      { icon: Target, text: "Give me a hint", query: "hint" },
      { icon: Lightbulb, text: "Explain this room", query: "help" },
      { icon: Shield, text: "What are power-ups?", query: "power ups" },
      { icon: Ghost, text: "How to score?", query: "score points" }
    ];
  };

  const quickHelp = getQuickHelp();

  return (
    <>
      {/* Floating Ghost Button */}
      <motion.div
        className="fixed bottom-8 right-8 z-50"
        animate={{
          y: isOpen ? 0 : [0, -10, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <motion.button
          whileHover={{ scale: 1.15, rotate: [0, -5, 5, -5, 5, 0] }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsOpen(!isOpen);
            setPulseHelp(false);
          }}
          className="relative group"
        >
          {/* Ghost Body */}
          <motion.div
            animate={{
              opacity: pulseHelp ? [0.9, 1, 0.9] : 1,
              filter: pulseHelp ? [
                'drop-shadow(0 0 10px rgba(234, 179, 8, 0.8))',
                'drop-shadow(0 0 20px rgba(234, 179, 8, 1))',
                'drop-shadow(0 0 10px rgba(234, 179, 8, 0.8))'
              ] : [
                'drop-shadow(0 0 10px rgba(139, 92, 246, 0.6))',
                'drop-shadow(0 0 20px rgba(139, 92, 246, 0.8))',
                'drop-shadow(0 0 10px rgba(139, 92, 246, 0.6))'
              ]
            }}
            transition={{
              duration: pulseHelp ? 0.5 : 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`relative w-20 h-24 ${
              pulseHelp ? 'text-yellow-400' : 'text-purple-400'
            } transition-colors duration-300`}
          >
            {isOpen ? (
              // X icon when open
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-purple-600 rounded-full p-4 border-2 border-purple-400">
                  <X className="w-8 h-8 text-white" />
                </div>
              </div>
            ) : (
              // Ghost SVG
              <svg
                viewBox="0 0 100 120"
                fill="currentColor"
                className="w-full h-full"
              >
                {/* Ghost body */}
                <path
                  d="M50 10 C30 10, 15 25, 15 45 L15 95 L25 85 L35 95 L45 85 L55 95 L65 85 L75 95 L85 85 L85 45 C85 25, 70 10, 50 10 Z"
                  className="transition-all duration-300"
                />
                
                {/* Eyes */}
                <motion.circle
                  cx="38"
                  cy="45"
                  r="5"
                  fill="currentColor"
                  className="text-gray-900"
                  animate={{
                    scaleY: [1, 0.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                />
                <motion.circle
                  cx="62"
                  cy="45"
                  r="5"
                  fill="currentColor"
                  className="text-gray-900"
                  animate={{
                    scaleY: [1, 0.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                />
                
                {/* Mouth */}
                <path
                  d="M40 60 Q50 70, 60 60"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  className="text-gray-900"
                />
              </svg>
            )}
          </motion.div>

          {/* Help Badge */}
          {!isOpen && (
            <motion.div
              animate={{
                scale: pulseHelp ? [1, 1.3, 1] : [1, 1.2, 1],
                rotate: pulseHelp ? [0, 10, -10, 10, 0] : 0
              }}
              transition={{
                scale: { duration: pulseHelp ? 0.5 : 1, repeat: Infinity },
                rotate: { duration: 0.5, repeat: Infinity }
              }}
              className={`absolute -top-2 -right-2 ${
                pulseHelp ? 'bg-yellow-500' : 'bg-red-500'
              } text-white text-sm font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg border-2 border-white`}
            >
              {pulseHelp ? '!' : '?'}
            </motion.div>
          )}

          {/* Glow effect on hover */}
          <motion.div
            className={`absolute inset-0 rounded-full ${
              pulseHelp ? 'bg-yellow-400' : 'bg-purple-400'
            } opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300`}
          />
        </motion.button>
      </motion.div>

      {/* Stuck notification */}
      <AnimatePresence>
        {pulseHelp && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed bottom-24 right-8 bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg shadow-xl z-50 max-w-xs"
          >
            <div className="flex items-center gap-2">
              <Ghost className="w-5 h-5" />
              <span className="text-sm font-bold">Need help? I'm here! 👻</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-8 w-96 h-[600px] bg-gray-800 border-2 border-purple-500 rounded-lg shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="bg-purple-600 p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Ghost className="w-6 h-6 text-white" />
                <div>
                  <div className="text-white font-bold">HauntHub Helper</div>
                  <div className="text-purple-200 text-xs">Your ghostly guide</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-purple-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-900">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      msg.sender === 'user'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-700 text-gray-100'
                    }`}
                  >
                    {msg.sender === 'bot' && (
                      <Ghost className="w-4 h-4 inline mr-2 text-purple-400" />
                    )}
                    <span className="text-sm">{msg.text}</span>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-gray-700 rounded-lg p-3">
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        className="w-2 h-2 bg-purple-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 bg-purple-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 bg-purple-400 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Help Buttons */}
            {messages.length <= 1 && (
              <div className="p-3 bg-gray-800 border-t border-gray-700">
                <div className="text-xs text-gray-400 mb-2">Quick Help:</div>
                <div className="grid grid-cols-2 gap-2">
                  {quickHelp.map((help, i) => {
                    const Icon = help.icon;
                    return (
                      <motion.button
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setInput(help.query);
                          handleSend();
                        }}
                        className="bg-gray-700 hover:bg-gray-600 text-white text-xs p-2 rounded flex items-center gap-2"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{help.text}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-gray-800 border-t border-gray-700 rounded-b-lg">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white rounded-lg px-4 py-2"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
