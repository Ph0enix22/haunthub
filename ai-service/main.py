"""
HauntHub AI Service - FastAPI Microservice
===========================================
Handles AI-powered challenge generation using OpenAI/Anthropic APIs.
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
from typing import Optional, Dict, Any, List
import os
import json
import logging
from datetime import datetime
import httpx

from prompts import (
    build_challenge_prompt,
    sanitize_user_input,
    DifficultyLevel
)

# ============================================================================
# CONFIGURATION
# ============================================================================

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="HauntHub AI Service",
    description="AI-powered cybersecurity challenge generation",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://localhost:3001").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API Keys
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY")
AI_PROVIDER = os.getenv("AI_PROVIDER", "openai")  # openai or anthropic

if not OPENAI_API_KEY and not ANTHROPIC_API_KEY:
    logger.warning("No AI API keys configured. Service will run in mock mode.")

# ============================================================================
# REQUEST/RESPONSE MODELS
# ============================================================================

class PhishingRequest(BaseModel):
    difficulty: DifficultyLevel
    context: str = Field(default="corporate", description="Email context theme")
    
    @validator('context')
    def sanitize_context(cls, v):
        return sanitize_user_input(v)

class AnomalyRequest(BaseModel):
    difficulty: DifficultyLevel
    traffic_type: str = Field(default="mixed", description="Type of network traffic")
    
    @validator('traffic_type')
    def sanitize_traffic_type(cls, v):
        return sanitize_user_input(v)

class PasswordRequest(BaseModel):
    difficulty: DifficultyLevel

class SocialEngRequest(BaseModel):
    difficulty: DifficultyLevel
    technique: str = Field(default="mixed", description="Social engineering technique")
    
    @validator('technique')
    def sanitize_technique(cls, v):
        return sanitize_user_input(v)

class NetworkAnalysisRequest(BaseModel):
    traffic: List[Dict[str, Any]]
    
    class Config:
        schema_extra = {
            "example": {
                "traffic": [
                    {
                        "timestamp": 1234567890,
                        "sourceIP": "192.168.1.100",
                        "destIP": "10.0.0.50",
                        "protocol": "TCP",
                        "port": 443,
                        "bytes": 1024
                    }
                ]
            }
        }

class AIResponse(BaseModel):
    success: bool
    data: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
    generated_at: datetime = Field(default_factory=datetime.utcnow)
    provider: str = Field(default=AI_PROVIDER)

# ============================================================================
# AI PROVIDER CLIENTS
# ============================================================================

async def call_openai(system_prompt: str, user_prompt: str) -> Dict[str, Any]:
    """Call OpenAI API with prompts."""
    
    if not OPENAI_API_KEY:
        raise HTTPException(status_code=503, detail="OpenAI API key not configured")
    
    url = "https://api.openai.com/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {OPENAI_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": "gpt-4-turbo-preview",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        "temperature": 0.8,
        "response_format": {"type": "json_object"}
    }
    
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            
            result = response.json()
            content = result["choices"][0]["message"]["content"]
            
            return json.loads(content)
        
        except httpx.HTTPStatusError as e:
            logger.error(f"OpenAI API error: {e.response.text}")
            raise HTTPException(status_code=502, detail=f"OpenAI API error: {e.response.status_code}")
        
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse OpenAI response: {e}")
            raise HTTPException(status_code=500, detail="Invalid JSON response from AI")
        
        except Exception as e:
            logger.error(f"Unexpected error calling OpenAI: {e}")
            raise HTTPException(status_code=500, detail="AI service error")

async def call_anthropic(system_prompt: str, user_prompt: str) -> Dict[str, Any]:
    """Call Anthropic Claude API with prompts."""
    
    if not ANTHROPIC_API_KEY:
        raise HTTPException(status_code=503, detail="Anthropic API key not configured")
    
    url = "https://api.anthropic.com/v1/messages"
    headers = {
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": "claude-3-sonnet-20240229",
        "max_tokens": 2048,
        "system": system_prompt,
        "messages": [
            {"role": "user", "content": user_prompt}
        ],
        "temperature": 0.8
    }
    
    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            response = await client.post(url, headers=headers, json=payload)
            response.raise_for_status()
            
            result = response.json()
            content = result["content"][0]["text"]
            
            # Claude doesn't guarantee JSON, so we need to extract it
            if "```json" in content:
                content = content.split("```json")[1].split("```")[0].strip()
            
            return json.loads(content)
        
        except httpx.HTTPStatusError as e:
            logger.error(f"Anthropic API error: {e.response.text}")
            raise HTTPException(status_code=502, detail=f"Anthropic API error: {e.response.status_code}")
        
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse Anthropic response: {e}")
            raise HTTPException(status_code=500, detail="Invalid JSON response from AI")
        
        except Exception as e:
            logger.error(f"Unexpected error calling Anthropic: {e}")
            raise HTTPException(status_code=500, detail="AI service error")

async def call_ai_provider(system_prompt: str, user_prompt: str) -> Dict[str, Any]:
    """Route to appropriate AI provider."""
    
    if AI_PROVIDER == "anthropic":
        return await call_anthropic(system_prompt, user_prompt)
    else:
        return await call_openai(system_prompt, user_prompt)

# ============================================================================
# ENDPOINTS
# ============================================================================

@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "service": "HauntHub AI Service",
        "status": "operational",
        "provider": AI_PROVIDER,
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    """Detailed health check."""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "ai_provider": AI_PROVIDER,
        "api_key_configured": bool(OPENAI_API_KEY or ANTHROPIC_API_KEY)
    }

@app.post("/generate-phishing", response_model=AIResponse)
async def generate_phishing(request: PhishingRequest):
    """
    Generate a realistic phishing email with Halloween theme.
    
    This is where the "Wow" factor happens - context-aware AI generation.
    """
    
    try:
        logger.info(f"Generating phishing email: difficulty={request.difficulty}, context={request.context}")
        
        system_prompt, user_prompt = build_challenge_prompt(
            "phishing",
            request.difficulty,
            {"context": request.context}
        )
        
        result = await call_ai_provider(system_prompt, user_prompt)
        
        logger.info(f"Successfully generated phishing email")
        
        return AIResponse(
            success=True,
            data=result,
            provider=AI_PROVIDER
        )
    
    except HTTPException:
        raise
    
    except Exception as e:
        logger.error(f"Error generating phishing email: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-anomaly", response_model=AIResponse)
async def generate_anomaly(request: AnomalyRequest):
    """
    Generate network traffic with hidden anomalies (ghost patterns).
    """
    
    try:
        logger.info(f"Generating network anomaly: difficulty={request.difficulty}")
        
        system_prompt, user_prompt = build_challenge_prompt(
            "anomaly",
            request.difficulty,
            {"traffic_type": request.traffic_type}
        )
        
        result = await call_ai_provider(system_prompt, user_prompt)
        
        logger.info(f"Successfully generated network anomaly")
        
        return AIResponse(
            success=True,
            data=result,
            provider=AI_PROVIDER
        )
    
    except HTTPException:
        raise
    
    except Exception as e:
        logger.error(f"Error generating anomaly: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-password", response_model=AIResponse)
async def generate_password(request: PasswordRequest):
    """
    Generate a password cracking challenge with Halloween-themed passwords.
    """
    
    try:
        logger.info(f"Generating password challenge: difficulty={request.difficulty}")
        
        system_prompt, user_prompt = build_challenge_prompt(
            "password",
            request.difficulty
        )
        
        result = await call_ai_provider(system_prompt, user_prompt)
        
        logger.info(f"Successfully generated password challenge")
        
        return AIResponse(
            success=True,
            data=result,
            provider=AI_PROVIDER
        )
    
    except HTTPException:
        raise
    
    except Exception as e:
        logger.error(f"Error generating password challenge: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate-social-eng", response_model=AIResponse)
async def generate_social_eng(request: SocialEngRequest):
    """
    Generate a social engineering scenario with conversation flow.
    """
    
    try:
        logger.info(f"Generating social engineering scenario: difficulty={request.difficulty}")
        
        system_prompt, user_prompt = build_challenge_prompt(
            "social-engineering",
            request.difficulty,
            {"technique": request.technique}
        )
        
        result = await call_ai_provider(system_prompt, user_prompt)
        
        logger.info(f"Successfully generated social engineering scenario")
        
        return AIResponse(
            success=True,
            data=result,
            provider=AI_PROVIDER
        )
    
    except HTTPException:
        raise
    
    except Exception as e:
        logger.error(f"Error generating social engineering scenario: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/analyze-network", response_model=AIResponse)
async def analyze_network(request: NetworkAnalysisRequest):
    """
    Analyze network traffic for anomalies using AI pattern recognition.
    """
    
    try:
        logger.info(f"Analyzing network traffic: {len(request.traffic)} packets")
        
        # Build analysis prompt
        system_prompt = """You are a network security analyst AI. Analyze the provided network traffic and identify anomalies.
        
        Look for:
        - Port scanning patterns
        - DDoS indicators
        - Data exfiltration
        - Lateral movement
        - C2 beaconing
        - DNS tunneling
        
        Output JSON with detected anomalies and confidence scores."""
        
        user_prompt = f"Analyze this network traffic:\n\n{json.dumps(request.traffic, indent=2)}"
        
        result = await call_ai_provider(system_prompt, user_prompt)
        
        logger.info(f"Successfully analyzed network traffic")
        
        return AIResponse(
            success=True,
            data=result,
            provider=AI_PROVIDER
        )
    
    except HTTPException:
        raise
    
    except Exception as e:
        logger.error(f"Error analyzing network: {e}")
        raise HTTPException(status_code=500, detail=str(e))

# ============================================================================
# ERROR HANDLERS
# ============================================================================

@app.exception_handler(ValueError)
async def value_error_handler(request, exc):
    """Handle validation errors."""
    return AIResponse(
        success=False,
        error=str(exc)
    )

# ============================================================================
# STARTUP/SHUTDOWN
# ============================================================================

@app.on_event("startup")
async def startup_event():
    """Log startup information."""
    logger.info("=" * 60)
    logger.info("HauntHub AI Service Starting")
    logger.info(f"AI Provider: {AI_PROVIDER}")
    logger.info(f"API Key Configured: {bool(OPENAI_API_KEY or ANTHROPIC_API_KEY)}")
    logger.info("=" * 60)

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown."""
    logger.info("HauntHub AI Service Shutting Down")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
