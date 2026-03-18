import pandas as pd
import io

class DataProcessor:
    @staticmethod
    def process_csv(contents: bytes):
        # Read bytes into a DataFrame
        df = pd.read_csv(io.BytesIO(contents))
        
        # Data Cleaning: Fill missing values with 0
        df = df.fillna(0)
        
        # Calculate key metrics if they don't exist
        if 'ROAS' not in df.columns and 'Spend' in df.columns and 'Revenue' in df.columns:
            df['ROAS'] = df['Revenue'] / df['Spend'].replace(0, 1)
            
        # Create a condensed summary for the LLM
        # We pick top/bottom performers to save tokens
        summary_stats = df.describe().to_string()
        
        # Sort by ROAS to find winners/losers
        top_performers = df.sort_values(by='ROAS', ascending=False).head(3).to_string()
        bottom_performers = df.sort_values(by='ROAS', ascending=True).head(3).to_string()
        
        return {
            "full_summary": f"STATS:\n{summary_stats}\n\nTOP CAMPAIGNS:\n{top_performers}\n\nWORST CAMPAIGNS:\n{bottom_performers}",
            "raw_data": df.to_dict(orient="records")
        }