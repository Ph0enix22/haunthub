import express from 'express';
const router = express.Router();

// OpenAI integration (optional)
let openai = null;
try {
  const OpenAI = (await import('openai')).default;
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
} catch (error) {
  console.warn('⚠️  OpenAI not installed. Chatbot will use fallback responses.');
}

// System prompts for each room
const SYSTEM_PROMPTS = {
  mansion: "You are a friendly ghost guide in HauntHub's Haunted Mansion. Help users navigate the mansion and choose which security challenge room to enter. Be spooky but helpful. Keep responses concise (2-3 sentences).",
  
  phishing: "You are a cybersecurity expert helping users learn to detect phishing emails. Explain red flags like suspicious senders, urgent language, mismatched URLs, and spelling errors. Be encouraging and educational. Keep responses concise.",
  
  password: "You are a password security expert. Teach users about strong passwords: 12+ characters, mixed case, numbers, symbols, no dictionary words. Explain why length matters and common weak patterns. Keep responses concise.",
  
  network: "You are a network security analyst. Help users understand packet analysis, port numbers, protocols, and how to spot suspicious traffic. Explain concepts clearly. Keep responses concise.",
  
  malware: "You are a malware analysis expert. Help users identify malware through file extensions, behaviors, registry modifications, and network connections. Explain different malware types. Keep responses concise.",
  
  crypto: "You are a cryptography expert. Help users understand ciphers (Caesar, Vigenère, RSA), frequency analysis, hashing, and encoding. Give hints without revealing full answers. Keep responses concise.",
  
  websec: "You are a web security expert. Help users understand XSS, SQL injection, CSRF, LFI, and authentication bypasses. Explain vulnerabilities and how to find them. Keep responses concise.",
  
  apisec: "You are an API security expert. Help users understand REST API vulnerabilities, authentication issues, rate limiting, and data exposure. Explain OWASP API Security Top 10. Keep responses concise.",
  
  terminal: "You are a Linux terminal expert. Help users with commands, file operations, permissions, and bash scripting. Explain syntax clearly with examples. Keep responses concise.",
  
  socialeng: "You are a social engineering expert. Help users detect manipulation tactics: urgency, authority, emotional manipulation, pretexting, baiting. Explain psychological tricks attackers use. Keep responses concise.",
  
  redteam: "You are a red team/blue team expert. Help users understand offensive and defensive security: reconnaissance, exploitation, persistence, detection, and incident response. Keep responses concise.",
  
  wireless: "You are a wireless security expert. Help users detect rogue access points, understand packet capture, deauth attacks, and WPS vulnerabilities. Explain wireless security concepts. Keep responses concise."
};

// Chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, room, context } = req.body;

    if (!message || !room) {
      return res.status(400).json({ error: 'Message and room are required' });
    }

    // Check if OpenAI is available
    if (!openai || !process.env.OPENAI_API_KEY) {
      return res.status(503).json({ 
        error: 'AI chat is not configured. Please add OPENAI_API_KEY to your .env file.',
        fallback: true
      });
    }

    const systemPrompt = SYSTEM_PROMPTS[room] || SYSTEM_PROMPTS.mansion;

    // Build context string
    let contextStr = '';
    if (context) {
      if (context.level) contextStr += `User is on level ${context.level}. `;
      if (context.wrongAttempts) contextStr += `They've made ${context.wrongAttempts} wrong attempts. `;
      if (context.lastAction === 'wrong') contextStr += 'They just got something wrong. ';
    }

    const messages = [
      { 
        role: 'system', 
        content: systemPrompt + (contextStr ? `\n\nContext: ${contextStr}` : '')
      },
      { 
        role: 'user', 
        content: message 
      }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Fast and affordable
      messages: messages,
      max_tokens: 200,
      temperature: 0.7,
    });

    const reply = completion.choices[0].message.content;

    res.json({ 
      reply,
      model: 'gpt-4o-mini'
    });

  } catch (error) {
    console.error('Chatbot error:', error);
    
    // Return fallback response
    res.status(500).json({ 
      error: 'AI temporarily unavailable',
      fallback: true,
      reply: "I'm having trouble connecting right now. Try asking about specific topics like 'how to detect phishing' or 'password tips'!"
    });
  }
});

export default router;
