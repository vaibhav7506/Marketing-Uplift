from fastapi import APIRouter, HTTPException
from app.services.data_gen import generate_marketing_data
from app.services.causal_lib import CausalEngine

router = APIRouter()
engine = CausalEngine()

@router.get("/simulate")
async def run_analysis(fb: float, google: float):
    try:
        df = generate_marketing_data()
        results = engine.estimate_uplift(df)
        
        # Business logic: Calculate projected revenue based on causal lift
        total_spend = fb + google
        projected_rev = total_spend * (1 + results['uplift'])
        
        return {
            "uplift": round(results['uplift'] * 100, 2),
            "revenue": round(projected_rev, 2),
            "verification": results['refutation_status'],
            "confidence": round(results['confidence'], 2)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))