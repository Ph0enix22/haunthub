import { v4 as uuidv4 } from 'uuid';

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
    name: 'Open Share Enumeration',
    description: 'Find and access open network shares',
    difficulty: 'easy',
    steps: [
      { action: 'scan', target: 'SMB shares', tool: 'smbclient', hint: 'Type "scan" to find network shares' },
      { action: 'list', target: 'share contents', tool: 'smbmap', hint: 'Type "list" to view share files' },
      { action: 'download', target: 'sensitive files', tool: 'smbget', hint: 'Type "download" to extract data' }
    ],
    points: { red: 22, blue: 27 }
  },
  {
    name: 'Unpatched Service Exploit',
    description: 'Exploit known vulnerability in outdated service',
    difficulty: 'easy',
    steps: [
      { action: 'scan', target: 'services', tool: 'nmap', hint: 'Type "scan" to identify service versions' },
      { action: 'search', target: 'exploits', tool: 'searchsploit', hint: 'Type "search" to find known exploits' },
      { action: 'execute', target: 'exploit', tool: 'metasploit', hint: 'Type "execute" to run the exploit' }
    ],
    points: { red: 25, blue: 30 }
  },
  {
    name: 'DNS Enumeration',
    description: 'Gather information through DNS queries',
    difficulty: 'easy',
    steps: [
      { action: 'query', target: 'DNS records', tool: 'dig', hint: 'Type "query" to request DNS information' },
      { action: 'transfer', target: 'zone data', tool: 'dnsrecon', hint: 'Type "transfer" to attempt zone transfer' },
      { action: 'map', target: 'subdomains', tool: 'fierce', hint: 'Type "map" to discover subdomains' }
    ],
    points: { red: 20, blue: 25 }
  },
  {
    name: 'FTP Anonymous Access',
    description: 'Access FTP server with anonymous login',
    difficulty: 'easy',
    steps: [
      { action: 'connect', target: 'FTP server', tool: 'ftp', hint: 'Type "connect" to access FTP service' },
      { action: 'browse', target: 'directories', tool: 'ls', hint: 'Type "browse" to list files' },
      { action: 'retrieve', target: 'files', tool: 'get', hint: 'Type "retrieve" to download sensitive data' }
    ],
    points: { red: 18, blue: 23 }
  },
  {
    name: 'Web Directory Traversal',
    description: 'Access restricted files through path traversal',
    difficulty: 'easy',
    steps: [
      { action: 'test', target: 'file paths', tool: 'burp suite', hint: 'Type "test" to try path traversal' },
      { action: 'navigate', target: 'parent directories', tool: 'manual', hint: 'Type "navigate" to move up directories' },
      { action: 'read', target: 'sensitive files', tool: 'curl', hint: 'Type "read" to access restricted files' }
    ],
    points: { red: 23, blue: 28 }
  },
  {
    name: 'Telnet Exploitation',
    description: 'Exploit insecure Telnet service',
    difficulty: 'easy',
    steps: [
      { action: 'connect', target: 'telnet service', tool: 'telnet', hint: 'Type "connect" to access Telnet' },
      { action: 'capture', target: 'credentials', tool: 'wireshark', hint: 'Type "capture" to sniff cleartext passwords' },
      { action: 'login', target: 'system', tool: 'telnet', hint: 'Type "login" to access with captured creds' }
    ],
    points: { red: 22, blue: 27 }
  },
  {
    name: 'HTTP Basic Auth Bypass',
    description: 'Bypass weak HTTP authentication',
    difficulty: 'easy',
    steps: [
      { action: 'identify', target: 'auth mechanism', tool: 'browser', hint: 'Type "identify" to detect auth type' },
      { action: 'crack', target: 'credentials', tool: 'hydra', hint: 'Type "crack" to brute force auth' },
      { action: 'access', target: 'protected area', tool: 'curl', hint: 'Type "access" to enter restricted zone' }
    ],
    points: { red: 21, blue: 26 }
  },
  {
    name: 'SNMP Community String Attack',
    description: 'Extract information using default SNMP strings',
    difficulty: 'easy',
    steps: [
      { action: 'scan', target: 'SNMP services', tool: 'nmap', hint: 'Type "scan" to find SNMP ports' },
      { action: 'enumerate', target: 'community strings', tool: 'onesixtyone', hint: 'Type "enumerate" to test strings' },
      { action: 'extract', target: 'system info', tool: 'snmpwalk', hint: 'Type "extract" to dump SNMP data' }
    ],
    points: { red: 24, blue: 29 }
  },
  {
    name: 'Unencrypted Traffic Sniffing',
    description: 'Capture sensitive data from unencrypted traffic',
    difficulty: 'easy',
    steps: [
      { action: 'position', target: 'network', tool: 'arpspoof', hint: 'Type "position" for man-in-the-middle' },
      { action: 'capture', target: 'packets', tool: 'wireshark', hint: 'Type "capture" to sniff traffic' },
      { action: 'extract', target: 'credentials', tool: 'dsniff', hint: 'Type "extract" to get passwords' }
    ],
    points: { red: 23, blue: 28 }
  },
  {
    name: 'Outdated CMS Exploit',
    description: 'Exploit vulnerabilities in old WordPress/Joomla',
    difficulty: 'easy',
    steps: [
      { action: 'identify', target: 'CMS version', tool: 'wpscan', hint: 'Type "identify" to detect CMS' },
      { action: 'search', target: 'vulnerabilities', tool: 'exploit-db', hint: 'Type "search" for known exploits' },
      { action: 'exploit', target: 'CMS', tool: 'metasploit', hint: 'Type "exploit" to compromise site' }
    ],
    points: { red: 25, blue: 30 }
  },
  {
    name: 'Weak SSL/TLS Configuration',
    description: 'Exploit weak encryption protocols',
    difficulty: 'easy',
    steps: [
      { action: 'scan', target: 'SSL/TLS', tool: 'sslscan', hint: 'Type "scan" to check encryption' },
      { action: 'downgrade', target: 'protocol', tool: 'sslstrip', hint: 'Type "downgrade" to force weak crypto' },
      { action: 'intercept', target: 'traffic', tool: 'mitmproxy', hint: 'Type "intercept" to capture data' }
    ],
    points: { red: 24, blue: 29 }
  },
  {
    name: 'Email Header Spoofing',
    description: 'Send spoofed emails to trick users',
    difficulty: 'easy',
    steps: [
      { action: 'craft', target: 'email', tool: 'sendemail', hint: 'Type "craft" to create fake email' },
      { action: 'spoof', target: 'sender', tool: 'smtp', hint: 'Type "spoof" to fake sender address' },
      { action: 'send', target: 'victims', tool: 'mail server', hint: 'Type "send" to deliver phishing email' }
    ],
    points: { red: 20, blue: 25 }
  },
  {
    name: 'Misconfigured CORS',
    description: 'Exploit Cross-Origin Resource Sharing misconfiguration',
    difficulty: 'easy',
    steps: [
      { action: 'test', target: 'CORS policy', tool: 'burp suite', hint: 'Type "test" to check CORS headers' },
      { action: 'craft', target: 'malicious page', tool: 'html', hint: 'Type "craft" to create exploit page' },
      { action: 'steal', target: 'data', tool: 'javascript', hint: 'Type "steal" to exfiltrate information' }
    ],
    points: { red: 22, blue: 27 }
  },
  {
    name: 'Exposed Git Repository',
    description: 'Extract sensitive data from exposed .git folder',
    difficulty: 'easy',
    steps: [
      { action: 'discover', target: '.git folder', tool: 'dirb', hint: 'Type "discover" to find .git directory' },
      { action: 'download', target: 'repository', tool: 'wget', hint: 'Type "download" to clone git data' },
      { action: 'extract', target: 'secrets', tool: 'git-dumper', hint: 'Type "extract" to find credentials' }
    ],
    points: { red: 23, blue: 28 }
  },
  // MEDIUM SCENARIOS (18-34)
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
    name: 'Cross-Site Scripting (XSS)',
    description: 'Inject malicious JavaScript into web application',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'input fields', tool: 'burp suite', hint: 'Type "identify" to find injection points' },
      { action: 'craft', target: 'payload', tool: 'manual', hint: 'Type "craft" to create XSS payload' },
      { action: 'execute', target: 'script', tool: 'browser', hint: 'Type "execute" to trigger XSS' }
    ],
    points: { red: 32, blue: 37 }
  },
  {
    name: 'Phishing Campaign',
    description: 'Launch targeted phishing attack',
    difficulty: 'medium',
    steps: [
      { action: 'research', target: 'employees', tool: 'osint', hint: 'Type "research" to gather target info' },
      { action: 'craft', target: 'email', tool: 'social engineering', hint: 'Type "craft" to create phishing email' },
      { action: 'deploy', target: 'targets', tool: 'email server', hint: 'Type "deploy" to send phishing emails' }
    ],
    points: { red: 30, blue: 35 }
  },
  {
    name: 'Man-in-the-Middle Attack',
    description: 'Intercept and modify network traffic',
    difficulty: 'medium',
    steps: [
      { action: 'poison', target: 'ARP cache', tool: 'ettercap', hint: 'Type "poison" to redirect traffic' },
      { action: 'intercept', target: 'packets', tool: 'mitmproxy', hint: 'Type "intercept" to capture data' },
      { action: 'modify', target: 'traffic', tool: 'bettercap', hint: 'Type "modify" to alter packets' }
    ],
    points: { red: 38, blue: 43 }
  },
  {
    name: 'Session Hijacking',
    description: 'Steal and reuse user session tokens',
    difficulty: 'medium',
    steps: [
      { action: 'capture', target: 'session cookie', tool: 'wireshark', hint: 'Type "capture" to sniff cookies' },
      { action: 'replay', target: 'session', tool: 'burp suite', hint: 'Type "replay" to reuse session' },
      { action: 'impersonate', target: 'user', tool: 'browser', hint: 'Type "impersonate" to act as victim' }
    ],
    points: { red: 33, blue: 38 }
  },
  {
    name: 'XML External Entity (XXE)',
    description: 'Exploit XML parser to read files',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'XML input', tool: 'burp suite', hint: 'Type "identify" to find XML parser' },
      { action: 'craft', target: 'XXE payload', tool: 'manual', hint: 'Type "craft" to create malicious XML' },
      { action: 'extract', target: 'files', tool: 'curl', hint: 'Type "extract" to read system files' }
    ],
    points: { red: 36, blue: 41 }
  },
  {
    name: 'CSRF Token Bypass',
    description: 'Bypass Cross-Site Request Forgery protection',
    difficulty: 'medium',
    steps: [
      { action: 'analyze', target: 'CSRF mechanism', tool: 'burp suite', hint: 'Type "analyze" to study protection' },
      { action: 'craft', target: 'malicious form', tool: 'html', hint: 'Type "craft" to create CSRF exploit' },
      { action: 'trigger', target: 'action', tool: 'social engineering', hint: 'Type "trigger" to execute CSRF' }
    ],
    points: { red: 34, blue: 39 }
  },
  {
    name: 'API Key Exposure',
    description: 'Find and exploit exposed API keys',
    difficulty: 'medium',
    steps: [
      { action: 'search', target: 'source code', tool: 'github', hint: 'Type "search" to find leaked keys' },
      { action: 'test', target: 'API key', tool: 'postman', hint: 'Type "test" to validate key' },
      { action: 'abuse', target: 'API', tool: 'curl', hint: 'Type "abuse" to exploit API access' }
    ],
    points: { red: 31, blue: 36 }
  },
  {
    name: 'JWT Token Manipulation',
    description: 'Forge or manipulate JSON Web Tokens',
    difficulty: 'medium',
    steps: [
      { action: 'capture', target: 'JWT token', tool: 'burp suite', hint: 'Type "capture" to intercept token' },
      { action: 'decode', target: 'payload', tool: 'jwt.io', hint: 'Type "decode" to analyze token' },
      { action: 'forge', target: 'token', tool: 'jwt_tool', hint: 'Type "forge" to create fake token' }
    ],
    points: { red: 37, blue: 42 }
  },
  {
    name: 'LDAP Injection',
    description: 'Inject malicious LDAP queries',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'LDAP input', tool: 'burp suite', hint: 'Type "identify" to find LDAP query' },
      { action: 'inject', target: 'query', tool: 'manual', hint: 'Type "inject" to modify LDAP filter' },
      { action: 'bypass', target: 'authentication', tool: 'ldapsearch', hint: 'Type "bypass" to gain access' }
    ],
    points: { red: 35, blue: 40 }
  },
  {
    name: 'Server-Side Request Forgery',
    description: 'Force server to make malicious requests',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'URL parameter', tool: 'burp suite', hint: 'Type "identify" to find SSRF point' },
      { action: 'craft', target: 'payload', tool: 'manual', hint: 'Type "craft" to create SSRF exploit' },
      { action: 'access', target: 'internal resources', tool: 'curl', hint: 'Type "access" to reach internal systems' }
    ],
    points: { red: 38, blue: 43 }
  },
  {
    name: 'File Upload Vulnerability',
    description: 'Upload malicious files to web server',
    difficulty: 'medium',
    steps: [
      { action: 'test', target: 'upload function', tool: 'burp suite', hint: 'Type "test" to check file validation' },
      { action: 'craft', target: 'webshell', tool: 'php', hint: 'Type "craft" to create malicious file' },
      { action: 'execute', target: 'shell', tool: 'browser', hint: 'Type "execute" to run uploaded shell' }
    ],
    points: { red: 36, blue: 41 }
  },
  {
    name: 'Insecure Deserialization',
    description: 'Exploit unsafe object deserialization',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'serialized data', tool: 'burp suite', hint: 'Type "identify" to find serialization' },
      { action: 'craft', target: 'payload', tool: 'ysoserial', hint: 'Type "craft" to create malicious object' },
      { action: 'inject', target: 'serialized object', tool: 'manual', hint: 'Type "inject" to execute code' }
    ],
    points: { red: 39, blue: 44 }
  },
  {
    name: 'OAuth Token Theft',
    description: 'Steal OAuth tokens through redirect manipulation',
    difficulty: 'medium',
    steps: [
      { action: 'analyze', target: 'OAuth flow', tool: 'burp suite', hint: 'Type "analyze" to study OAuth' },
      { action: 'manipulate', target: 'redirect_uri', tool: 'manual', hint: 'Type "manipulate" to change redirect' },
      { action: 'capture', target: 'access token', tool: 'malicious server', hint: 'Type "capture" to steal token' }
    ],
    points: { red: 37, blue: 42 }
  },
  {
    name: 'Command Injection',
    description: 'Inject OS commands through web application',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'command execution', tool: 'burp suite', hint: 'Type "identify" to find injection point' },
      { action: 'test', target: 'payload', tool: 'manual', hint: 'Type "test" to verify command execution' },
      { action: 'exploit', target: 'system', tool: 'reverse shell', hint: 'Type "exploit" to gain shell access' }
    ],
    points: { red: 38, blue: 43 }
  },
  {
    name: 'NoSQL Injection',
    description: 'Exploit NoSQL database vulnerabilities',
    difficulty: 'medium',
    steps: [
      { action: 'identify', target: 'NoSQL query', tool: 'burp suite', hint: 'Type "identify" to find MongoDB query' },
      { action: 'inject', target: 'query', tool: 'manual', hint: 'Type "inject" to modify NoSQL filter' },
      { action: 'extract', target: 'data', tool: 'nosqlmap', hint: 'Type "extract" to dump database' }
    ],
    points: { red: 36, blue: 41 }
  },
  // HARD SCENARIOS (35-50)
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
  {
    name: 'Ransomware Deployment',
    description: 'Deploy ransomware simulation',
    difficulty: 'hard',
    steps: [
      { action: 'infiltrate', target: 'network', tool: 'exploit', hint: 'Type "infiltrate" to gain initial access' },
      { action: 'spread', target: 'lateral movement', tool: 'psexec', hint: 'Type "spread" to move across network' },
      { action: 'encrypt', target: 'files', tool: 'ransomware', hint: 'Type "encrypt" to lock files' }
    ],
    points: { red: 50, blue: 60 }
  },
  {
    name: 'Active Directory Compromise',
    description: 'Compromise entire Active Directory domain',
    difficulty: 'hard',
    steps: [
      { action: 'enumerate', target: 'AD structure', tool: 'bloodhound', hint: 'Type "enumerate" to map AD' },
      { action: 'kerberoast', target: 'service accounts', tool: 'rubeus', hint: 'Type "kerberoast" to crack tickets' },
      { action: 'escalate', target: 'domain admin', tool: 'mimikatz', hint: 'Type "escalate" to gain DA rights' }
    ],
    points: { red: 55, blue: 65 }
  },
  {
    name: 'Zero-Day Exploit Development',
    description: 'Develop and deploy zero-day exploit',
    difficulty: 'hard',
    steps: [
      { action: 'research', target: 'vulnerability', tool: 'fuzzing', hint: 'Type "research" to find bug' },
      { action: 'develop', target: 'exploit', tool: 'python', hint: 'Type "develop" to create exploit code' },
      { action: 'deploy', target: 'target system', tool: 'metasploit', hint: 'Type "deploy" to execute exploit' }
    ],
    points: { red: 60, blue: 70 }
  },
  {
    name: 'Advanced Persistent Threat',
    description: 'Establish long-term covert access',
    difficulty: 'hard',
    steps: [
      { action: 'infiltrate', target: 'network', tool: 'spearphishing', hint: 'Type "infiltrate" for initial access' },
      { action: 'establish', target: 'C2 channel', tool: 'cobalt strike', hint: 'Type "establish" for command & control' },
      { action: 'persist', target: 'multiple backdoors', tool: 'rootkit', hint: 'Type "persist" for long-term access' }
    ],
    points: { red: 58, blue: 68 }
  },
  {
    name: 'Kernel Exploitation',
    description: 'Exploit kernel vulnerabilities for root access',
    difficulty: 'hard',
    steps: [
      { action: 'identify', target: 'kernel version', tool: 'uname', hint: 'Type "identify" to check kernel' },
      { action: 'compile', target: 'exploit', tool: 'gcc', hint: 'Type "compile" to build exploit' },
      { action: 'execute', target: 'privilege escalation', tool: 'exploit', hint: 'Type "execute" to gain root' }
    ],
    points: { red: 52, blue: 62 }
  },
  {
    name: 'Supply Chain Attack',
    description: 'Compromise software supply chain',
    difficulty: 'hard',
    steps: [
      { action: 'identify', target: 'dependencies', tool: 'npm audit', hint: 'Type "identify" to find vulnerable packages' },
      { action: 'inject', target: 'malicious code', tool: 'package', hint: 'Type "inject" to poison dependency' },
      { action: 'distribute', target: 'compromised package', tool: 'npm', hint: 'Type "distribute" to spread malware' }
    ],
    points: { red: 54, blue: 64 }
  },
  {
    name: 'DNS Tunneling Exfiltration',
    description: 'Exfiltrate data through DNS queries',
    difficulty: 'hard',
    steps: [
      { action: 'establish', target: 'DNS tunnel', tool: 'iodine', hint: 'Type "establish" to create covert channel' },
      { action: 'encode', target: 'data', tool: 'base64', hint: 'Type "encode" to prepare data' },
      { action: 'exfiltrate', target: 'sensitive files', tool: 'dns queries', hint: 'Type "exfiltrate" to steal data' }
    ],
    points: { red: 48, blue: 58 }
  },
  {
    name: 'Firmware Backdoor',
    description: 'Implant backdoor in device firmware',
    difficulty: 'hard',
    steps: [
      { action: 'extract', target: 'firmware', tool: 'binwalk', hint: 'Type "extract" to dump firmware' },
      { action: 'modify', target: 'firmware code', tool: 'hex editor', hint: 'Type "modify" to inject backdoor' },
      { action: 'flash', target: 'device', tool: 'firmware update', hint: 'Type "flash" to install backdoor' }
    ],
    points: { red: 56, blue: 66 }
  },
  {
    name: 'Memory Corruption Exploit',
    description: 'Exploit buffer overflow for code execution',
    difficulty: 'hard',
    steps: [
      { action: 'analyze', target: 'binary', tool: 'gdb', hint: 'Type "analyze" to find vulnerability' },
      { action: 'craft', target: 'shellcode', tool: 'msfvenom', hint: 'Type "craft" to create payload' },
      { action: 'exploit', target: 'buffer overflow', tool: 'python', hint: 'Type "exploit" to execute shellcode' }
    ],
    points: { red: 53, blue: 63 }
  },
  {
    name: 'Container Escape',
    description: 'Break out of Docker container to host',
    difficulty: 'hard',
    steps: [
      { action: 'enumerate', target: 'container', tool: 'docker', hint: 'Type "enumerate" to check container config' },
      { action: 'exploit', target: 'misconfiguration', tool: 'privileged mode', hint: 'Type "exploit" to abuse privileges' },
      { action: 'escape', target: 'host system', tool: 'mount', hint: 'Type "escape" to access host' }
    ],
    points: { red: 51, blue: 61 }
  },
  {
    name: 'Blockchain Smart Contract Exploit',
    description: 'Exploit vulnerabilities in smart contracts',
    difficulty: 'hard',
    steps: [
      { action: 'analyze', target: 'contract code', tool: 'remix', hint: 'Type "analyze" to review contract' },
      { action: 'identify', target: 'reentrancy bug', tool: 'mythril', hint: 'Type "identify" to find vulnerability' },
      { action: 'exploit', target: 'contract', tool: 'web3', hint: 'Type "exploit" to drain funds' }
    ],
    points: { red: 57, blue: 67 }
  },
  {
    name: 'Side-Channel Attack',
    description: 'Extract secrets through timing analysis',
    difficulty: 'hard',
    steps: [
      { action: 'measure', target: 'timing', tool: 'timing attack', hint: 'Type "measure" to collect timing data' },
      { action: 'analyze', target: 'patterns', tool: 'statistical analysis', hint: 'Type "analyze" to find correlations' },
      { action: 'extract', target: 'cryptographic key', tool: 'timing oracle', hint: 'Type "extract" to recover key' }
    ],
    points: { red: 55, blue: 65 }
  },
  {
    name: 'Cloud Metadata Exploitation',
    description: 'Exploit cloud instance metadata service',
    difficulty: 'hard',
    steps: [
      { action: 'discover', target: 'SSRF', tool: 'burp suite', hint: 'Type "discover" to find SSRF vulnerability' },
      { action: 'access', target: 'metadata API', tool: 'curl', hint: 'Type "access" to query metadata service' },
      { action: 'extract', target: 'IAM credentials', tool: 'aws cli', hint: 'Type "extract" to steal cloud credentials' }
    ],
    points: { red: 52, blue: 62 }
  },
  {
    name: 'Pass-the-Hash Attack',
    description: 'Authenticate using stolen password hashes',
    difficulty: 'hard',
    steps: [
      { action: 'dump', target: 'password hashes', tool: 'mimikatz', hint: 'Type "dump" to extract hashes' },
      { action: 'relay', target: 'authentication', tool: 'impacket', hint: 'Type "relay" to pass the hash' },
      { action: 'access', target: 'remote systems', tool: 'psexec', hint: 'Type "access" to compromise network' }
    ],
    points: { red: 49, blue: 59 }
  },
  {
    name: 'Golden Ticket Attack',
    description: 'Forge Kerberos tickets for domain persistence',
    difficulty: 'hard',
    steps: [
      { action: 'extract', target: 'KRBTGT hash', tool: 'mimikatz', hint: 'Type "extract" to get KRBTGT hash' },
      { action: 'forge', target: 'golden ticket', tool: 'mimikatz', hint: 'Type "forge" to create fake ticket' },
      { action: 'persist', target: 'domain access', tool: 'kerberos', hint: 'Type "persist" for permanent access' }
    ],
    points: { red: 60, blue: 70 }
  },
  {
    name: 'DLL Hijacking',
    description: 'Exploit DLL search order to execute code',
    difficulty: 'hard',
    steps: [
      { action: 'identify', target: 'vulnerable application', tool: 'procmon', hint: 'Type "identify" to find DLL loading' },
      { action: 'craft', target: 'malicious DLL', tool: 'visual studio', hint: 'Type "craft" to create fake DLL' },
      { action: 'plant', target: 'DLL', tool: 'file system', hint: 'Type "plant" to hijack execution' }
    ],
    points: { red: 47, blue: 57 }
  },
];

