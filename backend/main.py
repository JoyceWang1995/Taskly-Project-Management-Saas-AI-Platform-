from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import os
from openai import OpenAI
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI()

# Get configuration from environment
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_BASE_URL = os.getenv("OPENAI_BASE_URL", "https://api.openai.com/v1")

if not OPENAI_API_KEY:
    print("Warning: OPENAI_API_KEY not found in environment variables.")

client = OpenAI(
    api_key=OPENAI_API_KEY,
    base_url=OPENAI_BASE_URL
)

class Task(BaseModel):
    id: str
    title: str
    status: str
    assignee: dict
    dueDate: str
    priority: str
    type: Optional[str] = None

class ChatRequest(BaseModel):
    message: str
    tasks: List[Task]

@app.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        # Check if key is present
        if not OPENAI_API_KEY or "PLACEHOLDER" in OPENAI_API_KEY:
             return {"response": "System Error: OpenAI API Key is missing or invalid in backend/.env configuration."}

        # Summarize context for the AI
        task_summary = "\n".join([
            f"- {t.title} ({t.status}): Assigned to {t.assignee.get('name', 'Unknown')}. Due {t.dueDate}. Priority: {t.priority}. Type: {t.type or 'N/A'}."
            for t in request.tasks
        ])

        today = datetime.now().strftime("%A, %B %d, %Y")

        system_instruction = f"""You are "Echo", an elite AI Project Manager for the app "Taskly".
    
        Today is {today}.
        
        Current Project Landscape:
        {task_summary}
        
        Your Mission:
        - Provide high-level strategic insights on workload and deadlines.
        - Identify risks (e.g., high priority tasks due soon).
        - Be concise, sophisticated, and encouraging.
        - If the user asks to do something (create task/invite), guide them or confirm the action if it just happened.
        - Format your response clearly. Use bullet points for lists.
        
        Tone: Professional, efficient, slightly futuristic."""

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": system_instruction},
                {"role": "user", "content": request.message}
            ],
            temperature=0.7,
            max_tokens=350
        )

        return {"response": response.choices[0].message.content}

    except Exception as e:
        error_msg = str(e)
        print(f"Error: {error_msg}")
        
        if "insufficient_quota" in error_msg:
            return {"response": f"AI Error: Insufficient Quota. Please check your OpenAI plan or API key credits.\n\n(Error: {error_msg})"}
        
        if "401" in error_msg or "invalid_api_key" in error_msg:
             return {"response": f"AI Error: Invalid API Key. Please update backend/.env.\n\n(Error: {error_msg})"}

        return {"response": f"System Error: {error_msg}"}

if __name__ == "__main__":
    print("DEBUG: Starting backend...")
    try:
        import uvicorn
        print("DEBUG: Uvicorn imported. Running app...")
        uvicorn.run(app, host="0.0.0.0", port=8000)
    except Exception as e:
        print(f"ERROR: Failed to start: {e}")
    input("Press Enter to exit...")
