import { v4 as uuidv4 } from 'uuid';

// 30 API Security Levels - Dungeon Style
const levels = [
  // Easy Levels (1-10)
  {
    id: 'api-1',
    number: 1,
    title: '🔓 The Unlocked Gate',
    description: 'No authentication? No problem... for hackers!',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'You discover an API endpoint that returns user data without requiring any authentication.',
      apiEndpoint: 'GET /api/users',
      request: `GET /api/users HTTP/1.1
Host: api.haunted.com

Response: [{"id": 1, "email": "admin@haunted.com", "password": "hash123"}]`,
      vulnerability: 'Missing Authentication',
      question: 'What is the primary security risk?',
      options: [
        'The API is too slow',
        'Anyone can access sensitive user data without authentication',
        'The response format is wrong',
        'No security risk'
      ],
      correctAnswer: 1,
      explanation: '👻 APIs without authentication allow anyone to access sensitive data. Always require authentication (API keys, JWT, OAuth) for protected endpoints!',
      hint: 'Think about who can access this endpoint...'
    }
  },
  {
    id: 'api-2',
    number: 2,
    title: '🗝️ The Exposed Key',
    description: 'API keys in plain sight',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'An API key is hardcoded in the client-side JavaScript code.',
      apiEndpoint: 'GET /api/data',
      request: `// Client-side code
const API_KEY = 'sk_live_12345abcdef';
fetch('/api/data', {
  headers: { 'X-API-Key': API_KEY }
});`,
      vulnerability: 'Exposed API Key',
      question: 'Why is this dangerous?',
      options: [
        'API keys in client code can be stolen by anyone',
        'The key is too short',
        'Should use POST instead',
        'No danger'
      ],
      correctAnswer: 0,
      explanation: '🔑 Client-side code is visible to everyone! API keys should be kept server-side. Use OAuth or session-based auth for client apps.',
      hint: 'Anyone can view source code in the browser...'
    }
  },
  {
    id: 'api-3',
    number: 3,
    title: '🌊 The Flood',
    description: 'Unlimited requests overwhelming the server',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'An API has no rate limiting, allowing unlimited requests.',
      apiEndpoint: 'POST /api/login',
      request: `POST /api/login HTTP/1.1
Content-Type: application/json

{"username": "admin", "password": "attempt1"}
// Can send 1000s of requests per second!`,
      vulnerability: 'No Rate Limiting',
      question: 'What attacks does this enable?',
      options: [
        'No attacks possible',
        'Brute force attacks and DoS',
        'Only XSS',
        'SQL injection'
      ],
      correctAnswer: 1,
      explanation: '🌊 Without rate limiting, attackers can brute force passwords or overwhelm your API. Implement rate limiting (e.g., 100 requests/minute)!',
      hint: 'What happens if someone sends thousands of login attempts?'
    }
  },
  {
    id: 'api-4',
    number: 4,
    title: '📜 The Verbose Error',
    description: 'Errors revealing too much',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API returns detailed error messages with stack traces.',
      apiEndpoint: 'GET /api/user/999',
      request: `GET /api/user/999 HTTP/1.1

Response 500:
{
  "error": "User not found",
  "stack": "at getUserById (/app/controllers/user.js:42)",
  "query": "SELECT * FROM users WHERE id = 999"
}`,
      vulnerability: 'Information Disclosure',
      question: 'What information is leaked?',
      options: [
        'Nothing sensitive',
        'File paths, database queries, and internal structure',
        'Only the error message',
        'User passwords'
      ],
      correctAnswer: 1,
      explanation: '📜 Detailed errors reveal your tech stack, file structure, and queries. Return generic errors to users, log details server-side!',
      hint: 'Look at what the error response reveals about the system...'
    }
  },
  {
    id: 'api-5',
    number: 5,
    title: '🎭 The Impersonator',
    description: 'Changing user IDs in requests',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API trusts user ID from request body without verification.',
      apiEndpoint: 'PUT /api/profile',
      request: `PUT /api/profile HTTP/1.1
Content-Type: application/json

{
  "userId": 123,  // Can change to any user!
  "email": "hacker@evil.com"
}`,
      vulnerability: 'Insecure Direct Object Reference (IDOR)',
      question: 'What can an attacker do?',
      options: [
        'Nothing, the API is secure',
        'Modify any user\'s profile by changing the userId',
        'Only view their own profile',
        'Delete the database'
      ],
      correctAnswer: 1,
      explanation: '🎭 Never trust user-supplied IDs! Get the user ID from the authenticated session, not from request data. Verify ownership!',
      hint: 'What if someone changes the userId to someone else\'s?'
    }
  },
  {
    id: 'api-6',
    number: 6,
    title: '🔍 The Mass Assignment',
    description: 'Accepting too many fields',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API accepts all fields from request without filtering.',
      apiEndpoint: 'POST /api/users',
      request: `POST /api/users HTTP/1.1
Content-Type: application/json

{
  "name": "Hacker",
  "email": "hack@evil.com",
  "isAdmin": true,  // Shouldn't be settable!
  "role": "admin"
}`,
      vulnerability: 'Mass Assignment',
      question: 'What\'s the security issue?',
      options: [
        'Users can set privileged fields like isAdmin',
        'The request is too large',
        'Missing authentication',
        'No issue'
      ],
      correctAnswer: 0,
      explanation: '🔍 Mass assignment allows users to set fields they shouldn\'t! Whitelist allowed fields or use DTOs to control what can be set.',
      hint: 'Should users be able to make themselves admins?'
    }
  },
  {
    id: 'api-7',
    number: 7,
    title: '🌐 The Open CORS',
    description: 'Allowing requests from anywhere',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API has CORS configured to allow all origins.',
      apiEndpoint: 'GET /api/sensitive-data',
      request: `// Server response headers:
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true`,
      vulnerability: 'Misconfigured CORS',
      question: 'Why is this dangerous?',
      options: [
        'CORS is always safe',
        'Any website can make authenticated requests to your API',
        'Only affects performance',
        'Prevents XSS'
      ],
      correctAnswer: 1,
      explanation: '🌐 CORS * with credentials allows any site to make authenticated requests! Whitelist specific trusted origins instead.',
      hint: 'What if an evil website makes requests to your API?'
    }
  },
  {
    id: 'api-8',
    number: 8,
    title: '📦 The Oversized Package',
    description: 'No limits on request size',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API accepts unlimited request body size.',
      apiEndpoint: 'POST /api/upload',
      request: `POST /api/upload HTTP/1.1
Content-Length: 999999999999

[Massive payload that crashes the server]`,
      vulnerability: 'No Request Size Limit',
      question: 'What attack does this enable?',
      options: [
        'Denial of Service by sending huge payloads',
        'SQL injection',
        'XSS',
        'No attack possible'
      ],
      correctAnswer: 0,
      explanation: '📦 Unlimited request sizes can crash your server! Set reasonable limits (e.g., 10MB) using middleware like body-parser.',
      hint: 'What happens if someone sends a 10GB request?'
    }
  },
  {
    id: 'api-9',
    number: 9,
    title: '🔓 The HTTP Trap',
    description: 'Unencrypted API traffic',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API accepts requests over HTTP instead of HTTPS.',
      apiEndpoint: 'POST http://api.haunted.com/login',
      request: `POST /login HTTP/1.1
Host: api.haunted.com

{"username": "admin", "password": "secret123"}
// Sent in plain text!`,
      vulnerability: 'Unencrypted Communication',
      question: 'What\'s the risk?',
      options: [
        'HTTP is faster',
        'Credentials and data can be intercepted',
        'No risk',
        'Only affects images'
      ],
      correctAnswer: 1,
      explanation: '🔓 HTTP traffic is unencrypted! Anyone on the network can see passwords and data. Always use HTTPS for APIs!',
      hint: 'Can someone on the same WiFi see this traffic?'
    }
  },
  {
    id: 'api-10',
    number: 10,
    title: '🎲 The Predictable Token',
    description: 'Weak token generation',
    difficulty: 'easy',
    points: 10,
    challenge: {
      scenario: 'API generates session tokens using predictable patterns.',
      apiEndpoint: 'POST /api/login',
      request: `POST /api/login HTTP/1.1

Response:
{
  "token": "user123_20250119_001"
  // Sequential and predictable!
}`,
      vulnerability: 'Weak Token Generation',
      question: 'Why is this insecure?',
      options: [
        'Tokens are too long',
        'Predictable tokens can be guessed to hijack sessions',
        'Tokens should be shorter',
        'No security issue'
      ],
      correctAnswer: 1,
      explanation: '🎲 Predictable tokens can be guessed! Use cryptographically secure random generation (crypto.randomBytes) for tokens.',
      hint: 'If tokens follow a pattern, can attackers guess valid ones?'
    }
  },

  // Medium Levels (11-20)
  {
    id: 'api-11',
    number: 11,
    title: '🧛 The JWT Vampire',
    description: 'Tokens that never die',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'JWT tokens have no expiration time.',
      apiEndpoint: 'POST /api/login',
      request: `// JWT payload:
{
  "userId": 123,
  "role": "admin"
  // No "exp" field!
}`,
      vulnerability: 'JWT Without Expiration',
      question: 'What\'s the security risk?',
      options: [
        'No risk, tokens are secure',
        'Stolen tokens remain valid forever',
        'Tokens are too large',
        'Only affects performance'
      ],
      correctAnswer: 1,
      explanation: '🧛 JWTs without expiration never die! Always set exp (expiration) and use refresh tokens for long-term access.',
      hint: 'What if a token is stolen? Can it be used forever?'
    }
  },
  {
    id: 'api-12',
    number: 12,
    title: '🔮 The Algorithm Confusion',
    description: 'JWT algorithm manipulation',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API accepts JWT with "none" algorithm.',
      apiEndpoint: 'GET /api/admin',
      request: `// JWT Header:
{
  "alg": "none",
  "typ": "JWT"
}
// No signature verification!`,
      vulnerability: 'JWT Algorithm Confusion',
      question: 'What can an attacker do?',
      options: [
        'Nothing, JWT is always secure',
        'Forge tokens by setting algorithm to "none"',
        'Only view public data',
        'Crash the server'
      ],
      correctAnswer: 1,
      explanation: '🔮 "none" algorithm allows unsigned tokens! Always validate the algorithm and reject "none". Use HS256 or RS256.',
      hint: 'What if tokens don\'t need to be signed?'
    }
  },
  {
    id: 'api-13',
    number: 13,
    title: '👁️ The All-Seeing API',
    description: 'Returning too much data',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API returns entire database objects with sensitive fields.',
      apiEndpoint: 'GET /api/users/123',
      request: `GET /api/users/123 HTTP/1.1

Response:
{
  "id": 123,
  "email": "user@example.com",
  "passwordHash": "$2b$10$...",
  "ssn": "123-45-6789",
  "creditCard": "4111-1111-1111-1111"
}`,
      vulnerability: 'Excessive Data Exposure',
      question: 'What should be done?',
      options: [
        'This is fine, users need all data',
        'Use DTOs to return only necessary fields',
        'Encrypt the response',
        'Add authentication'
      ],
      correctAnswer: 1,
      explanation: '👁️ Never return sensitive fields! Use Data Transfer Objects (DTOs) to control exactly what fields are exposed.',
      hint: 'Should password hashes and SSNs be in API responses?'
    }
  },
  {
    id: 'api-14',
    number: 14,
    title: '🕸️ The GraphQL Nightmare',
    description: 'Deeply nested queries',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'GraphQL API allows unlimited query depth.',
      apiEndpoint: 'POST /graphql',
      request: `query {
  user {
    friends {
      friends {
        friends {
          friends {
            // 100 levels deep!
          }
        }
      }
    }
  }
}`,
      vulnerability: 'GraphQL Query Depth Attack',
      question: 'What\'s the danger?',
      options: [
        'GraphQL is always safe',
        'Deep queries can cause DoS by overwhelming the database',
        'Only affects response time',
        'No danger'
      ],
      correctAnswer: 1,
      explanation: '🕸️ Unlimited query depth can crash your server! Implement depth limiting (max 5-10 levels) and query complexity analysis.',
      hint: 'What if someone nests queries 1000 levels deep?'
    }
  },
  {
    id: 'api-15',
    number: 15,
    title: '🎪 The Version Chaos',
    description: 'Deprecated endpoints still active',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'Old API versions with known vulnerabilities remain accessible.',
      apiEndpoint: 'GET /api/v1/users (vulnerable)',
      request: `// v1 has SQL injection
GET /api/v1/users?id=1' OR '1'='1

// v2 is secure but v1 still works!`,
      vulnerability: 'Insecure API Versioning',
      question: 'What should be done?',
      options: [
        'Keep all versions forever',
        'Deprecate and disable old vulnerable versions',
        'Only fix new versions',
        'Versions don\'t matter'
      ],
      correctAnswer: 1,
      explanation: '🎪 Old API versions are attack vectors! Properly deprecate, communicate sunset dates, and disable vulnerable versions.',
      hint: 'Can attackers use old vulnerable endpoints?'
    }
  },
  {
    id: 'api-16',
    number: 16,
    title: '🌀 The Batch Attack',
    description: 'Unlimited batch operations',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API allows batch operations without limits.',
      apiEndpoint: 'POST /api/batch',
      request: `POST /api/batch HTTP/1.1

{
  "operations": [
    {"method": "DELETE", "path": "/users/1"},
    {"method": "DELETE", "path": "/users/2"},
    // ... 10,000 delete operations
  ]
}`,
      vulnerability: 'Unrestricted Batch Operations',
      question: 'What\'s the risk?',
      options: [
        'Batch operations are always safe',
        'Can overwhelm server or perform mass deletions',
        'Only affects performance',
        'No risk'
      ],
      correctAnswer: 1,
      explanation: '🌀 Unlimited batch operations enable DoS and mass data manipulation! Limit batch size (e.g., max 100 operations).',
      hint: 'What if someone sends 100,000 operations at once?'
    }
  },
  {
    id: 'api-17',
    number: 17,
    title: '🎯 The Injection Point',
    description: 'SQL injection in API parameters',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API concatenates user input into SQL queries.',
      apiEndpoint: 'GET /api/search',
      request: `GET /api/search?q=admin' OR '1'='1 HTTP/1.1

// Backend:
const query = "SELECT * FROM users WHERE name = '" + req.query.q + "'";`,
      vulnerability: 'SQL Injection',
      question: 'How to prevent this?',
      options: [
        'Validate input length',
        'Use parameterized queries/prepared statements',
        'Escape single quotes',
        'Use POST instead'
      ],
      correctAnswer: 1,
      explanation: '🎯 String concatenation enables SQL injection! Always use parameterized queries or ORMs that handle escaping.',
      hint: 'How can you safely pass user input to SQL?'
    }
  },
  {
    id: 'api-18',
    number: 18,
    title: '🔐 The Weak Secret',
    description: 'Short JWT signing keys',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'JWT signed with a weak secret key.',
      apiEndpoint: 'POST /api/login',
      request: `// JWT signed with:
const secret = "secret123";
// Only 9 characters!`,
      vulnerability: 'Weak JWT Secret',
      question: 'Why is this dangerous?',
      options: [
        'Short secrets can be brute-forced',
        'Secrets should be longer',
        'JWT doesn\'t need secrets',
        'No danger'
      ],
      correctAnswer: 0,
      explanation: '🔐 Weak secrets can be brute-forced! Use at least 256-bit (32+ character) random secrets. Store in environment variables!',
      hint: 'Can someone guess or brute force "secret123"?'
    }
  },
  {
    id: 'api-19',
    number: 19,
    title: '📡 The Webhook Trap',
    description: 'Unverified webhook callbacks',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API accepts webhook callbacks without signature verification.',
      apiEndpoint: 'POST /api/webhook',
      request: `POST /api/webhook HTTP/1.1

{
  "event": "payment_success",
  "amount": 1000000
}
// No signature verification!`,
      vulnerability: 'Unverified Webhooks',
      question: 'What can an attacker do?',
      options: [
        'Nothing, webhooks are secure',
        'Forge fake webhook events',
        'Only view data',
        'Crash the server'
      ],
      correctAnswer: 1,
      explanation: '📡 Unverified webhooks can be forged! Always verify signatures (HMAC) from webhook providers like Stripe, GitHub.',
      hint: 'Can someone send fake payment success events?'
    }
  },
  {
    id: 'api-20',
    number: 20,
    title: '🌊 The Response Flood',
    description: 'Pagination without limits',
    difficulty: 'medium',
    points: 15,
    challenge: {
      scenario: 'API allows unlimited page sizes.',
      apiEndpoint: 'GET /api/users',
      request: `GET /api/users?limit=999999 HTTP/1.1

// Returns millions of records!`,
      vulnerability: 'Unrestricted Pagination',
      question: 'What\'s the issue?',
      options: [
        'Large responses can cause DoS and memory issues',
        'Pagination is always safe',
        'Only affects speed',
        'No issue'
      ],
      correctAnswer: 0,
      explanation: '🌊 Unlimited pagination can crash servers! Enforce maximum page size (e.g., max 100 items) and use cursor-based pagination.',
      hint: 'What if someone requests 1 million records at once?'
    }
  },

  // Hard Levels (21-30)
  {
    id: 'api-21',
    number: 21,
    title: '👹 The Race Condition',
    description: 'Concurrent requests exploiting timing',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API doesn\'t handle concurrent requests atomically.',
      apiEndpoint: 'POST /api/withdraw',
      request: `// Send 10 simultaneous requests:
POST /api/withdraw {"amount": 100}
POST /api/withdraw {"amount": 100}
// ... 10 times
// Balance check happens before all withdrawals complete!`,
      vulnerability: 'Race Condition',
      question: 'How to prevent this?',
      options: [
        'Process requests faster',
        'Use database transactions with locks',
        'Add delays',
        'Disable concurrent requests'
      ],
      correctAnswer: 1,
      explanation: '👹 Race conditions allow double-spending! Use database transactions with SELECT FOR UPDATE or optimistic locking.',
      hint: 'What if multiple requests check balance simultaneously?'
    }
  },
  {
    id: 'api-22',
    number: 22,
    title: '🧟 The Zombie Token',
    description: 'No token revocation mechanism',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API has no way to revoke compromised tokens.',
      apiEndpoint: 'POST /api/logout',
      request: `POST /api/logout HTTP/1.1

// Token is still valid after logout!
// No blacklist or revocation`,
      vulnerability: 'No Token Revocation',
      question: 'What\'s needed?',
      options: [
        'Tokens don\'t need revocation',
        'Implement token blacklist or use short-lived tokens with refresh',
        'Just delete cookies',
        'Change the secret'
      ],
      correctAnswer: 1,
      explanation: '🧟 Compromised tokens need revocation! Use token blacklist (Redis), short expiration, or refresh token rotation.',
      hint: 'What if a token is stolen? Can you invalidate it?'
    }
  },
  {
    id: 'api-23',
    number: 23,
    title: '🎭 The Parameter Pollution',
    description: 'Multiple parameters with same name',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API doesn\'t handle duplicate parameters correctly.',
      apiEndpoint: 'GET /api/transfer',
      request: `GET /api/transfer?amount=1&amount=1000 HTTP/1.1

// Which amount is used?
// Different frameworks handle this differently!`,
      vulnerability: 'HTTP Parameter Pollution',
      question: 'What\'s the risk?',
      options: [
        'No risk, duplicates are ignored',
        'Can bypass validation or cause unexpected behavior',
        'Only affects logging',
        'Improves performance'
      ],
      correctAnswer: 1,
      explanation: '🎭 Parameter pollution can bypass validation! Explicitly handle duplicates and reject or use first/last consistently.',
      hint: 'What if validation checks first parameter but code uses last?'
    }
  },
  {
    id: 'api-24',
    number: 24,
    title: '🔮 The Time Oracle',
    description: 'Timing attacks on authentication',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API has timing differences in authentication responses.',
      apiEndpoint: 'POST /api/login',
      request: `// Valid username: 50ms response
// Invalid username: 5ms response
// Attacker can enumerate valid usernames!`,
      vulnerability: 'Timing Attack',
      question: 'How to prevent this?',
      options: [
        'Make server faster',
        'Use constant-time comparison and consistent response times',
        'Add random delays',
        'Timing doesn\'t matter'
      ],
      correctAnswer: 1,
      explanation: '🔮 Timing differences leak information! Use constant-time comparison (crypto.timingSafeEqual) and consistent response times.',
      hint: 'Can attackers learn valid usernames from response times?'
    }
  },
  {
    id: 'api-25',
    number: 25,
    title: '💀 The Deserialization Demon',
    description: 'Unsafe object deserialization',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API deserializes untrusted data.',
      apiEndpoint: 'POST /api/import',
      request: `POST /api/import HTTP/1.1

{
  "data": "serialized_object_with_malicious_code"
}
// Deserialized and executed!`,
      vulnerability: 'Insecure Deserialization',
      question: 'What\'s the danger?',
      options: [
        'Deserialization is always safe',
        'Remote code execution',
        'Only affects performance',
        'Data corruption'
      ],
      correctAnswer: 1,
      explanation: '💀 Insecure deserialization can execute arbitrary code! Use JSON.parse() for simple data or validate object types strictly.',
      hint: 'Can malicious serialized objects execute code?'
    }
  },
  {
    id: 'api-26',
    number: 26,
    title: '🕷️ The SSRF Spider',
    description: 'Server-side request forgery',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API fetches URLs provided by users.',
      apiEndpoint: 'POST /api/fetch',
      request: `POST /api/fetch HTTP/1.1

{
  "url": "http://169.254.169.254/latest/meta-data/"
}
// Accesses cloud metadata!`,
      vulnerability: 'Server-Side Request Forgery (SSRF)',
      question: 'How to prevent this?',
      options: [
        'Allow all URLs',
        'Whitelist allowed domains and block private IPs',
        'Use HTTPS only',
        'Add authentication'
      ],
      correctAnswer: 1,
      explanation: '🕷️ SSRF can access internal services! Whitelist domains, block private IPs (127.0.0.1, 169.254.169.254), validate protocols.',
      hint: 'What if the API fetches internal cloud metadata?'
    }
  },
  {
    id: 'api-27',
    number: 27,
    title: '⚡ The NoSQL Injection',
    description: 'MongoDB query injection',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API passes user input directly to MongoDB queries.',
      apiEndpoint: 'POST /api/login',
      request: `POST /api/login HTTP/1.1

{
  "username": {"$ne": null},
  "password": {"$ne": null}
}
// Bypasses authentication!`,
      vulnerability: 'NoSQL Injection',
      question: 'How to prevent this?',
      options: [
        'NoSQL is immune to injection',
        'Validate input types and use parameterized queries',
        'Use SQL instead',
        'Add rate limiting'
      ],
      correctAnswer: 1,
      explanation: '⚡ NoSQL injection bypasses authentication! Validate that inputs are strings, not objects. Use schema validation.',
      hint: 'What if username is an object instead of a string?'
    }
  },
  {
    id: 'api-28',
    number: 28,
    title: '🌀 The Replay Attack',
    description: 'Requests can be replayed',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'API doesn\'t prevent request replay.',
      apiEndpoint: 'POST /api/transfer',
      request: `POST /api/transfer HTTP/1.1

{
  "to": "attacker",
  "amount": 1000
}
// Attacker captures and replays this request!`,
      vulnerability: 'Replay Attack',
      question: 'How to prevent replays?',
      options: [
        'Requests can\'t be replayed',
        'Use nonces, timestamps, and request signatures',
        'Use HTTPS',
        'Add authentication'
      ],
      correctAnswer: 1,
      explanation: '🌀 Replay attacks reuse valid requests! Use nonces (one-time tokens), timestamps, and HMAC signatures to prevent replays.',
      hint: 'What if someone captures and resends a valid request?'
    }
  },
  {
    id: 'api-29',
    number: 29,
    title: '🎪 The API Gateway Bypass',
    description: 'Direct access to backend services',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'Backend services are accessible without going through API gateway.',
      apiEndpoint: 'Direct: http://internal-service:8080/admin',
      request: `// API Gateway: https://api.haunted.com (protected)
// Backend: http://internal-service:8080 (exposed!)

// Attacker accesses backend directly, bypassing auth!`,
      vulnerability: 'API Gateway Bypass',
      question: 'How to secure this?',
      options: [
        'Backend services should be public',
        'Use network segmentation and mutual TLS',
        'Add more gateways',
        'Use different ports'
      ],
      correctAnswer: 1,
      explanation: '🎪 Backend services must not be publicly accessible! Use private networks, mutual TLS, and verify requests come from gateway.',
      hint: 'Should backend services be directly accessible from internet?'
    }
  },
  {
    id: 'api-30',
    number: 30,
    title: '👑 The Final Boss: API Fortress',
    description: 'Comprehensive API security challenge',
    difficulty: 'hard',
    points: 20,
    challenge: {
      scenario: 'You must identify ALL security issues in this API design.',
      apiEndpoint: 'POST http://api.haunted.com/admin/users',
      request: `POST /admin/users HTTP/1.1
Host: api.haunted.com
X-API-Key: hardcoded123

{
  "username": "admin",
  "password": "pass",
  "role": "admin"
}

// No rate limiting, HTTP, weak key, mass assignment`,
      vulnerability: 'Multiple Vulnerabilities',
      question: 'How many security issues are present?',
      options: [
        '1-2 issues',
        '3-4 issues',
        '5+ issues (HTTP, hardcoded key, weak password, mass assignment, no rate limit)',
        'No issues'
      ],
      correctAnswer: 2,
      explanation: '👑 This API has 5+ issues: HTTP (not HTTPS), hardcoded API key, weak password, mass assignment (role), no rate limiting, no input validation! Always use defense in depth.',
      hint: 'Look for EVERY security problem...'
    }
  }
];

export function getLevels() {
  return levels.map(l => ({
    id: l.id,
    number: l.number,
    title: l.title,
    description: l.description,
    difficulty: l.difficulty,
    points: l.points,
    unlocked: l.number === 1 || l.number <= 10, // First 10 unlocked for now
    completed: false,
    stars: 0
  }));
}

export function getChallenge(levelId) {
  const level = levels.find(l => l.id === levelId);
  if (!level) return null;
  
  return {
    id: uuidv4(),
    levelId: level.id,
    ...level.challenge
  };
}

export function validateAnswer(challengeId, levelId, selectedAnswer) {
  const level = levels.find(l => l.id === levelId);
  if (!level) return { correct: false, points: 0, stars: 0 };
  
  const correct = selectedAnswer === level.challenge.correctAnswer;
  
  return {
    correct,
    points: correct ? level.points : 0,
    stars: correct ? (level.difficulty === 'hard' ? 3 : level.difficulty === 'medium' ? 2 : 1) : 0,
    explanation: level.challenge.explanation
  };
}