// Generate unique IDs for all scenarios
attackScenarios.forEach(scenario => {
  scenario.id = uuidv4();
});

// 50 Blue Team Defense Scenarios across difficulty levels
const defenseScenarios = [
  // EASY SCENARIOS (1-17)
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
    type: 'network_anomaly',
    description: 'Unusual outbound traffic detected',
    difficulty: 'easy',
    logs: [
      'Large data transfer to 203.0.113.42',
      'Connection on port 443 (HTTPS)',
      'Traffic volume: 2.5 GB in 10 minutes',
      'Source: Marketing workstation'
    ],
    threat: 'Possible data exfiltration',
    correctActions: ['Block destination', 'Investigate workstation', 'Check data'],
    hints: ['Block the destination IP', 'Investigate the source workstation', 'Identify what data was sent']
  },
  {
    type: 'unauthorized_access',
    description: 'Login from unusual location detected',
    difficulty: 'easy',
    logs: [
      'User: john.doe logged in from Russia',
      'Previous login: New York, USA',
      'Time difference: 5 minutes',
      'Different device fingerprint'
    ],
    threat: 'Compromised account credentials',
    correctActions: ['Lock account', 'Contact user', 'Force password reset'],
    hints: ['Lock the user account', 'Contact the user to verify', 'Force password reset']
  },
  {
    type: 'port_scan',
    description: 'Port scanning activity detected',
    difficulty: 'easy',
    logs: [
      'Source IP: 192.168.1.105 scanning ports',
      'Scanned ports: 21, 22, 23, 80, 443, 3389',
      'Scan type: SYN scan',
      'Duration: 30 seconds'
    ],
    threat: 'Reconnaissance activity',
    correctActions: ['Block scanner', 'Check firewall', 'Monitor source'],
    hints: ['Block the scanning IP', 'Verify firewall rules', 'Monitor the source for further activity']
  },
  {
    type: 'weak_password',
    description: 'Weak passwords detected in audit',
    difficulty: 'easy',
    logs: [
      '15 accounts with passwords < 8 characters',
      '8 accounts using common passwords',
      '3 accounts with no password expiry',
      'Admin account using "Password123"'
    ],
    threat: 'Weak password policy enforcement',
    correctActions: ['Enforce policy', 'Force resets', 'Enable MFA'],
    hints: ['Enforce strong password policy', 'Force password resets', 'Enable multi-factor authentication']
  },
  {
    type: 'unpatched_system',
    description: 'Critical vulnerability found on server',
    difficulty: 'easy',
    logs: [
      'Server: web-prod-01',
      'Vulnerability: CVE-2024-1234 (Critical)',
      'Service: Apache 2.4.48',
      'Patch available: Yes'
    ],
    threat: 'Exploitable vulnerability',
    correctActions: ['Apply patch', 'Test system', 'Monitor logs'],
    hints: ['Apply security patch', 'Test system functionality', 'Monitor for exploitation attempts']
  },
  {
    type: 'usb_device',
    description: 'Unauthorized USB device connected',
    difficulty: 'easy',
    logs: [
      'USB device connected to HR-PC-05',
      'Device type: Unknown storage',
      'Autorun attempted',
      'Files copied to device'
    ],
    threat: 'Data theft or malware introduction',
    correctActions: ['Disable USB', 'Scan device', 'Check files'],
    hints: ['Disable USB ports', 'Scan device for malware', 'Check what files were accessed']
  },
  {
    type: 'dns_anomaly',
    description: 'Suspicious DNS queries detected',
    difficulty: 'easy',
    logs: [
      'Queries to newly registered domains',
      'DGA-like domain patterns',
      'High query frequency',
      'Source: Finance workstation'
    ],
    threat: 'Possible malware C2 communication',
    correctActions: ['Block domains', 'Investigate workstation', 'Run scan'],
    hints: ['Block suspicious domains', 'Investigate the workstation', 'Run malware scan']
  },
  {
    type: 'failed_backup',
    description: 'Backup system failure detected',
    difficulty: 'easy',
    logs: [
      'Backup job failed for 3 consecutive days',
      'Error: Insufficient storage space',
      'Last successful backup: 4 days ago',
      'Critical data at risk'
    ],
    threat: 'Data loss risk',
    correctActions: ['Free space', 'Run backup', 'Verify integrity'],
    hints: ['Free up storage space', 'Run manual backup', 'Verify backup integrity']
  },
  {
    type: 'ssl_certificate',
    description: 'SSL certificate expiring soon',
    difficulty: 'easy',
    logs: [
      'Certificate for www.company.com',
      'Expires in: 5 days',
      'Type: Wildcard certificate',
      'Used by: 12 services'
    ],
    threat: 'Service disruption and security warnings',
    correctActions: ['Renew certificate', 'Update services', 'Test connections'],
    hints: ['Renew SSL certificate', 'Update all services', 'Test HTTPS connections']
  },
  {
    type: 'open_port',
    description: 'Unnecessary open ports found',
    difficulty: 'easy',
    logs: [
      'Port 23 (Telnet) open on production server',
      'Port 21 (FTP) open with anonymous access',
      'Port 3389 (RDP) exposed to internet',
      'Services not required for operation'
    ],
    threat: 'Increased attack surface',
    correctActions: ['Close ports', 'Update firewall', 'Disable services'],
    hints: ['Close unnecessary ports', 'Update firewall rules', 'Disable unused services']
  },
  {
    type: 'log_deletion',
    description: 'Security logs deleted',
    difficulty: 'easy',
    logs: [
      'Event: Security logs cleared',
      'Time: 02:30 AM',
      'User: admin_backup',
      'Logs deleted: Last 7 days'
    ],
    threat: 'Evidence tampering',
    correctActions: ['Investigate user', 'Check backups', 'Enable protection'],
    hints: ['Investigate the user account', 'Check log backups', 'Enable log protection']
  },
  {
    type: 'default_credentials',
    description: 'Default credentials still in use',
    difficulty: 'easy',
    logs: [
      'Router: admin/admin',
      'Database: root/password',
      'IoT camera: admin/12345',
      'Devices accessible from network'
    ],
    threat: 'Easy unauthorized access',
    correctActions: ['Change passwords', 'Enforce policy', 'Audit devices'],
    hints: ['Change all default passwords', 'Enforce password policy', 'Audit all network devices']
  },
  {
    type: 'antivirus_disabled',
    description: 'Antivirus disabled on multiple systems',
    difficulty: 'easy',
    logs: [
      '8 workstations with disabled AV',
      'Real-time protection: OFF',
      'Last scan: 30+ days ago',
      'Users: Various departments'
    ],
    threat: 'Malware infection risk',
    correctActions: ['Enable AV', 'Run scans', 'Enforce policy'],
    hints: ['Enable antivirus protection', 'Run full system scans', 'Enforce AV policy via GPO']
  },
  // MEDIUM SCENARIOS (18-34)
  {
    type: 'incident_response',
    description: 'Ransomware attack in progress',
    difficulty: 'medium',
    logs: [
      'Files being encrypted: .locked extension',
      'Ransom note: pay_here.txt',
      'C2 server: 203.0.113.42',
      'Spreading via network shares'
    ],
    threat: 'Active ransomware infection',
    correctActions: ['Isolate systems', 'Block C2', 'Restore backups'],
    hints: ['Isolate infected systems', 'Block C2 server', 'Restore from clean backups']
  },
  {
    type: 'apt_detection',
    description: 'Advanced persistent threat indicators',
    difficulty: 'medium',
    logs: [
      'Beaconing to external IP every 60 seconds',
      'Encrypted traffic to suspicious domain',
      'Lateral movement detected',
      'Multiple compromised accounts'
    ],
    threat: 'APT group establishing persistence',
    correctActions: ['Contain threat', 'Hunt IOCs', 'Forensic analysis'],
    hints: ['Contain the threat', 'Hunt for indicators of compromise', 'Perform forensic analysis']
  },
  {
    type: 'sql_injection',
    description: 'SQL injection attack detected',
    difficulty: 'medium',
    logs: [
      'WAF alert: SQL injection attempt',
      'Payload: \' OR 1=1--',
      'Target: /login.php',
      'Source IP: 198.51.100.23'
    ],
    threat: 'Database compromise attempt',
    correctActions: ['Block attacker', 'Patch application', 'Review logs'],
    hints: ['Block the attacker IP', 'Patch the vulnerable application', 'Review database logs']
  },
  {
    type: 'privilege_abuse',
    description: 'Admin account misuse detected',
    difficulty: 'medium',
    logs: [
      'Admin account accessing HR database',
      'Unusual time: 3:00 AM',
      'Downloaded 500 employee records',
      'Account: IT_contractor'
    ],
    threat: 'Insider threat or compromised admin account',
    correctActions: ['Suspend account', 'Investigate activity', 'Review access'],
    hints: ['Suspend the account', 'Investigate the activity', 'Review access logs']
  },
  {
    type: 'ddos_attack',
    description: 'Distributed denial of service attack',
    difficulty: 'medium',
    logs: [
      'Traffic spike: 10,000 requests/second',
      'Source: Multiple IPs (botnet)',
      'Target: www.company.com',
      'Server resources: 95% CPU'
    ],
    threat: 'Service availability under attack',
    correctActions: ['Enable DDoS protection', 'Rate limiting', 'Contact ISP'],
    hints: ['Enable DDoS protection', 'Implement rate limiting', 'Contact ISP for upstream filtering']
  },
  {
    type: 'data_leak',
    description: 'Sensitive data found on public repository',
    difficulty: 'medium',
    logs: [
      'GitHub repository: company-internal',
      'Exposed: API keys, passwords',
      'Repository: Public for 3 days',
      'Forks: 12, Stars: 5'
    ],
    threat: 'Credential exposure',
    correctActions: ['Remove repository', 'Rotate credentials', 'Scan for usage'],
    hints: ['Remove the repository', 'Rotate all exposed credentials', 'Scan for unauthorized usage']
  },
  {
    type: 'mitm_attack',
    description: 'Man-in-the-middle attack detected',
    difficulty: 'medium',
    logs: [
      'ARP spoofing detected',
      'Rogue device: 192.168.1.250',
      'Intercepting traffic between clients and gateway',
      'SSL stripping attempts'
    ],
    threat: 'Traffic interception',
    correctActions: ['Isolate rogue device', 'Enable ARP protection', 'Force HTTPS'],
    hints: ['Isolate the rogue device', 'Enable dynamic ARP inspection', 'Force HTTPS everywhere']
  },
  {
    type: 'cryptojacking',
    description: 'Cryptocurrency mining detected',
    difficulty: 'medium',
    logs: [
      'High CPU usage on web servers',
      'Process: coinhive.js running',
      'Mining pool connection detected',
      'Performance degradation reported'
    ],
    threat: 'Unauthorized resource usage',
    correctActions: ['Kill process', 'Remove malware', 'Block mining pools'],
    hints: ['Kill mining processes', 'Remove cryptomining malware', 'Block mining pool domains']
  },
  {
    type: 'session_hijacking',
    description: 'Session token theft detected',
    difficulty: 'medium',
    logs: [
      'Same session used from 2 locations',
      'Location 1: New York',
      'Location 2: China (simultaneous)',
      'Session cookie: Stolen via XSS'
    ],
    threat: 'Account takeover',
    correctActions: ['Invalidate sessions', 'Fix XSS', 'Enable binding'],
    hints: ['Invalidate all sessions', 'Fix XSS vulnerability', 'Enable session binding']
  },
  {
    type: 'zero_day',
    description: 'Zero-day exploit detected',
    difficulty: 'medium',
    logs: [
      'Unknown exploit targeting Exchange server',
      'No CVE assigned yet',
      'Multiple organizations affected',
      'Vendor notified, no patch available'
    ],
    threat: 'Unpatched vulnerability exploitation',
    correctActions: ['Apply workaround', 'Monitor closely', 'Isolate if needed'],
    hints: ['Apply vendor workaround', 'Monitor system closely', 'Isolate if exploitation detected']
  },
  {
    type: 'api_abuse',
    description: 'API rate limit exceeded',
    difficulty: 'medium',
    logs: [
      'API endpoint: /api/users',
      'Requests: 50,000 in 1 minute',
      'Source: Single API key',
      'Data scraping suspected'
    ],
    threat: 'API abuse and data harvesting',
    correctActions: ['Revoke API key', 'Implement rate limiting', 'Add monitoring'],
    hints: ['Revoke the API key', 'Implement stricter rate limiting', 'Add API monitoring']
  },
  {
    type: 'cloud_misconfiguration',
    description: 'S3 bucket publicly accessible',
    difficulty: 'medium',
    logs: [
      'Bucket: company-backups',
      'Access: Public read/write',
      'Contents: Customer data, credentials',
      'Discovered by security researcher'
    ],
    threat: 'Data exposure',
    correctActions: ['Restrict access', 'Audit data', 'Rotate credentials'],
    hints: ['Restrict bucket access', 'Audit exposed data', 'Rotate exposed credentials']
  },
  {
    type: 'supply_chain',
    description: 'Compromised third-party library',
    difficulty: 'medium',
    logs: [
      'NPM package: popular-lib v2.5.0',
      'Malicious code injected',
      'Backdoor in authentication module',
      'Used in production application'
    ],
    threat: 'Supply chain attack',
    correctActions: ['Downgrade package', 'Audit code', 'Check for compromise'],
    hints: ['Downgrade to safe version', 'Audit affected code', 'Check for signs of compromise']
  },
  {
    type: 'insider_threat',
    description: 'Employee downloading sensitive data',
    difficulty: 'medium',
    logs: [
      'Employee: John Smith (termination notice received)',
      'Downloaded: 10GB of proprietary data',
      'Accessed: Customer database',
      'Last day: Tomorrow'
    ],
    threat: 'Data theft by departing employee',
    correctActions: ['Disable access', 'Retrieve devices', 'Legal action'],
    hints: ['Immediately disable all access', 'Retrieve company devices', 'Consult legal team']
  },
  {
    type: 'email_compromise',
    description: 'Business email compromise detected',
    difficulty: 'medium',
    logs: [
      'CEO email account compromised',
      'Fraudulent wire transfer request sent',
      'Amount: $250,000',
      'Recipient: Unknown offshore account'
    ],
    threat: 'Financial fraud',
    correctActions: ['Stop transfer', 'Secure account', 'Alert bank'],
    hints: ['Stop the wire transfer', 'Secure the email account', 'Alert the bank immediately']
  },
  {
    type: 'iot_botnet',
    description: 'IoT devices recruited into botnet',
    difficulty: 'medium',
    logs: [
      '15 IP cameras sending traffic to C2',
      'Participating in DDoS attacks',
      'Default credentials still in use',
      'Firmware outdated'
    ],
    threat: 'Botnet participation',
    correctActions: ['Isolate devices', 'Update firmware', 'Change credentials'],
    hints: ['Isolate IoT devices', 'Update firmware', 'Change all default credentials']
  },
  // HARD SCENARIOS (35-50)
  {
    type: 'apt_campaign',
    description: 'Nation-state APT campaign detected',
    difficulty: 'hard',
    logs: [
      'Multiple zero-days exploited',
      'Custom malware with anti-forensics',
      'Targeting intellectual property',
      'Attribution: APT29 (Cozy Bear)'
    ],
    threat: 'Advanced persistent threat',
    correctActions: ['Full incident response', 'Threat hunting', 'Engage CIRT'],
    hints: ['Initiate full incident response', 'Conduct threat hunting', 'Engage cyber incident response team']
  },
  {
    type: 'firmware_backdoor',
    description: 'Backdoor found in network equipment firmware',
    difficulty: 'hard',
    logs: [
      'Cisco router firmware compromised',
      'Backdoor: Persistent across reboots',
      'Exfiltrating network traffic',
      'Affects: 50+ devices'
    ],
    threat: 'Supply chain compromise',
    correctActions: ['Replace firmware', 'Isolate devices', 'Forensic analysis'],
    hints: ['Replace with clean firmware', 'Isolate affected devices', 'Perform forensic analysis']
  },
  {
    type: 'ad_compromise',
    description: 'Active Directory fully compromised',
    difficulty: 'hard',
    logs: [
      'Domain Admin credentials stolen',
      'Golden ticket created',
      'All domain controllers affected',
      'Persistent backdoors installed'
    ],
    threat: 'Complete domain compromise',
    correctActions: ['Rebuild domain', 'Reset all passwords', 'Hunt persistence'],
    hints: ['Plan domain rebuild', 'Reset all account passwords', 'Hunt for persistence mechanisms']
  },
  {
    type: 'rootkit_detection',
    description: 'Kernel-level rootkit detected',
    difficulty: 'hard',
    logs: [
      'Hidden processes detected',
      'System calls hooked',
      'Network traffic hidden',
      'Persistence: Kernel module'
    ],
    threat: 'Deep system compromise',
    correctActions: ['Offline analysis', 'Rebuild system', 'Memory forensics'],
    hints: ['Perform offline analysis', 'Rebuild from clean image', 'Conduct memory forensics']
  },
  {
    type: 'data_destruction',
    description: 'Wiper malware destroying data',
    difficulty: 'hard',
    logs: [
      'Master boot records being wiped',
      'Database files corrupted',
      'Backups being deleted',
      'Rapid spread across network'
    ],
    threat: 'Destructive attack',
    correctActions: ['Isolate immediately', 'Offline backups', 'Disaster recovery'],
    hints: ['Isolate all systems immediately', 'Secure offline backups', 'Initiate disaster recovery']
  },
  {
    type: 'scada_attack',
    description: 'Industrial control system compromised',
    difficulty: 'hard',
    logs: [
      'SCADA system unauthorized access',
      'PLC programming modified',
      'Safety systems disabled',
      'Physical damage risk'
    ],
    threat: 'Critical infrastructure attack',
    correctActions: ['Emergency shutdown', 'Isolate ICS', 'Safety inspection'],
    hints: ['Initiate emergency shutdown', 'Isolate ICS network', 'Conduct safety inspection']
  },
  {
    type: 'certificate_compromise',
    description: 'Code signing certificate stolen',
    difficulty: 'hard',
    logs: [
      'Company code signing cert compromised',
      'Malware signed with valid certificate',
      'Distributed through update mechanism',
      '10,000+ installations'
    ],
    threat: 'Supply chain attack via signed malware',
    correctActions: ['Revoke certificate', 'Alert customers', 'Remove malware'],
    hints: ['Revoke the certificate immediately', 'Alert all customers', 'Provide malware removal tool']
  },
  {
    type: 'dns_hijacking',
    description: 'DNS infrastructure hijacked',
    difficulty: 'hard',
    logs: [
      'Domain registrar account compromised',
      'DNS records modified',
      'Traffic redirected to attacker servers',
      'Phishing site collecting credentials'
    ],
    threat: 'Domain hijacking',
    correctActions: ['Recover account', 'Restore DNS', 'Alert users'],
    hints: ['Recover registrar account', 'Restore correct DNS records', 'Alert users about phishing']
  },
  {
    type: 'satellite_hack',
    description: 'Satellite communication compromised',
    difficulty: 'hard',
    logs: [
      'Satellite ground station breached',
      'Communication intercepted',
      'Command injection possible',
      'Critical infrastructure at risk'
    ],
    threat: 'Satellite system compromise',
    correctActions: ['Switch to backup', 'Secure ground station', 'Encrypt comms'],
    hints: ['Switch to backup system', 'Secure ground station', 'Implement encryption']
  },
  {
    type: 'quantum_threat',
    description: 'Quantum computing attack on encryption',
    difficulty: 'hard',
    logs: [
      'RSA-2048 encryption broken',
      'Historical encrypted data at risk',
      'Quantum-resistant algorithms needed',
      'Critical systems vulnerable'
    ],
    threat: 'Cryptographic failure',
    correctActions: ['Upgrade encryption', 'Rotate keys', 'Implement PQC'],
    hints: ['Upgrade to quantum-resistant encryption', 'Rotate all cryptographic keys', 'Implement post-quantum cryptography']
  },
  {
    type: 'ai_poisoning',
    description: 'Machine learning model poisoned',
    difficulty: 'hard',
    logs: [
      'Training data compromised',
      'Model making incorrect predictions',
      'Backdoor trigger detected',
      'Production ML system affected'
    ],
    threat: 'AI/ML system compromise',
    correctActions: ['Retrain model', 'Validate data', 'Implement monitoring'],
    hints: ['Retrain with clean data', 'Validate training dataset', 'Implement ML monitoring']
  },
  {
    type: 'blockchain_attack',
    description: '51% attack on private blockchain',
    difficulty: 'hard',
    logs: [
      'Majority of mining power controlled',
      'Double-spending detected',
      'Transaction history being rewritten',
      'Consensus mechanism compromised'
    ],
    threat: 'Blockchain integrity failure',
    correctActions: ['Halt network', 'Investigate miners', 'Fork chain'],
    hints: ['Halt the blockchain network', 'Investigate mining nodes', 'Consider chain fork']
  },
  {
    type: 'deepfake_attack',
    description: 'Deepfake used for social engineering',
    difficulty: 'hard',
    logs: [
      'Video call from "CEO" requesting wire transfer',
      'Voice and video deepfake detected',
      'Real CEO was on vacation',
      'Transfer amount: $1.5 million'
    ],
    threat: 'Advanced social engineering',
    correctActions: ['Verify identity', 'Stop transfer', 'Implement verification'],
    hints: ['Verify through alternate channel', 'Stop the transfer', 'Implement multi-factor verification']
  },
  {
    type: 'memory_scraping',
    description: 'POS system memory scraping malware',
    difficulty: 'hard',
    logs: [
      'Credit card data in memory',
      'Malware scraping RAM',
      'Data exfiltrated to C2',
      '50,000+ cards compromised'
    ],
    threat: 'Payment card data breach',
    correctActions: ['Remove malware', 'Notify banks', 'Implement P2PE'],
    hints: ['Remove scraping malware', 'Notify card issuers', 'Implement point-to-point encryption']
  },
  {
    type: 'siem_evasion',
    description: 'Attacker evading SIEM detection',
    difficulty: 'hard',
    logs: [
      'Log tampering detected',
      'Events not reaching SIEM',
      'Attacker using living-off-the-land techniques',
      'Traditional signatures ineffective'
    ],
    threat: 'Advanced evasion tactics',
    correctActions: ['Behavioral analysis', 'Hunt manually', 'Enhance detection'],
    hints: ['Use behavioral analysis', 'Conduct manual threat hunting', 'Enhance detection capabilities']
  },
  {
    type: 'multi_vector',
    description: 'Coordinated multi-vector attack',
    difficulty: 'hard',
    logs: [
      'Simultaneous: DDoS, phishing, SQL injection',
      'Multiple entry points',
      'Coordinated timing',
      'Resources overwhelmed'
    ],
    threat: 'Complex coordinated attack',
    correctActions: ['Prioritize threats', 'Coordinate response', 'Call for help'],
    hints: ['Prioritize critical threats', 'Coordinate response teams', 'Engage external help']
  },
  {
    type: 'hardware_implant',
    description: 'Hardware implant discovered',
    difficulty: 'hard',
    logs: [
      'Rogue chip found in server',
      'Intercepting network traffic',
      'Exfiltrating to external antenna',
      'Supply chain compromise'
    ],
    threat: 'Physical hardware backdoor',
    correctActions: ['Remove implant', 'Audit hardware', 'Secure supply chain'],
    hints: ['Remove the hardware implant', 'Audit all hardware', 'Secure supply chain']
  },
];

// Generate unique IDs for all defense scenarios
defenseScenarios.forEach(scenario => {
  scenario.id = uuidv4();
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
