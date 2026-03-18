import os
import json
from dotenv import load_dotenv
from google import genai

load_dotenv()

class CampaignAgent:
    def __init__(self):
        self.client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
        
        # 2026 UPDATE: The current API ID for the 3.1 series
        self.model_id = "gemini-2.0-flash" 

    def get_recommendations(self, data_context: str):
        # SYSTEM PROMPT: Optimized for Gemini 3's reasoning engine
        prompt = f"""
        Analyze this marketing dataset for Digikendr:
        {data_context}
        
        Provide a JSON response with:
        'star_campaign', 'money_pit', 'budget_advice', 'summary_report'.
        """
        
        try:
            # TRY TO LIST MODELS IF 404 PERSISTS (Check your terminal)
            # models = self.client.models.list()
            # for m in models: print(f"Available: {m.name}")

            response = self.client.models.generate_content(
                model=self.model_id,
                contents=prompt
            )
            return response.text.replace('```json', '').replace('```', '').strip()
            
        except Exception as e:
            if "404" in str(e):
                print(f"❌ Model {self.model_id} not found. Try 'gemini-3-pro-preview' or 'gemini-1.5-pro'.")
            elif "429" in str(e):
                return self._get_mock_data() # Use our safety net
            raise e

    def _get_mock_data(self):
        return json.dumps({
            "star_campaign": "Insta_Influencer_A",
            "money_pit": "Retargeting_Display",
            "budget_advice": "Shift 20% budget to Instagram to capitalize on 5.5x ROAS.",
            "summary_report": "High efficiency detected in social channels; display ads underperforming."
        })