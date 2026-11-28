## 🚀 Quick Start

### 1. Prerequisites

Make sure the following are installed on your system:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [Python](https://www.python.org/) (version 3.8 or later)

### 2. Backend Setup

The backend handles AI chat requests.

#### A. Install Dependencies

Open a terminal, navigate to the project root directory, and run the following command to install the Python dependencies:

```powershell
pip install -r backend/requirements.txt
```

#### B. Configure the AI API

Create a file named `.env` in the `backend` directory (or edit the existing file) and enter your OpenAI API key:

**File path**: `backend/.env`

```env
# Required: Your OpenAI API key
OPENAI_API_KEY=sk-your-api-key-here...

# Optional: Change the Base URL if you are using a relay or proxy service
# Default: https://api.openai.com/v1
OPENAI_BASE_URL=https://api.openai.com/v1
```

> **Note**: Make sure your API account has sufficient credit and your API key has access to the `gpt-4o-mini` model.

#### C. Start the Backend

Run the following command from the project root directory:

```powershell
python -m uvicorn backend.main:app --reload --port 8000
```

When the terminal displays `Uvicorn running on http://0.0.0.0:8000`, the backend has started successfully.

---

### 3. Frontend Setup

The frontend communicates with the backend through a proxy.

#### A. Install Dependencies

Open a new terminal window (keep the backend terminal running) and navigate to the project root directory:

```powershell
npm install
```

#### B. Start the Frontend

Run the development server:

```powershell
npm run dev
```

You can now view the project at [http://localhost:5173](http://localhost:5173).

---

## 🤖 Verify the AI Feature

1. Make sure both the backend (`Port 8000`) and frontend (`Port 5173`) are running.
2. Find the blue **AI Chat Bar** at the bottom of the page.
3. Enter a test message (for example, "Analyze the risks associated with the current tasks").
4. If you receive a reply from "Echo", the AI API has been configured successfully.

---

## ❓ Troubleshooting

| Issue | Possible Cause | Solution |
| :--- | :--- | :--- |
| **Network Error** / Unable to connect | The backend is not running | Check that the backend terminal is still running and the server is listening on port 8000. |
| **401 Invalid API Key** | Incorrect API key | Check that the key in `backend/.env` is correct. |
| **Insufficient Quota** | Insufficient credit | Check your OpenAI account balance. |
| **404 Not Found** | The proxy is not working | Try restarting the frontend with `npm run dev`. |

---

## 📂 Project Structure

```
taskly/
├── src/                # Frontend Vue source code
├── backend/            # Backend Python source code
│   ├── main.py         # Main FastAPI application
│   ├── .env            # Configuration file (create/check manually)
│   └── requirements.txt
├── package.json        # Frontend dependency configuration
└── README.md           # This documentation file
```
