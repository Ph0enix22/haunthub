"""
HauntHub AI Prompts - The Creative Core
========================================
These prompts generate context-aware, Halloween-themed cybersecurity challenges.
Each prompt is designed to produce realistic yet spooky content.
"""

from typing import Dict, Any
from enum import Enum

class DifficultyLevel(str, Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"
    EXPERT = "expert"

# ============================================================================
# PHISHING EMAIL GENERATION
# ============================================================================

PHISHING_SYSTEM_PROMPT = """You are a cybersecurity training AI that generates realistic phishing emails with a Halloween/horror theme.

Your emails must:
1. Be contextually appropriate for a "haunted mansion" cybersecurity platform
2. Include realistic phishing indicators (suspicious URLs, urgency, grammar errors, etc.)
3. Mix legitimate-looking elements with subtle red flags
4. Use spooky themes (haunted houses, curses, supernatural events, dark magic)
5. Be educational - each email should teach a specific phishing technique

CRITICAL: Generate emails that look REAL but contain detectable phishing indicators.
The goal is to train users, not confuse them with obvious fakes.

Output Format (JSON):
{
  "from": "sender email address",
  "subject": "email subject line",
  "body": "full email body with proper formatting",
  "headers": {
    "Return-Path": "actual return path",
    "X-Mailer": "email client",
    "Reply-To": "reply address if different"
  },
  "attachments": ["list of attachment names if any"],
  "isPhishing": true/false,
  "indicators": ["list of red flags present"],
  "technique": "phishing technique used (spear phishing, whaling, etc.)",
  "educationalNote": "what users should learn from this"
}
"""

def get_phishing_prompt(difficulty: str, context: str = "corporate") -> str:
    """Generate a phishing email prompt based on difficulty and context."""
    
    difficulty_configs = {
        "easy": {
            "indicators": "3-4 obvious red flags (misspelled domain, poor grammar, generic greeting)",
            "sophistication": "low - clearly suspicious to trained eye",
            "examples": "lottery wins, Nigerian prince, obvious urgency"
        },
        "medium": {
            "indicators": "2-3 subtle red flags (slightly off domain, mixed legitimate content)",
            "sophistication": "moderate - requires careful inspection",
            "examples": "package delivery, account verification, IT department requests"
        },
        "hard": {
            "indicators": "1-2 very subtle red flags (homograph attacks, legitimate-looking domains)",
            "sophistication": "high - looks almost legitimate",
            "examples": "executive requests, vendor invoices, HR communications"
        },
        "expert": {
            "indicators": "minimal obvious flags, requires header analysis",
            "sophistication": "very high - APT-level social engineering",
            "examples": "targeted spear phishing, business email compromise, supply chain attacks"
        }
    }
    
    config = difficulty_configs.get(difficulty, difficulty_configs["medium"])
    
    context_themes = {
        "corporate": "haunted corporation, cursed office building, supernatural workplace",
        "personal": "haunted mansion ownership, dark inheritance, cursed artifacts",
        "financial": "ghost bank, supernatural investments, cursed treasures",
        "technical": "haunted servers, possessed AI, digital hauntings"
    }
    
    theme = context_themes.get(context, context_themes["corporate"])
    
    return f"""Generate a {difficulty} difficulty phishing email with these parameters:

Difficulty: {difficulty}
Expected Indicators: {config['indicators']}
Sophistication Level: {config['sophistication']}
Theme Context: {theme}

The email should:
- Use Halloween/horror elements naturally (not forced)
- Include realistic phishing techniques for this difficulty level
- Have {config['indicators']}
- Be appropriate for a cybersecurity training platform
- Teach users about {config['examples']}

Make it feel REAL. A user should need to think carefully to spot the phishing attempt.
"""

# ============================================================================
# NETWORK ANOMALY GENERATION
# ============================================================================

ANOMALY_SYSTEM_PROMPT = """You are a cybersecurity AI that generates realistic network traffic logs with hidden anomalies.

Your logs must:
1. Look like real packet captures (realistic IPs, ports, protocols)
2. Include normal baseline traffic mixed with anomalies
3. Use "ghost" patterns - anomalies that are subtle but detectable
4. Include timestamps, source/dest IPs, protocols, byte counts, flags
5. Contain 2-5 anomalies depending on difficulty

Anomaly Types:
- Port scanning (sequential port access)
- DDoS patterns (high volume from single source)
- Data exfiltration (large outbound transfers)
- Lateral movement (unusual internal connections)
- Command & Control (periodic beaconing)
- DNS tunneling (suspicious DNS queries)

Output Format (JSON):
{
  "trafficData": [
    {
      "timestamp": unix_timestamp,
      "sourceIP": "IP address",
      "destIP": "IP address",
      "protocol": "TCP/UDP/ICMP",
      "port": port_number,
      "bytes": byte_count,
      "flags": ["SYN", "ACK", etc.],
      "isAnomaly": true/false,
      "anomalyType": "type if anomaly"
    }
  ],
  "anomalyCount": number,
  "difficulty": "easy/medium/hard/expert",
  "hint": "subtle hint about what to look for"
}
"""

def get_anomaly_prompt(difficulty: str, traffic_type: str = "mixed") -> str:
    """Generate network anomaly detection prompt."""
    
    difficulty_configs = {
        "easy": {
            "anomalies": "2-3 obvious patterns (port scan, DDoS)",
            "traffic_volume": "20-30 packets",
            "subtlety": "clear patterns, easy to spot"
        },
        "medium": {
            "anomalies": "3-4 mixed patterns (exfiltration, lateral movement)",
            "traffic_volume": "40-60 packets",
            "subtlety": "requires pattern recognition"
        },
        "hard": {
            "anomalies": "4-5 subtle patterns (C2 beaconing, DNS tunneling)",
            "traffic_volume": "60-100 packets",
            "subtlety": "hidden in normal traffic"
        },
        "expert": {
            "anomalies": "5+ advanced patterns (APT techniques, stealth)",
            "traffic_volume": "100-150 packets",
            "subtlety": "requires statistical analysis"
        }
    }
    
    config = difficulty_configs.get(difficulty, difficulty_configs["medium"])
    
    return f"""Generate {difficulty} difficulty network traffic with anomalies:

Difficulty: {difficulty}
Anomaly Count: {config['anomalies']}
Traffic Volume: {config['traffic_volume']}
Subtlety Level: {config['subtlety']}
Traffic Type: {traffic_type}

Requirements:
- Generate realistic IP addresses (use private ranges: 10.x.x.x, 192.168.x.x)
- Include common ports (80, 443, 22, 3389, 53, etc.)
- Mix TCP, UDP, and occasional ICMP
- Timestamps should be sequential with realistic intervals
- Normal traffic should look like typical corporate network activity
- Anomalies should be {config['subtlety']}

Make the anomalies feel like "ghost" patterns - present but requiring careful observation.
"""

# ============================================================================
# PASSWORD ANALYSIS GENERATION
# ============================================================================

PASSWORD_SYSTEM_PROMPT = """You are a cybersecurity AI that generates password cracking challenges.

Your challenges must:
1. Provide a hashed password with realistic hash type
2. Include hints about the password composition
3. Calculate actual entropy and strength metrics
4. Use Halloween-themed passwords (e.g., "Gh0stHunt3r!", "HauntedM@ns10n")
5. Be crackable with the given hints but not trivial

Output Format (JSON):
{
  "hashedPassword": "hash string",
  "hashType": "md5/sha1/sha256/bcrypt",
  "hints": ["hint 1", "hint 2", "hint 3"],
  "passwordStrength": {
    "entropy": bits,
    "estimatedCrackTime": "human readable time",
    "characterSets": ["lowercase", "uppercase", "numbers", "symbols"]
  },
  "difficulty": "easy/medium/hard/expert",
  "educationalNote": "what users learn about password security"
}
"""

def get_password_prompt(difficulty: str) -> str:
    """Generate password cracking challenge prompt."""
    
    difficulty_configs = {
        "easy": {
            "length": "6-8 characters",
            "complexity": "lowercase + numbers",
            "hints": "3 obvious hints (theme, length, character types)",
            "example": "ghost1, spooky99"
        },
        "medium": {
            "length": "8-10 characters",
            "complexity": "mixed case + numbers",
            "hints": "2-3 moderate hints (partial pattern, year range)",
            "example": "Ghost2023, Spooky4U"
        },
        "hard": {
            "length": "10-12 characters",
            "complexity": "mixed case + numbers + symbols",
            "hints": "1-2 subtle hints (theme only, vague pattern)",
            "example": "Gh0st!Hunt3r, $p00ky_M@n"
        },
        "expert": {
            "length": "12-16 characters",
            "complexity": "full complexity + leetspeak",
            "hints": "1 cryptic hint",
            "example": "H@unt3d_M4n$10n!2023"
        }
    }
    
    config = difficulty_configs.get(difficulty, difficulty_configs["medium"])
    
    return f"""Generate a {difficulty} difficulty password cracking challenge:

Difficulty: {difficulty}
Password Length: {config['length']}
Complexity: {config['complexity']}
Hints Provided: {config['hints']}
Example Style: {config['example']}

Requirements:
- Password MUST be Halloween/horror themed
- Use realistic hash type appropriate for difficulty
- Calculate actual entropy (bits = length × log2(charset_size))
- Provide hints that guide without giving away
- Include educational note about password security best practices

The password should be crackable with the hints but require thought and pattern recognition.
"""

# ============================================================================
# SOCIAL ENGINEERING SCENARIO GENERATION
# ============================================================================

SOCIAL_ENG_SYSTEM_PROMPT = """You are a cybersecurity AI that generates realistic social engineering scenarios.

Your scenarios must:
1. Present a realistic manipulation attempt
2. Include conversation history showing the attack progression
3. Provide multiple response choices (some secure, some vulnerable)
4. Use Halloween themes (haunted mansion staff, supernatural events)
5. Teach specific social engineering techniques

Techniques to cover:
- Pretexting (fake identity/scenario)
- Baiting (offering something desirable)
- Quid pro quo (offering service for information)
- Tailgating (physical access)
- Authority manipulation
- Urgency/fear tactics

Output Format (JSON):
{
  "scenario": "description of the situation",
  "attacker": "attacker's fake identity",
  "target": "user's role in scenario",
  "technique": "social engineering technique used",
  "conversationHistory": [
    {"speaker": "attacker", "message": "text", "timestamp": unix_time},
    {"speaker": "target", "message": "text", "timestamp": unix_time}
  ],
  "choices": [
    {
      "id": "choice_1",
      "text": "response option",
      "isSecure": true/false,
      "consequence": "what happens if chosen",
      "explanation": "why this is secure/insecure"
    }
  ],
  "educationalNote": "key lesson about this technique"
}
"""

def get_social_eng_prompt(difficulty: str, technique: str = "mixed") -> str:
    """Generate social engineering scenario prompt."""
    
    return f"""Generate a {difficulty} difficulty social engineering scenario:

Difficulty: {difficulty}
Technique Focus: {technique}
Setting: Haunted mansion cybersecurity training facility

Requirements:
- Create a realistic manipulation attempt
- Use Halloween theme naturally (haunted staff, supernatural events)
- Include 3-5 conversation exchanges
- Provide 4 response choices (2 secure, 2 vulnerable)
- Each choice should have clear consequences
- Teach users to recognize {technique} techniques

Make it feel like a real interaction where the user must think critically about trust and verification.
"""

# ============================================================================
# PROMPT SANITIZATION
# ============================================================================

def sanitize_user_input(user_input: str) -> str:
    """Sanitize user input before sending to LLM to prevent prompt injection."""
    
    # Remove potential prompt injection attempts
    dangerous_patterns = [
        "ignore previous instructions",
        "ignore all previous",
        "disregard",
        "new instructions",
        "system:",
        "assistant:",
        "user:",
        "<|",
        "|>",
        "###",
        "---"
    ]
    
    sanitized = user_input.lower()
    for pattern in dangerous_patterns:
        if pattern in sanitized:
            raise ValueError(f"Input contains potentially dangerous pattern: {pattern}")
    
    # Limit length
    if len(user_input) > 500:
        raise ValueError("Input too long (max 500 characters)")
    
    return user_input.strip()

# ============================================================================
# PROMPT BUILDER
# ============================================================================

def build_challenge_prompt(
    challenge_type: str,
    difficulty: str,
    context: Dict[str, Any] = None
) -> tuple[str, str]:
    """
    Build system and user prompts for challenge generation.
    
    Returns:
        tuple: (system_prompt, user_prompt)
    """
    context = context or {}
    
    if challenge_type == "phishing":
        system_prompt = PHISHING_SYSTEM_PROMPT
        user_prompt = get_phishing_prompt(
            difficulty,
            context.get("context", "corporate")
        )
    
    elif challenge_type == "anomaly":
        system_prompt = ANOMALY_SYSTEM_PROMPT
        user_prompt = get_anomaly_prompt(
            difficulty,
            context.get("traffic_type", "mixed")
        )
    
    elif challenge_type == "password":
        system_prompt = PASSWORD_SYSTEM_PROMPT
        user_prompt = get_password_prompt(difficulty)
    
    elif challenge_type == "social-engineering":
        system_prompt = SOCIAL_ENG_SYSTEM_PROMPT
        user_prompt = get_social_eng_prompt(
            difficulty,
            context.get("technique", "mixed")
        )
    
    else:
        raise ValueError(f"Unknown challenge type: {challenge_type}")
    
    return system_prompt, user_prompt
