import random
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Causal AI Marketing API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/simulate")
async def simulate(fb: float, google: float):
    # Simulated Causal Calculation
    fb_contribution = (fb / 100000) * 1.1 
    google_contribution = (google / 100000) * 1.6
    
    uplift = round(2.8 + fb_contribution + google_contribution + random.uniform(-0.2, 0.2), 1)
    revenue = round((fb + google) * (1 + (uplift / 100)) * 1.12, 2)
    
    return {
        "uplift": max(0, uplift),
        "revenue": revenue,
        "confidence": round(random.uniform(0.9, 0.99), 2)
    }