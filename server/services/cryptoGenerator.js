import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

// Caesar cipher
function caesarCipher(text, shift) {
  return text.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const isUpperCase = code >= 65 && code <= 90;
      const base = isUpperCase ? 65 : 97;
      return String.fromCharCode(((code - base + shift) % 26) + base);
    }
    return char;
  }).join('');
}

// Base64 encode/decode
function base64Encode(text) {
  return Buffer.from(text).toString('base64');
}

function base64Decode(text) {
  return Buffer.from(text, 'base64').toString('utf-8');
}

// 50 unique crypto challenges - mix of decryption and concept questions
const cryptoChallenges = [
  // EASY DECRYPTION (10 challenges)
  { id: uuidv4(), challengechallengeType: 'decrypt', type: 'caesar', difficulty: 'easy', ciphertext: 'Khoor Zruog', plaintext: 'Hello World', hint: 'Caesar cipher shift 3', explanation: 'Caesar cipher shifts each letter by 3 positions forward in alphabet.' },
  { id: uuidv4(), challengechallengeType: 'decrypt', type: 'base64', difficulty: 'easy', ciphertext: 'U2VjdXJpdHk=', plaintext: 'Security', hint: 'Base64 encoding', explanation: 'Base64 converts binary to ASCII text, commonly used for data transmission.' },
  { id: uuidv4(), challengechallengeType: 'decrypt', type: 'reverse', difficulty: 'easy', ciphertext: 'drowssaP', plaintext: 'Password', hint: 'Read it backwards', explanation: 'Simple reverse cipher - text written backwards.' },
  { id: uuidv4(), challengechallengeType: 'decrypt', type: 'hex', difficulty: 'easy', ciphertext: '48656c6c6f', plaintext: 'Hello', hint: 'Hexadecimal encoding', explanation: 'Each pair of hex digits represents one ASCII character.' },
  { id: uuidv4(), challengechallengeType: 'decrypt', type: 'caesar', difficulty: 'easy', ciphertext: 'Jvyy Hjjlzz', plaintext: 'Full Access', hint: 'Caesar shift 7', explanation: 'Each letter shifted 7 positions forward.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'easy', ciphertext: 'Q3liZXJTZWN1cml0eQ==', plaintext: 'CyberSecurity', hint: 'Base64 encoded', explanation: 'Base64 is encoding, not encryption - easily reversible.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'reverse', difficulty: 'easy', ciphertext: 'kcattA', plaintext: 'Attack', hint: 'Mirror image', explanation: 'Reverse cipher simply reverses the string.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'hex', difficulty: 'easy', ciphertext: '4861636b6572', plaintext: 'Hacker', hint: 'Hex to ASCII', explanation: 'Hexadecimal representation of ASCII characters.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'easy', ciphertext: 'Fdhvdu Flskhu', plaintext: 'Caesar Cipher', hint: 'Shift of 3', explanation: 'Classic Caesar cipher with 3-letter shift.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'easy', ciphertext: 'RW5jcnlwdGlvbg==', plaintext: 'Encryption', hint: 'Base64 decode', explanation: 'Standard Base64 encoding scheme.' },

  // EASY CONCEPTS (5 questions)
  { id: uuidv4(), challengeType: 'concept', difficulty: 'easy', question: 'Which key do you share publicly in asymmetric encryption?', options: ['Private key', 'Public key', 'Both keys', 'Neither key'], correctAnswer: 'Public key', explanation: 'Public key is shared freely; private key stays secret.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'easy', question: 'What does HTTPS use for encryption?', options: ['SSL/TLS', 'SSH', 'FTP', 'Telnet'], correctAnswer: 'SSL/TLS', explanation: 'HTTPS uses SSL/TLS protocols to encrypt web traffic.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'easy', question: 'Which is NOT encryption?', options: ['AES', 'RSA', 'Base64', 'DES'], correctAnswer: 'Base64', explanation: 'Base64 is encoding, not encryption - no key required.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'easy', question: 'What is the purpose of a hash function?', options: ['Encrypt data', 'Create one-way fingerprint', 'Compress files', 'Encode text'], correctAnswer: 'Create one-way fingerprint', explanation: 'Hashing creates irreversible fingerprint of data.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'easy', question: 'Which algorithm is symmetric encryption?', options: ['RSA', 'AES', 'ECC', 'Diffie-Hellman'], correctAnswer: 'AES', explanation: 'AES uses same key for encryption and decryption.' },

  // MEDIUM DECRYPTION (10 challenges)
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'medium', ciphertext: 'Wkh txlfn eurzq ira', plaintext: 'The quick brown fox', hint: 'Caesar shift 3', explanation: 'Standard Caesar cipher with 3-position shift.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'medium', ciphertext: 'VGhlIHBhc3N3b3JkIGlzOiBnaG9zdDEyMw==', plaintext: 'The password is: ghost123', hint: 'Base64 encoded message', explanation: 'Base64 commonly used to encode credentials in transit.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'hex', difficulty: 'medium', ciphertext: '48656c6c6f2048756e746572', plaintext: 'Hello Hunter', hint: 'Hexadecimal to text', explanation: 'Each hex pair represents one ASCII character.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'medium', ciphertext: 'Aol jyfwavnyhwof pz zljayl', plaintext: 'The cryptography is secure', hint: 'Try shift 19 or -7', explanation: 'Caesar with shift of 19 (or -7 backwards).' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'medium', ciphertext: 'QWR2YW5jZWQgRW5jcnlwdGlvbiBTdGFuZGFyZA==', plaintext: 'Advanced Encryption Standard', hint: 'Base64 decode', explanation: 'AES - Advanced Encryption Standard.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'reverse', difficulty: 'medium', ciphertext: 'kcattA rebyCyM', plaintext: 'MyCyberAttack', hint: 'Backwards text', explanation: 'Simple string reversal cipher.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'hex', difficulty: 'medium', ciphertext: '5075626c69634b6579', plaintext: 'PublicKey', hint: 'Hex encoding', explanation: 'Hexadecimal representation of text.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'medium', ciphertext: 'Fvperg Zrffntr', plaintext: 'Secret Message', hint: 'ROT13 (shift 13)', explanation: 'ROT13 is Caesar cipher with shift of 13.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'medium', ciphertext: 'UHJpdmF0ZUtleUVuY3J5cHRpb24=', plaintext: 'PrivateKeyEncryption', hint: 'Base64', explanation: 'Base64 encoding of private key text.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'hex', difficulty: 'medium', ciphertext: '44656372797074696f6e', plaintext: 'Decryption', hint: 'Hex to ASCII', explanation: 'Hexadecimal encoding of the word Decryption.' },

  // MEDIUM CONCEPTS (10 questions)
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'What is the main difference between symmetric and asymmetric encryption?', options: ['Speed', 'One key vs two keys', 'Security level', 'Algorithm complexity'], correctAnswer: 'One key vs two keys', explanation: 'Symmetric uses one key; asymmetric uses public/private key pair.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'Which encryption is considered secure for modern use?', options: ['DES', 'AES-256', 'ROT13', 'Caesar'], correctAnswer: 'AES-256', explanation: 'AES-256 is current standard; DES is outdated, ROT13/Caesar are trivial.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'What is a "salt" in password hashing?', options: ['Random value added before hashing', 'The encryption key', 'Hash output', 'Cipher type'], correctAnswer: 'Random value added before hashing', explanation: 'Salt prevents rainbow table attacks by adding randomness.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'Which is NOT a secure hashing algorithm?', options: ['SHA-256', 'bcrypt', 'MD5', 'SHA-3'], correctAnswer: 'MD5', explanation: 'MD5 is broken with known collision vulnerabilities.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'What does TLS stand for?', options: ['Transport Layer Security', 'Total Link Security', 'Trusted Layer System', 'Transfer Level Security'], correctAnswer: 'Transport Layer Security', explanation: 'TLS is the protocol that secures internet communications.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'Which key size is stronger for RSA?', options: ['512 bits', '1024 bits', '2048 bits', '4096 bits'], correctAnswer: '4096 bits', explanation: 'Larger key sizes provide stronger security; 4096 is strongest listed.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'What is the purpose of a digital certificate?', options: ['Encrypt data', 'Verify identity', 'Compress files', 'Hash passwords'], correctAnswer: 'Verify identity', explanation: 'Digital certificates verify the identity of websites and entities.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'Which protocol uses port 22?', options: ['HTTPS', 'SSH', 'FTP', 'SMTP'], correctAnswer: 'SSH', explanation: 'SSH (Secure Shell) uses port 22 for encrypted remote access.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'What is end-to-end encryption?', options: ['Encryption at rest', 'Encryption only sender and receiver can decrypt', 'Server-side encryption', 'Database encryption'], correctAnswer: 'Encryption only sender and receiver can decrypt', explanation: 'E2EE ensures only communicating parties can read messages.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'medium', question: 'Which is a block cipher mode?', options: ['RSA', 'CBC', 'SHA', 'MD5'], correctAnswer: 'CBC', explanation: 'CBC (Cipher Block Chaining) is a mode of operation for block ciphers.' },

  // HARD DECRYPTION (5 challenges)
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'hard', ciphertext: 'Esp nzxaofpd hzwvo td esp mpde', plaintext: 'The computer world is the best', hint: 'Caesar shift 11', explanation: 'Caesar cipher with shift of 11 positions.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'hard', ciphertext: 'VGhlIGtleSB0byBzdWNjZXNzIGlzIGNyeXB0b2dyYXBoeSBrbm93bGVkZ2U=', plaintext: 'The key to success is cryptography knowledge', hint: 'Base64 long message', explanation: 'Base64 encoding of longer text string.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'hex', difficulty: 'hard', ciphertext: '4173796d6d6574726963456e6372797074696f6e', plaintext: 'AsymmetricEncryption', hint: 'Hex encoding', explanation: 'Hexadecimal representation of asymmetric encryption.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'caesar', difficulty: 'hard', ciphertext: 'Gur dhvpx oebja sbk whzcf bire gur ynml qbt', plaintext: 'The quick brown fox jumps over the lazy dog', hint: 'ROT13', explanation: 'ROT13 cipher (Caesar with shift 13) - pangram sentence.' },
  { id: uuidv4(), challengeType: 'decrypt', method: 'base64', difficulty: 'hard', ciphertext: 'UHVibGljS2V5SW5mcmFzdHJ1Y3R1cmVQS0k=', plaintext: 'PublicKeyInfrastructurePKI', hint: 'Base64 PKI', explanation: 'Base64 encoding of PKI terminology.' },

  // HARD CONCEPTS (10 questions)
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is the purpose of a digital signature?', options: ['Encrypt data', 'Verify authenticity and integrity', 'Compress files', 'Hide data'], correctAnswer: 'Verify authenticity and integrity', explanation: 'Digital signatures prove data origin and detect tampering.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is perfect forward secrecy?', options: ['Using perfect encryption', 'Session keys not compromised if long-term key is', 'Never losing keys', 'Encrypting everything'], correctAnswer: 'Session keys not compromised if long-term key is', explanation: 'PFS ensures past sessions remain secure even if private key is compromised.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'Which attack breaks encryption by trying all possibilities?', options: ['Man-in-the-middle', 'Brute force', 'Phishing', 'SQL injection'], correctAnswer: 'Brute force', explanation: 'Brute force systematically tries every possible key combination.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is a rainbow table attack?', options: ['Colorful hacking', 'Precomputed hash lookup', 'Network flooding', 'Password spraying'], correctAnswer: 'Precomputed hash lookup', explanation: 'Rainbow tables use precomputed hashes to crack passwords quickly.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What does PKI stand for?', options: ['Private Key Infrastructure', 'Public Key Infrastructure', 'Protected Key Integration', 'Personal Key Identity'], correctAnswer: 'Public Key Infrastructure', explanation: 'PKI manages digital certificates and public-key encryption.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'Which provides both encryption and authentication?', options: ['AES', 'RSA', 'AES-GCM', 'SHA-256'], correctAnswer: 'AES-GCM', explanation: 'AES-GCM (Galois/Counter Mode) provides authenticated encryption.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is key stretching?', options: ['Making keys longer', 'Slowing down key derivation', 'Encrypting keys', 'Sharing keys'], correctAnswer: 'Slowing down key derivation', explanation: 'Key stretching makes brute force attacks slower by iterating hash functions.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'Which is a post-quantum cryptography algorithm?', options: ['RSA', 'ECC', 'Lattice-based crypto', 'DES'], correctAnswer: 'Lattice-based crypto', explanation: 'Lattice-based algorithms resist quantum computer attacks.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is the Diffie-Hellman protocol used for?', options: ['Hashing', 'Key exchange', 'File compression', 'Authentication'], correctAnswer: 'Key exchange', explanation: 'Diffie-Hellman allows secure key exchange over insecure channels.' },
  { id: uuidv4(), challengeType: 'concept', difficulty: 'hard', question: 'What is a nonce in cryptography?', options: ['Number used once', 'New encryption', 'Network code', 'Null cipher'], correctAnswer: 'Number used once', explanation: 'Nonce is a number used only once to prevent replay attacks.' },
];

