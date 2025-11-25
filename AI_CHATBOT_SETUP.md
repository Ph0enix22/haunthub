# 🤖 AI-Powered Chatbot Setup

The HauntHub ghost chatbot now uses **OpenAI GPT-4** for intelligent, conversational help!

## Features

✅ **Natural Language Understanding** - Ask questions in your own words
✅ **Context-Aware** - Knows which room you're in and your progress
✅ **Educational** - Explains security concepts clearly
✅ **Fallback System** - Works without AI using rule-based responses
✅ **Room-Specific Expertise** - Specialized knowledge for each challenge

## Setup Instructions

### 1. Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy your API key (starts with `sk-`)

### 2. Add API Key to .env

Add this line to your `.env` file in the root directory:

```bash
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 3. Install Dependencies

```bash
cd server
npm install
```

This installs the `openai` package.

### 4. Restart Server

```bash
npm run dev:server
```

## How It Works

### With AI (OpenAI API Key Configured)
- User asks a question
- Sent to OpenAI GPT-4o-mini with room context
- AI generates personalized, educational response
- Fast and natural conversations

### Without AI (No API Key)
- Falls back to rule-based responses
- Matches keywords and returns pre-written answers
- Still helpful but less flexible

## Cost

- **Model**: GPT-4o-mini (most affordable)
- **Cost**: ~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens
- **Typical chat**: ~$0.0001 per message (very cheap!)
- **Free tier**: $5 credit for new accounts

## Testing

1. Start the app
2. Enter any room
3. Click the floating ghost in bottom-right
4. Ask: "How do I solve this challenge?"
5. You should get an AI-powered response!

## Troubleshooting

### "AI chat is not configured"
- Add `OPENAI_API_KEY` to your `.env` file
- Restart the server

### "AI temporarily unavailable"
- Check your API key is valid
- Check you have credits in your OpenAI account
- Chatbot will fall back to rule-based responses

### Network errors
- Make sure server is running on port 3000
- Check CORS settings if using different ports

## Room-Specific AI Personalities

Each room has a specialized AI expert:

- **Mansion**: Friendly ghost guide
- **Phishing**: Cybersecurity expert on email threats
- **Password**: Password security specialist
- **Network**: Network security analyst
- **Malware**: Malware analysis expert
- **Crypto**: Cryptography expert
- **Web Security**: Web vulnerability specialist
- **API Security**: API security expert
- **Terminal**: Linux command expert
- **Social Engineering**: Social engineering specialist
- **Red Team**: Offensive/defensive security expert
- **Wireless**: Wireless security expert

## Example Conversations

**User**: "I'm stuck on this phishing email, how do I know if it's fake?"

**AI**: "Look for these red flags: Check if the sender's email domain matches the company (not gmail/yahoo), hover over links to see if URLs match what they claim, watch for urgent language like 'act now!', and check for spelling errors. What specific part of the email seems suspicious to you?"

**User**: "What's a strong password?"

**AI**: "A strong password needs 12+ characters mixing uppercase, lowercase, numbers, and symbols. Avoid dictionary words and personal info. Try a passphrase like 'Coffee!Mug$Blue7Sky' - easy to remember, hard to crack. Length is more important than complexity!"

## Disabling AI

To use only rule-based responses:
1. Remove `OPENAI_API_KEY` from `.env`
2. Or comment it out: `# OPENAI_API_KEY=...`
3. Restart server

The chatbot will automatically fall back to keyword matching.

## Security Notes

- API key is stored server-side only (never exposed to client)
- Rate limiting prevents abuse
- User messages are not stored permanently
- OpenAI's data usage policy applies

---

**Enjoy your AI-powered ghost guide! 👻🤖**
