import { v4 as uuidv4 } from 'uuid';

// Comprehensive Web Security Quests
const quests = [
  // SQL Injection Quests
  {
    id: 'sql-1',
    title: 'SQL Injection Basics',
    description: 'Learn to identify basic SQL injection vulnerabilities',
    category: 'SQL Injection',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'code-review',
        question: 'Which of the following code snippets is vulnerable to SQL injection?',
        code: `// Option A
const query = \`SELECT * FROM users WHERE id = \${userId}\`;

// Option B  
const query = 'SELECT * FROM users WHERE id = ?';
db.query(query, [userId]);

// Option C
const query = 'SELECT * FROM users WHERE id = ' + userId;`,
        options: [
          'Option A and C are vulnerable',
          'Only Option B is vulnerable',
          'All options are vulnerable',
          'None are vulnerable'
        ],
        correctAnswer: 0,
        explanation: 'Options A and C use string concatenation/interpolation which allows SQL injection. Option B uses parameterized queries (prepared statements) which is safe.',
        vulnerability: 'SQL Injection'
      }
    ]
  },
  {
    id: 'sql-2',
    title: 'Advanced SQL Injection',
    description: 'Detect complex SQL injection attack vectors',
    category: 'SQL Injection',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'attack-detection',
        question: 'Which input would successfully exploit this vulnerable login query?',
        code: `SELECT * FROM users WHERE username='$username' AND password='$password'`,
        options: [
          "username: admin' OR '1'='1",
          "username: admin; DROP TABLE users;--",
          "username: admin' --",
          "All of the above"
        ],
        correctAnswer: 3,
        explanation: 'All three inputs can exploit SQL injection: OR 1=1 bypasses authentication, DROP TABLE is destructive, and -- comments out the password check.',
        vulnerability: 'SQL Injection'
      }
    ]
  },

  // XSS Quests
  {
    id: 'xss-1',
    title: 'Cross-Site Scripting (XSS) Basics',
    description: 'Identify reflected XSS vulnerabilities',
    category: 'XSS',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'Which code is vulnerable to XSS?',
        code: `// Option A
document.getElementById('output').textContent = userInput;

// Option B
document.getElementById('output').innerHTML = userInput;

// Option C
const sanitized = DOMPurify.sanitize(userInput);
document.getElementById('output').innerHTML = sanitized;`,
        options: [
          'Only Option A',
          'Only Option B',
          'Options A and B',
          'All options'
        ],
        correctAnswer: 1,
        explanation: 'Option B uses innerHTML with unsanitized input, allowing script injection. Option A uses textContent (safe), and Option C sanitizes input before using innerHTML.',
        vulnerability: 'Cross-Site Scripting (XSS)'
      }
    ]
  },
  {
    id: 'xss-2',
    title: 'Stored XSS Attack',
    description: 'Understand persistent XSS vulnerabilities',
    category: 'XSS',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'attack-scenario',
        question: 'A comment system stores user input in a database and displays it without sanitization. What type of XSS is this?',
        options: [
          'Reflected XSS',
          'Stored (Persistent) XSS',
          'DOM-based XSS',
          'Not an XSS vulnerability'
        ],
        correctAnswer: 1,
        explanation: 'Stored XSS occurs when malicious input is saved to the database and executed every time the page loads, affecting all users who view it.',
        vulnerability: 'Stored XSS'
      }
    ]
  },

  // CSRF Quests
  {
    id: 'csrf-1',
    title: 'CSRF Protection Basics',
    description: 'Learn about Cross-Site Request Forgery prevention',
    category: 'CSRF',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'protection-method',
        question: 'What is the best way to prevent CSRF attacks?',
        options: [
          'Use HTTPS only',
          'Implement CSRF tokens',
          'Check the User-Agent header',
          'Disable cookies'
        ],
        correctAnswer: 1,
        explanation: 'CSRF tokens are unique, secret values that must be included with state-changing requests. Attackers cannot forge requests without knowing the token.',
        vulnerability: 'Cross-Site Request Forgery (CSRF)'
      }
    ]
  },
  {
    id: 'csrf-2',
    title: 'CSRF Attack Vectors',
    description: 'Identify CSRF vulnerabilities in web applications',
    category: 'CSRF',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'code-review',
        question: 'Which endpoint is vulnerable to CSRF?',
        code: `// Endpoint A
app.post('/transfer', csrfProtection, (req, res) => {
  transferMoney(req.body.amount, req.body.to);
});

// Endpoint B
app.post('/transfer', (req, res) => {
  transferMoney(req.body.amount, req.body.to);
});`,
        options: [
          'Endpoint A is vulnerable',
          'Endpoint B is vulnerable',
          'Both are vulnerable',
          'Neither is vulnerable'
        ],
        correctAnswer: 1,
        explanation: 'Endpoint B lacks CSRF protection, allowing attackers to forge requests. Endpoint A uses csrfProtection middleware to validate tokens.',
        vulnerability: 'CSRF'
      }
    ]
  },

  // Authentication Quests
  {
    id: 'auth-1',
    title: 'Password Storage Security',
    description: 'Learn secure password hashing practices',
    category: 'Authentication',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'best-practice',
        question: 'What is the most secure way to store passwords?',
        options: [
          'Plain text in database',
          'MD5 hash',
          'bcrypt with salt',
          'Base64 encoding'
        ],
        correctAnswer: 2,
        explanation: 'bcrypt is a slow, adaptive hashing function designed for passwords. It automatically handles salting and is resistant to brute-force attacks.',
        vulnerability: 'Weak Password Storage'
      }
    ]
  },
  {
    id: 'auth-2',
    title: 'JWT Security',
    description: 'Understand JSON Web Token vulnerabilities',
    category: 'Authentication',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What is a common JWT vulnerability?',
        code: `const token = jwt.sign(payload, secret, { algorithm: 'none' });`,
        options: [
          'Using "none" algorithm allows token forgery',
          'JWT is always secure',
          'The secret is too short',
          'Missing expiration time'
        ],
        correctAnswer: 0,
        explanation: 'The "none" algorithm allows unsigned tokens, enabling attackers to forge any token. Always use strong algorithms like HS256 or RS256.',
        vulnerability: 'JWT Algorithm Confusion'
      }
    ]
  },
  {
    id: 'auth-3',
    title: 'Multi-Factor Authentication',
    description: 'Implement MFA for enhanced security',
    category: 'Authentication',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'implementation',
        question: 'Which MFA method provides the strongest security?',
        options: [
          'SMS-based OTP',
          'Email-based OTP',
          'TOTP (Time-based One-Time Password) app',
          'Security questions'
        ],
        correctAnswer: 2,
        explanation: 'TOTP apps (like Google Authenticator) are most secure as they generate codes offline. SMS can be intercepted, and security questions are often guessable.',
        vulnerability: 'Weak Authentication'
      }
    ]
  },

  // Authorization Quests
  {
    id: 'authz-1',
    title: 'Access Control Basics',
    description: 'Implement proper authorization checks',
    category: 'Authorization',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'code-review',
        question: 'Which code properly checks user authorization?',
        code: `// Option A
app.get('/admin', (req, res) => {
  if (req.user.role === 'admin') {
    res.send(adminData);
  }
});

// Option B
app.get('/admin', (req, res) => {
  res.send(adminData);
});`,
        options: [
          'Option A is secure',
          'Option B is secure',
          'Both are secure',
          'Neither is secure'
        ],
        correctAnswer: 0,
        explanation: 'Option A checks the user role before granting access. Option B has no authorization check, allowing any authenticated user to access admin data.',
        vulnerability: 'Broken Access Control'
      }
    ]
  },
  {
    id: 'authz-2',
    title: 'IDOR Vulnerabilities',
    description: 'Prevent Insecure Direct Object References',
    category: 'Authorization',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'attack-detection',
        question: 'What is an IDOR vulnerability?',
        code: `app.get('/user/:id/profile', (req, res) => {
  const profile = db.getProfile(req.params.id);
  res.send(profile);
});`,
        options: [
          'Users can access any profile by changing the ID',
          'The endpoint is secure',
          'SQL injection vulnerability',
          'XSS vulnerability'
        ],
        correctAnswer: 0,
        explanation: 'IDOR occurs when users can access resources by manipulating IDs without proper authorization checks. Always verify the user owns the requested resource.',
        vulnerability: 'Insecure Direct Object Reference (IDOR)'
      }
    ]
  },

  // Session Management
  {
    id: 'session-1',
    title: 'Secure Session Cookies',
    description: 'Configure session cookies securely',
    category: 'Session Management',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'configuration',
        question: 'Which cookie configuration is most secure?',
        options: [
          'httpOnly: false, secure: false, sameSite: "none"',
          'httpOnly: true, secure: true, sameSite: "strict"',
          'httpOnly: true, secure: false, sameSite: "lax"',
          'httpOnly: false, secure: true, sameSite: "lax"'
        ],
        correctAnswer: 1,
        explanation: 'httpOnly prevents JavaScript access (XSS protection), secure ensures HTTPS-only transmission, and sameSite: strict prevents CSRF attacks.',
        vulnerability: 'Insecure Session Management'
      }
    ]
  },
  {
    id: 'session-2',
    title: 'Session Fixation Attack',
    description: 'Prevent session fixation vulnerabilities',
    category: 'Session Management',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'attack-prevention',
        question: 'How do you prevent session fixation attacks?',
        options: [
          'Use long session IDs',
          'Regenerate session ID after login',
          'Store sessions in cookies',
          'Use HTTPS'
        ],
        correctAnswer: 1,
        explanation: 'Regenerating the session ID after successful authentication prevents attackers from using a pre-set session ID to hijack the session.',
        vulnerability: 'Session Fixation'
      }
    ]
  },

  // Input Validation
  {
    id: 'input-1',
    title: 'Input Validation Basics',
    description: 'Validate and sanitize user input',
    category: 'Input Validation',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'best-practice',
        question: 'What is the best approach to input validation?',
        options: [
          'Blacklist dangerous characters',
          'Whitelist allowed characters',
          'Trust user input',
          'Only validate on client-side'
        ],
        correctAnswer: 1,
        explanation: 'Whitelisting (allowing only known-good input) is more secure than blacklisting. Always validate on the server-side as client-side validation can be bypassed.',
        vulnerability: 'Insufficient Input Validation'
      }
    ]
  },
  {
    id: 'input-2',
    title: 'File Upload Security',
    description: 'Secure file upload functionality',
    category: 'Input Validation',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What is the main risk of unrestricted file uploads?',
        options: [
          'Disk space usage',
          'Remote code execution',
          'Slow performance',
          'Database overload'
        ],
        correctAnswer: 1,
        explanation: 'Unrestricted file uploads can allow attackers to upload malicious scripts (PHP, JSP) that execute on the server, leading to complete system compromise.',
        vulnerability: 'Unrestricted File Upload'
      }
    ]
  },

  // CORS
  {
    id: 'cors-1',
    title: 'CORS Configuration',
    description: 'Configure Cross-Origin Resource Sharing securely',
    category: 'CORS',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'configuration',
        question: 'Which CORS configuration is most secure?',
        code: `// Option A
app.use(cors({ origin: '*' }));

// Option B
app.use(cors({ origin: 'https://trusted-site.com' }));

// Option C
app.use(cors({ origin: req.headers.origin }));`,
        options: [
          'Option A is most secure',
          'Option B is most secure',
          'Option C is most secure',
          'All are equally secure'
        ],
        correctAnswer: 1,
        explanation: 'Option B explicitly whitelists a trusted origin. Option A allows any origin (insecure), and Option C reflects the request origin (vulnerable to attacks).',
        vulnerability: 'Misconfigured CORS'
      }
    ]
  },

  // Security Headers
  {
    id: 'headers-1',
    title: 'Security Headers',
    description: 'Implement essential security headers',
    category: 'Security Headers',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'best-practice',
        question: 'Which header prevents clickjacking attacks?',
        options: [
          'Content-Security-Policy',
          'X-Frame-Options',
          'X-XSS-Protection',
          'Strict-Transport-Security'
        ],
        correctAnswer: 1,
        explanation: 'X-Frame-Options (or CSP frame-ancestors) prevents your site from being embedded in iframes, protecting against clickjacking attacks.',
        vulnerability: 'Clickjacking'
      }
    ]
  },
  {
    id: 'headers-2',
    title: 'Content Security Policy',
    description: 'Configure CSP to prevent XSS',
    category: 'Security Headers',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'configuration',
        question: 'Which CSP directive prevents inline scripts?',
        code: `Content-Security-Policy: script-src 'self' 'unsafe-inline'`,
        options: [
          'This CSP allows inline scripts',
          'This CSP blocks all scripts',
          'This CSP only allows external scripts',
          'CSP does not affect inline scripts'
        ],
        correctAnswer: 0,
        explanation: "'unsafe-inline' explicitly allows inline scripts, defeating the purpose of CSP. Remove it and use nonces or hashes for legitimate inline scripts.",
        vulnerability: 'Weak Content Security Policy'
      }
    ]
  },

  // API Security
  {
    id: 'api-1',
    title: 'API Rate Limiting',
    description: 'Prevent API abuse with rate limiting',
    category: 'API Security',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'best-practice',
        question: 'Why is API rate limiting important?',
        options: [
          'Improves performance',
          'Prevents brute force and DoS attacks',
          'Reduces server costs',
          'Makes API faster'
        ],
        correctAnswer: 1,
        explanation: 'Rate limiting restricts the number of requests per time period, preventing brute force attacks, credential stuffing, and denial of service.',
        vulnerability: 'API Abuse'
      }
    ]
  },
  {
    id: 'api-2',
    title: 'API Authentication',
    description: 'Secure API endpoints properly',
    category: 'API Security',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What is wrong with this API key implementation?',
        code: `const apiKey = 'hardcoded-api-key-12345';
if (req.headers['x-api-key'] === apiKey) {
  // Allow access
}`,
        options: [
          'API key is hardcoded in source code',
          'Should use POST instead of headers',
          'API key is too short',
          'Nothing is wrong'
        ],
        correctAnswer: 0,
        explanation: 'Hardcoded secrets in source code can be exposed through version control, decompilation, or leaks. Use environment variables or secret management systems.',
        vulnerability: 'Hardcoded Credentials'
      }
    ]
  },

  // XML External Entity (XXE) - 2 Quests
  {
    id: 'xxe-1',
    title: '👻 The Haunted XML Parser',
    description: 'Beware of cursed XML entities that read forbidden files',
    category: 'XXE',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'A ghostly XML parser processes user input. What dark secret can XXE reveal?',
        code: `<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<data>&xxe;</data>`,
        options: [
          'The XML is harmless',
          'It can read sensitive server files',
          'It only affects the client',
          'XML cannot access files'
        ],
        correctAnswer: 1,
        explanation: '👻 XXE (XML External Entity) attacks allow reading local files, SSRF, and DoS. Always disable external entity processing in XML parsers!',
        vulnerability: 'XML External Entity (XXE)'
      }
    ]
  },
  {
    id: 'xxe-2',
    title: '🦇 XXE Prevention Ritual',
    description: 'Banish the XML demons with proper configuration',
    category: 'XXE',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you exorcise XXE vulnerabilities from your XML parser?',
        options: [
          'Validate XML schema only',
          'Disable external entity processing',
          'Use JSON instead',
          'Sanitize user input'
        ],
        correctAnswer: 1,
        explanation: '🦇 Disable DOCTYPE declarations and external entity processing. Set features like FEATURE_SECURE_PROCESSING to true in your XML parser.',
        vulnerability: 'XXE'
      }
    ]
  },

  // Server-Side Request Forgery (SSRF) - 2 Quests
  {
    id: 'ssrf-1',
    title: '🕷️ The Phantom Request',
    description: 'Servers making requests to the shadow realm',
    category: 'SSRF',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'attack-detection',
        question: 'A haunted endpoint fetches URLs from user input. What evil lurks?',
        code: `app.get('/fetch', (req, res) => {
  const url = req.query.url;
  fetch(url).then(data => res.send(data));
});`,
        options: [
          'The code is secure',
          'SSRF - can access internal services',
          'Only XSS vulnerability',
          'SQL injection risk'
        ],
        correctAnswer: 1,
        explanation: '🕷️ SSRF allows attackers to make the server request internal resources (localhost, 169.254.169.254 for cloud metadata). Always whitelist allowed domains!',
        vulnerability: 'Server-Side Request Forgery (SSRF)'
      }
    ]
  },
  {
    id: 'ssrf-2',
    title: '🌙 SSRF in the Moonlight',
    description: 'Protect against spectral server requests',
    category: 'SSRF',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'protection-method',
        question: 'Which defense banishes SSRF attacks?',
        options: [
          'Allow all URLs',
          'Whitelist allowed domains and block private IPs',
          'Use HTTPS only',
          'Validate URL length'
        ],
        correctAnswer: 1,
        explanation: '🌙 Block private IP ranges (127.0.0.1, 10.0.0.0/8, 192.168.0.0/16), cloud metadata IPs, and whitelist allowed external domains.',
        vulnerability: 'SSRF'
      }
    ]
  },

  // Insecure Deserialization - 2 Quests
  {
    id: 'deser-1',
    title: '💀 The Cursed Object',
    description: 'Deserialized objects from the crypt',
    category: 'Deserialization',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What horror awaits when deserializing untrusted data?',
        code: `const userData = JSON.parse(req.body.data);
eval(userData.code); // Execute user code`,
        options: [
          'Safe data processing',
          'Remote Code Execution',
          'Memory leak',
          'Performance issue'
        ],
        correctAnswer: 1,
        explanation: '💀 Insecure deserialization + eval = RCE! Never deserialize untrusted data or execute user-controlled code. Use safe parsers and validate schemas.',
        vulnerability: 'Insecure Deserialization + Code Injection'
      }
    ]
  },
  {
    id: 'deser-2',
    title: '🧛 Vampire Objects',
    description: 'Objects that drain your server\'s life force',
    category: 'Deserialization',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'attack-scenario',
        question: 'A Node.js app uses node-serialize. What\'s the danger?',
        options: [
          'No danger, serialization is safe',
          'Malicious objects can execute code on deserialization',
          'Only affects performance',
          'Memory corruption only'
        ],
        correctAnswer: 1,
        explanation: '🧛 Libraries like node-serialize can execute code during deserialization. Use JSON.parse() for simple data or validate object types strictly.',
        vulnerability: 'Insecure Deserialization'
      }
    ]
  },

  // Path Traversal - 2 Quests
  {
    id: 'path-1',
    title: '🎃 The Wandering Path',
    description: 'Files escaping their haunted directories',
    category: 'Path Traversal',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'attack-detection',
        question: 'What can an attacker access with this spooky input?',
        code: `app.get('/file', (req, res) => {
  const file = req.query.name;
  res.sendFile('/uploads/' + file);
});
// Input: ../../../../etc/passwd`,
        options: [
          'Only files in /uploads/',
          'Any file on the system',
          'No files at all',
          'Only image files'
        ],
        correctAnswer: 1,
        explanation: '🎃 Path traversal (../) allows escaping the intended directory. Always validate paths and use path.resolve() to prevent directory traversal!',
        vulnerability: 'Path Traversal'
      }
    ]
  },
  {
    id: 'path-2',
    title: '🕸️ Trapped in the Web',
    description: 'Contain files within their web of directories',
    category: 'Path Traversal',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you trap files in their intended directory?',
        code: `const safePath = path.join(baseDir, userInput);
if (!safePath.startsWith(baseDir)) {
  throw new Error('Path traversal detected!');
}`,
        options: [
          'This protection is insufficient',
          'This correctly prevents path traversal',
          'Should use regex instead',
          'Path validation is unnecessary'
        ],
        correctAnswer: 1,
        explanation: '🕸️ Resolve the full path and verify it starts with the base directory. Use path.resolve() and check with startsWith() to prevent escaping.',
        vulnerability: 'Path Traversal'
      }
    ]
  },

  // Command Injection - 2 Quests
  {
    id: 'cmd-1',
    title: '⚰️ The Terminal of Doom',
    description: 'Commands rising from the grave',
    category: 'Command Injection',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What evil can be summoned through this cursed code?',
        code: `const { exec } = require('child_process');
app.get('/ping', (req, res) => {
  exec('ping ' + req.query.host, (err, stdout) => {
    res.send(stdout);
  });
});`,
        options: [
          'Safe ping execution',
          'Command injection - arbitrary command execution',
          'Only DoS possible',
          'SQL injection'
        ],
        correctAnswer: 1,
        explanation: '⚰️ Input like "google.com; rm -rf /" executes multiple commands! Use execFile() with argument arrays or validate input strictly.',
        vulnerability: 'Command Injection'
      }
    ]
  },
  {
    id: 'cmd-2',
    title: '👹 Demon Shell Commands',
    description: 'Banish malicious shell invocations',
    category: 'Command Injection',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you exorcise command injection demons?',
        options: [
          'Use exec() with sanitized input',
          'Use execFile() with argument array',
          'Blacklist dangerous characters',
          'Run commands as root'
        ],
        correctAnswer: 1,
        explanation: '👹 execFile() passes arguments separately, preventing shell interpretation. Never concatenate user input into shell commands!',
        vulnerability: 'Command Injection'
      }
    ]
  },

  // Open Redirect - 2 Quests
  {
    id: 'redirect-1',
    title: '🌫️ The Misdirection Curse',
    description: 'Redirects leading to the dark web',
    category: 'Open Redirect',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What phantom danger lurks in this redirect?',
        code: `app.get('/redirect', (req, res) => {
  res.redirect(req.query.url);
});`,
        options: [
          'Safe redirect functionality',
          'Open redirect to phishing sites',
          'XSS vulnerability',
          'CSRF attack'
        ],
        correctAnswer: 1,
        explanation: '🌫️ Open redirects let attackers redirect users to phishing sites while appearing to come from your domain. Whitelist allowed redirect URLs!',
        vulnerability: 'Open Redirect'
      }
    ]
  },
  {
    id: 'redirect-2',
    title: '🔮 The Crystal Ball Redirect',
    description: 'See through malicious redirects',
    category: 'Open Redirect',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you prevent ghostly redirects?',
        options: [
          'Allow all URLs',
          'Whitelist allowed domains or use relative URLs only',
          'Check URL length',
          'Use HTTPS'
        ],
        correctAnswer: 1,
        explanation: '🔮 Validate redirect URLs against a whitelist of allowed domains, or only allow relative URLs within your application.',
        vulnerability: 'Open Redirect'
      }
    ]
  },

  // Race Conditions - 2 Quests
  {
    id: 'race-1',
    title: '⏰ The Time Phantom',
    description: 'Ghosts exploiting the space between moments',
    category: 'Race Conditions',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What spectral attack exploits timing?',
        code: `// Check balance
if (user.balance >= amount) {
  // Time gap here!
  user.balance -= amount;
  transfer(amount);
}`,
        options: [
          'Code is thread-safe',
          'Race condition - double spending possible',
          'SQL injection',
          'XSS vulnerability'
        ],
        correctAnswer: 1,
        explanation: '⏰ Between check and use, another request can execute! Use database transactions or locks to ensure atomic operations.',
        vulnerability: 'Race Condition (TOCTOU)'
      }
    ]
  },
  {
    id: 'race-2',
    title: '🌀 The Parallel Dimension',
    description: 'Multiple realities colliding',
    category: 'Race Conditions',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you seal the temporal rift?',
        options: [
          'Add sleep() delays',
          'Use database transactions with locks',
          'Process requests faster',
          'Disable concurrent requests'
        ],
        correctAnswer: 1,
        explanation: '🌀 Use BEGIN TRANSACTION, SELECT FOR UPDATE, and COMMIT to ensure atomic operations. Locks prevent concurrent modifications.',
        vulnerability: 'Race Condition'
      }
    ]
  },

  // Business Logic Flaws - 2 Quests
  {
    id: 'logic-1',
    title: '🎭 The Illogical Phantom',
    description: 'Flaws in the fabric of business reality',
    category: 'Business Logic',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What haunts this discount code logic?',
        code: `app.post('/apply-discount', (req, res) => {
  let total = cart.total;
  req.body.codes.forEach(code => {
    total -= getDiscount(code);
  });
  cart.total = total;
});`,
        options: [
          'Perfect discount logic',
          'Can apply same code multiple times for negative total',
          'SQL injection',
          'XSS vulnerability'
        ],
        correctAnswer: 1,
        explanation: '🎭 No validation prevents applying the same code multiple times or negative totals! Validate business rules: unique codes, minimum total, max discount.',
        vulnerability: 'Business Logic Flaw'
      }
    ]
  },
  {
    id: 'logic-2',
    title: '💰 The Phantom Wallet',
    description: 'Money appearing from the void',
    category: 'Business Logic',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'attack-scenario',
        question: 'What allows creating money from nothing?',
        code: `// Transfer between accounts
fromAccount.balance -= amount;
toAccount.balance += amount;
// No validation of amount!`,
        options: [
          'Code is secure',
          'Negative amounts can create money',
          'Only affects performance',
          'Memory leak'
        ],
        correctAnswer: 1,
        explanation: '💰 Transferring -$100 adds money to both accounts! Always validate: amount > 0, sufficient balance, and use transactions.',
        vulnerability: 'Business Logic Flaw'
      }
    ]
  },

  // Cryptographic Failures - 2 Quests
  {
    id: 'crypto-1',
    title: '🔐 The Broken Seal',
    description: 'Weak encryption protecting dark secrets',
    category: 'Cryptography',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What curse weakens this encryption?',
        code: `const crypto = require('crypto');
const cipher = crypto.createCipher('aes-128-ecb', password);
// ECB mode with weak key`,
        options: [
          'Strong encryption',
          'ECB mode reveals patterns, weak key derivation',
          'Perfect security',
          'Only affects performance'
        ],
        correctAnswer: 1,
        explanation: '🔐 ECB mode encrypts identical blocks identically (pattern leakage). Use AES-256-GCM with proper key derivation (PBKDF2/scrypt)!',
        vulnerability: 'Weak Cryptography'
      }
    ]
  },
  {
    id: 'crypto-2',
    title: '🗝️ The Ancient Key',
    description: 'Keys that should have been buried long ago',
    category: 'Cryptography',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'best-practice',
        question: 'What makes a cryptographic key truly secure?',
        options: [
          'Use the same key forever',
          'Generate random keys, rotate regularly, store securely',
          'Use short keys for speed',
          'Hardcode keys in source'
        ],
        correctAnswer: 1,
        explanation: '🗝️ Use cryptographically secure random generation, rotate keys periodically, store in HSM/vault, never hardcode, use sufficient length (256-bit).',
        vulnerability: 'Weak Key Management'
      }
    ]
  },

  // Information Disclosure - 2 Quests
  {
    id: 'info-1',
    title: '📜 The Whispering Errors',
    description: 'Error messages revealing too much',
    category: 'Information Disclosure',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What secrets do these error messages reveal?',
        code: `catch (err) {
  res.status(500).send({
    error: err.message,
    stack: err.stack,
    query: sqlQuery
  });
}`,
        options: [
          'Good error handling',
          'Reveals internal details to attackers',
          'Helps debugging only',
          'No security impact'
        ],
        correctAnswer: 1,
        explanation: '📜 Stack traces and queries reveal file paths, database structure, and logic. Show generic errors to users, log details server-side!',
        vulnerability: 'Information Disclosure'
      }
    ]
  },
  {
    id: 'info-2',
    title: '👁️ The All-Seeing Eye',
    description: 'APIs revealing more than intended',
    category: 'Information Disclosure',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What phantom data leaks from this API?',
        code: `app.get('/api/user/:id', (req, res) => {
  const user = db.getUser(req.params.id);
  res.json(user); // Returns ALL fields
});`,
        options: [
          'Perfect API design',
          'Exposes sensitive fields like passwords, tokens',
          'Only public data',
          'No security issue'
        ],
        correctAnswer: 1,
        explanation: '👁️ Returning entire database objects exposes password hashes, tokens, internal IDs. Use DTOs to return only necessary fields!',
        vulnerability: 'Information Disclosure'
      }
    ]
  },

  // Denial of Service - 2 Quests
  {
    id: 'dos-1',
    title: '💥 The Infinite Loop',
    description: 'Requests that never end',
    category: 'Denial of Service',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What DoS demon haunts this regex?',
        code: `const emailRegex = /^([a-zA-Z0-9]+)*@/;
if (emailRegex.test(userInput)) {
  // Validate email
}`,
        options: [
          'Efficient regex',
          'ReDoS - catastrophic backtracking',
          'Memory leak',
          'SQL injection'
        ],
        correctAnswer: 1,
        explanation: '💥 Nested quantifiers cause exponential backtracking! Input like "aaaaaaaaaaaaaaaaaaaaaa!" freezes the server. Use atomic groups or limit input length.',
        vulnerability: 'Regular Expression Denial of Service (ReDoS)'
      }
    ]
  },
  {
    id: 'dos-2',
    title: '🌊 The Flood of Requests',
    description: 'Waves of requests drowning your server',
    category: 'Denial of Service',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'protection-method',
        question: 'How do you survive the phantom flood?',
        options: [
          'Buy more servers',
          'Implement rate limiting and request throttling',
          'Ignore the problem',
          'Block all traffic'
        ],
        correctAnswer: 1,
        explanation: '🌊 Rate limiting (X requests per minute), request size limits, timeouts, and CDN protection prevent DoS. Use tools like express-rate-limit.',
        vulnerability: 'Denial of Service'
      }
    ]
  },

  // HTTP Security - 2 Quests
  {
    id: 'http-1',
    title: '🔒 The Insecure Protocol',
    description: 'Data traveling through haunted networks',
    category: 'HTTP Security',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'best-practice',
        question: 'Why must you banish HTTP and embrace HTTPS?',
        options: [
          'HTTP is faster',
          'HTTPS encrypts data, prevents MITM attacks',
          'No real difference',
          'HTTP is more compatible'
        ],
        correctAnswer: 1,
        explanation: '🔒 HTTPS encrypts all traffic, preventing eavesdropping and tampering. Use HSTS header to force HTTPS and prevent downgrade attacks!',
        vulnerability: 'Insecure Communication'
      }
    ]
  },
  {
    id: 'http-2',
    title: '🛡️ The HSTS Shield',
    description: 'Force the secure path',
    category: 'HTTP Security',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'configuration',
        question: 'What does this mystical header protect against?',
        code: `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`,
        options: [
          'XSS attacks',
          'SSL stripping and protocol downgrade attacks',
          'SQL injection',
          'CSRF attacks'
        ],
        correctAnswer: 1,
        explanation: '🛡️ HSTS forces browsers to only use HTTPS, preventing SSL stripping attacks. Preload list ensures protection on first visit!',
        vulnerability: 'Protocol Downgrade'
      }
    ]
  },

  // Dependency Vulnerabilities - 2 Quests
  {
    id: 'dep-1',
    title: '📦 The Cursed Package',
    description: 'Third-party code with hidden demons',
    category: 'Dependencies',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'best-practice',
        question: 'How do you detect haunted dependencies?',
        options: [
          'Trust all npm packages',
          'Use npm audit and Snyk to scan for vulnerabilities',
          'Never update packages',
          'Only use popular packages'
        ],
        correctAnswer: 1,
        explanation: '📦 Run npm audit, use Snyk/Dependabot, keep dependencies updated, review package code, check maintainer reputation, and use lock files!',
        vulnerability: 'Vulnerable Dependencies'
      }
    ]
  },
  {
    id: 'dep-2',
    title: '🧟 The Zombie Package',
    description: 'Abandoned packages with known vulnerabilities',
    category: 'Dependencies',
    difficulty: 'hard',
    points: 20,
    challenges: [
      {
        type: 'attack-scenario',
        question: 'What happens when using unmaintained packages?',
        options: [
          'No problem if it works',
          'Known vulnerabilities remain unpatched, supply chain risk',
          'Better performance',
          'More stable'
        ],
        correctAnswer: 1,
        explanation: '🧟 Unmaintained packages accumulate vulnerabilities. Attackers can take over abandoned packages. Use maintained alternatives or fork and maintain yourself!',
        vulnerability: 'Unmaintained Dependencies'
      }
    ]
  },

  // Security Misconfiguration - 2 Quests
  {
    id: 'misc-1',
    title: '⚙️ The Misconfigured Portal',
    description: 'Default settings opening dark gateways',
    category: 'Misconfiguration',
    difficulty: 'easy',
    points: 10,
    challenges: [
      {
        type: 'vulnerability-id',
        question: 'What phantom danger lurks in default configs?',
        code: `// MongoDB connection
mongoose.connect('mongodb://localhost/myapp');
// No authentication!`,
        options: [
          'Secure by default',
          'No authentication - anyone can access database',
          'Only local access',
          'MongoDB is always secure'
        ],
        correctAnswer: 1,
        explanation: '⚙️ Default configs often lack security! Always enable authentication, change default passwords, disable unnecessary features, and follow hardening guides.',
        vulnerability: 'Security Misconfiguration'
      }
    ]
  },
  {
    id: 'misc-2',
    title: '🎪 The Debug Circus',
    description: 'Debug mode revealing all secrets',
    category: 'Misconfiguration',
    difficulty: 'medium',
    points: 15,
    challenges: [
      {
        type: 'best-practice',
        question: 'Why must debug mode be banished from production?',
        options: [
          'Debug mode is fine in production',
          'Exposes stack traces, variables, and internal logic',
          'Makes app faster',
          'Helps users report bugs'
        ],
        correctAnswer: 1,
        explanation: '🎪 Debug mode reveals source code, variables, database queries, and file paths. Always disable in production: NODE_ENV=production!',
        vulnerability: 'Debug Mode in Production'
      }
    ]
  }
];

export function getQuests() {
  return quests.map(q => ({
    id: q.id,
    title: q.title,
    description: q.description,
    category: q.category,
    difficulty: q.difficulty,
    points: q.points,
    completed: false,
    locked: false
  }));
}

export function getChallenge(questId) {
  const quest = quests.find(q => q.id === questId);
  if (!quest) return null;
  
  const challenge = quest.challenges[0]; // For now, one challenge per quest
  return {
    id: uuidv4(),
    questId: quest.id,
    ...challenge
  };
}

export function validateAnswer(challengeId, questId, selectedAnswer) {
  const quest = quests.find(q => q.id === questId);
  if (!quest) return { correct: false, points: 0 };
  
  const challenge = quest.challenges[0];
  const correct = selectedAnswer === challenge.correctAnswer;
  
  return {
    correct,
    points: correct ? quest.points : 0,
    explanation: challenge.explanation
  };
}
