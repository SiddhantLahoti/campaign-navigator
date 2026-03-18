# Campaign Navigator AI: Precision Marketing Analytics Platform

Campaign Navigator AI is a sophisticated, AI-driven analytics platform engineered to transform raw marketing data into high-impact strategic insights. By leveraging the **Gemini 2.0 Flash** model and advanced data processing, the system provides automated analysis of campaign performance, identify budget inefficiencies, and generates executive-level strategy reports.

---

## 🛠️ Technical Architecture

### **AI-Enhanced Backend (FastAPI & Gemini)**
* **Engine**: **FastAPI** (Python) for high-performance, asynchronous API management.
* **Intelligence Layer**: Integrated with the **Google Generative AI (Gemini 2.0 Flash)** SDK to provide deep reasoning on marketing datasets.
* **Data Processing**: Utilizes **Pandas** for automated cleaning, ROAS (Return on Ad Spend) calculation, and dataset summarization.
* **Stateless Operations**: Designed for rapid CSV ingestion and real-time inference with standardized 2026-ready CORS configurations.

### **Strategic Frontend (React & Data Visualization)**
* **Framework**: **React** with a modular component architecture.
* **Communication**: **Axios-based** API integration for multipart/form-data CSV uploads.
* **Visual Intelligence**: Interactive performance reviews utilizing custom chart components to visualize ROI metrics.
* **UI/UX**: Styled with a focus on "executive readability," featuring Lucide-React iconography and smooth transition animations.

---

## 🌟 Strategic Features & Implementation

### **1. Automated Performance Auditing**
The platform features a specialized `DataProcessor` that ingests raw CSV files, fills missing values, and automatically calculates performance metrics like **ROAS**. It intelligently condenses massive datasets into statistical summaries, highlighting the top and bottom 3 performers to optimize LLM token usage and reasoning accuracy.

### **2. AI-Driven Strategic Insights**
The `CampaignAgent` translates complex data summaries into actionable business intelligence. The system specifically identifies:
* **Star Performer**: The campaign delivering the highest efficiency and ROI.
* **Money Pit**: Sub-optimal campaigns that are draining budget with low returns.
* **AI Strategy**: Precise budget allocation advice (e.g., "Shift 20% budget to Instagram to capitalize on 5.5x ROAS").

### **3. Executive Dashboard**
Designed for rapid decision-making, the dashboard provides a "Visual Performance Review" and an "Executive Summary" report. It uses a clean, modern aesthetic to present high-density information through specialized cards for performers and strategy.

---

## 📂 Project Directory Structure

```text
campaign-navigator/
├── server-ai/            # AI & Backend Services
│   ├── main.py           # FastAPI Application & API Endpoints
│   ├── agent.py          # Gemini AI Integration & Prompt Engineering
│   ├── processor.py      # Pandas Data Cleaning & Summarization
│   └── requirements.txt  # Python Dependencies
└── client/               # Frontend Application
    ├── src/
    │   ├── api.js        # API Communication Logic
    │   ├── pages/        # Dashboard & Strategic Views
    │   └── components/   # Visualization & UI Elements
    └── package.json      # React Dependencies
```

---

## 🚀 Deployment & Configuration

### **Backend (AI Server) Setup**
1.  **Install Dependencies**:
    ```bash
    cd server-ai && pip install -r requirements.txt
    ```
2.  **Environment Setup**: Create a `.env` file in `server-ai/`:
    ```env
    GEMINI_API_KEY=your_google_ai_studio_key
    ```
3.  **Start Engine**:
    ```bash
    python main.py
    ```

### **Frontend (Client) Setup**
1.  **Install Dependencies**:
    ```bash
    cd client && npm install
    ```
2.  **Launch Dashboard**:
    ```bash
    npm run dev
    ```

---

## 📈 Key API Specifications

| Method | Endpoint | Data Type | Description |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | JSON | API Health Check (Gemini Engine Status). |
| **POST** | `/analyze` | Multipart/CSV | Uploads CSV for cleaning and AI strategy generation. |

---