export function getCryptoChallenge(difficulty = 'medium') {
  const decryptChallenges = cryptoChallenges.filter(c => c.challengeType === 'decrypt');
  const filtered = difficulty === 'all' 
    ? decryptChallenges 
    : decryptChallenges.filter(c => c.difficulty === difficulty);
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function getConceptQuestion(difficulty = 'medium') {
  const conceptQuestions = cryptoChallenges.filter(c => c.challengeType === 'concept');
  const filtered = difficulty === 'all' 
    ? conceptQuestions 
    : conceptQuestions.filter(c => c.difficulty === difficulty);
  
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export function decryptMessage(ciphertext, method) {
  try {
    switch (method) {
      case 'caesar':
        for (let shift = 1; shift < 26; shift++) {
          const result = caesarCipher(ciphertext, -shift);
          if (result.toLowerCase().includes('hello') || 
              result.toLowerCase().includes('the') ||
              result.toLowerCase().includes('password') ||
              result.toLowerCase().includes('secret') ||
              result.toLowerCase().includes('key')) {
            return result;
          }
        }
        return null;
      
      case 'base64':
        return base64Decode(ciphertext);
      
      case 'reverse':
        return ciphertext.split('').reverse().join('');
      
      case 'hex':
        return Buffer.from(ciphertext, 'hex').toString('utf-8');
      
      default:
        return null;
    }
  } catch (error) {
    return null;
  }
}

export function generateEncryptionExample() {
  const plaintext = 'Secret Message';
  const key = 'mykey';
  
  return {
    plaintext,
    caesar: caesarCipher(plaintext, 3),
    base64: base64Encode(plaintext),
    reverse: plaintext.split('').reverse().join(''),
    hex: Buffer.from(plaintext).toString('hex'),
  };
}

export function getCryptoStats() {
  return {
    total: cryptoChallenges.length,
    byDifficulty: {
      easy: cryptoChallenges.filter(c => c.difficulty === 'easy').length,
      medium: cryptoChallenges.filter(c => c.difficulty === 'medium').length,
      hard: cryptoChallenges.filter(c => c.difficulty === 'hard').length
    },
    byType: {
      decrypt: cryptoChallenges.filter(c => c.challengeType === 'decrypt').length,
      concept: cryptoChallenges.filter(c => c.challengeType === 'concept').length
    }
  };
}
