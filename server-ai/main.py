from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from processor import DataProcessor
from agent import CampaignAgent
import json

app = FastAPI(title="Campaign Navigator AI")

# Standard CORS setup for 2026 React Apps
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize our Agent
agent = CampaignAgent()

@app.get("/")
async def health_check():
    return {"status": "online", "engine": "Gemini-1.5-Flash"}

@app.post("/analyze")
async def analyze_csv(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are allowed.")
    
    try:
        # 1. Read and Process Data
        contents = await file.read()
        processed_data = DataProcessor.process_csv(contents)
        
        # 2. Get AI Insights
        ai_response_json = agent.get_recommendations(processed_data["full_summary"])
        insights = json.loads(ai_response_json)
        
        # 3. Combine and Return
        return {
            "success": True,
            "filename": file.filename,
            "insights": insights,
            "data": processed_data["raw_data"]
        }
        
    except Exception as e:
        print(f"Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal AI Processing Error")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)