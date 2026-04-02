from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List, Optional
import uuid
import time
import json
import asyncio

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AdGov AI Content Microservice")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

class CopyRequest(BaseModel):
    product: str
    tone: str
    platform: str
    word_limit: Optional[int] = 100

class SocialRequest(BaseModel):
    platform: str
    campaign_goal: str
    brand_voice: str

class HashtagRequest(BaseModel):
    content: str
    industry: str

@app.get("/health")
def health():
    return {"status": "healthy", "model": "gpt-4-turbo-simulated", "version": "1.0.0"}

@app.post("/generate/copy")
async def generate_copy(req: CopyRequest):
    request_id = str(uuid.uuid4())
    
    async def sse_stream():
        # Simulated LLM streaming response
        response_template = {
            "headline": f"Discover {req.product}: The {req.tone} Choice for {req.platform}",
            "body": f"Experience unparalleled performance and {req.tone} design. Our new {req.product} is built for seekers of quality.",
            "cta": f"Get {req.product} Now"
        }
        
        full_content = f"ID:{request_id} | {response_template['headline']} | {response_template['body']} | {response_template['cta']}"
        words = full_content.split()
        
        for i, word in enumerate(words):
            yield f"data: {json.dumps({'chunk': word, 'id': request_id})}\n\n"
            await asyncio.sleep(0.1)
        
        yield f"data: [DONE]\n\n"

    return StreamingResponse(sse_stream(), media_type="text/event-stream")

@app.post("/generate/social")
def generate_social(req: SocialRequest):
    request_id = str(uuid.uuid4())
    return {
        "request_id": request_id,
        "captions": [
            f"🚀 Transforming {req.campaign_goal} for the {req.brand_voice} audience on {req.platform}.",
            f"Innovation meets {req.brand_voice}. Join us on {req.platform}.",
            f"The future of {req.campaign_goal} is here. #Innovation",
            f"Ready for a {req.brand_voice} shift? Check out our {req.platform} strategy.",
            f"Your {req.campaign_goal} goals, our {req.brand_voice} solution."
        ]
    }

@app.post("/generate/brief")
def generate_brief(req: dict):
    import random
    client_name = req.get("clientName", "Digital Brand")
    objective = req.get("objective", "awareness")
    industry = req.get("industry", "Business")
    tone = req.get("tone", "professional")
    
    # Dynamic Logic based on Objective
    if objective == "awareness":
        channels = [
            {"name": "Social Media (Video)", "percentage": 60},
            {"name": "Display Ads", "percentage": 25},
            {"name": "Podcast Integrations", "percentage": 15}
        ]
    elif objective == "consideration":
        channels = [
            {"name": "Search (Google/Bing)", "percentage": 45},
            {"name": "Influencer Reviews", "percentage": 30},
            {"name": "Email Marketing", "percentage": 25}
        ]
    else: # conversion
        channels = [
            {"name": "Retargeting Ads", "percentage": 50},
            {"name": "Direct Search", "percentage": 30},
            {"name": "Affiliate Traffic", "percentage": 20}
        ]

    # Add small random variance to make it look "AI-Calculated"
    variance = random.randint(-5, 5)
    channels[0]["percentage"] += variance
    channels[1]["percentage"] -= variance

    return {
        "title": f"{client_name} - {objective.upper()} Campaign Strategy",
        "headlines": [
            f"Revolutionizing {industry}: The {client_name} Edge.",
            f"Why {client_name} is the choice for {req.get('targetAudience', 'the modern consumer')}.",
            f"Experience {tone} results with our {objective} focus."
        ],
        "toneGuide": f"A {tone} brand voice tailored for {objective}. Focusing on: {req.get('dos', 'clarity and impact')}.",
        "channels": channels,
        "visualDirection": f"A {req.get('imageryStyle', 'modern')} approach using {req.get('colorDirection', 'primary')} tones. Avoiding {req.get('donts', 'generic stock')}."
    }

@app.post("/generate/hashtags")
def generate_hashtags(req: HashtagRequest):
    return {
        "hashtags": [
            f"#{req.industry.replace(' ', '')}",
            "#MarketingAI",
            "#AdAgency2024",
            "#Innovation",
            "#DigitalGrowth",
            "#TechBrief",
            "#CreativeDirection",
            "#VisualStrategy",
            "#PerformanceAds",
            "#FutureOfAds"
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
