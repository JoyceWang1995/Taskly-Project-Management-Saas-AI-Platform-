# Taskly

Taskly is a project management interface built with **Vue 3, JavaScript, and Tailwind CSS**, with a **Python FastAPI** backend for AI chat. The AI assistant, Echo, uses OpenAI's `gpt-4o-mini` model to answer questions using task context supplied by the frontend.

## Technology Stack

| Area | Technology |
| :--- | :--- |
| Frontend framework | Vue 3 with Single-File Components and `<script setup>` |
| Languages | JavaScript, Python, HTML, and CSS |
| Styling | Tailwind CSS 3 and custom CSS |
| Routing | Vue Router 4 |
| Charts | Apache ECharts and Vue ECharts |
| Icons | Lucide Vue Next |
| Development and build tooling | Vite 7, PostCSS, and Autoprefixer |
| Backend | FastAPI and Uvicorn |
| AI integration | OpenAI Python SDK with `gpt-4o-mini` |
| Environment configuration | python-dotenv |

The frontend uses Vue, not React. GitHub may show **Vue** as the primary repository language because most frontend code is stored in `.vue` files, which combine templates, JavaScript, and optional CSS.

## Quick Start

### 1. Prerequisites

- Node.js **20.19+ on the 20.x release line, or 22.12+**, matching the bundled Vite package's engine requirement.
- Python with `pip`. Backend dependencies are not version-pinned; use a Python version supported by the packages installed from `backend/requirements.txt`.
- An OpenAI API key with access to `gpt-4o-mini` and sufficient API quota for live AI responses.

Run the commands below from the project root directory, which contains `package.json` and `backend/`.

### 2. Set Up the Backend

Install the Python dependencies, preferably in an activated virtual environment:

```sh
python -m pip install -r backend/requirements.txt
```

If your system uses `python3` instead of `python`, substitute it in the Python commands below as well.

Create or edit `backend/.env`:

```env
# Required: Your OpenAI API key
OPENAI_API_KEY=your-api-key-here

# Optional: Override this when using a compatible API proxy
OPENAI_BASE_URL=https://api.openai.com/v1
```

Keep your real API key private and out of version control.

Start the backend:

```sh
python -m uvicorn backend.main:app --reload --port 8000
```

The backend is available at `http://127.0.0.1:8000`. Its interactive API documentation is available at [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

The backend calls `load_dotenv()` to load environment configuration. Restart it after changing `backend/.env`; an existing environment variable can take precedence over the value in that file.

### 3. Set Up the Frontend

Keep the backend running. Open a second terminal in the project root directory and install the frontend dependencies:

```sh
npm install
```

Start the development server:

```sh
npm run dev
```

Open the local URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). If that port is occupied, Vite may choose another port.

During development, Vite forwards requests beginning with `/api` to `http://127.0.0.1:8000`, as configured in `vite.config.js`.

## AI Chat Behavior and Verification

The frontend sends a `POST /api/chat` request containing the user's message and current task context. The backend passes that context to `gpt-4o-mini` and returns a `response` field.

The frontend service is currently named `src/services/geminiService.js`, but it calls the FastAPI backend; the backend uses **OpenAI**, not Gemini.

To check the integration:

1. Start both the backend and frontend.
2. Open the chat interface and enter a message such as "Analyze the risks associated with the current tasks."
3. In your browser's developer tools, inspect the `/api/chat` request and response, and check the backend terminal for errors.
4. Confirm the response contains a model answer rather than an API error message or local demo reply.

**An Echo reply alone does not prove that live AI is working.** If the network request fails, returns an unsuccessful HTTP status, or has no usable `response` field, the frontend can display a locally generated demo response. The backend also returns some API errors inside a successful HTTP response, so check the response text as well as the status code.

The chat endpoint generates text. It does not itself create tasks, invite users, or persist changes, even if a demo reply suggests an action has occurred.

## Available Frontend Commands

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend into `dist/` |
| `npm run preview` | Preview the built frontend locally |

The configured API proxy is under Vite's development server settings. A production deployment needs routing or a reverse proxy that forwards `/api` requests to the FastAPI backend; the frontend build does not include the Python server.

## Troubleshooting

| Issue | What to Check |
| :--- | :--- |
| Vite fails because of the Node.js version | Use a Node.js version matching the prerequisite above. |
| Backend cannot start because the API key is missing | Set `OPENAI_API_KEY` in `backend/.env`, check for conflicting environment variables, and restart the backend. |
| Network errors or local demo replies | Confirm the backend is running on port 8000 and inspect `/api/chat` in the browser's Network panel. |
| Invalid API key / 401 error | Check the key and any custom base URL, then restart the backend. |
| Insufficient quota | Check the API account's quota and billing. |
| `/api/chat` returns 404 | Check the request path, Vite proxy configuration, and backend port. Restart Vite after configuration changes. |
| Model access error | Confirm the configured API endpoint and key support `gpt-4o-mini`. The model is set in `backend/main.py`. |
| API works in development but fails after deployment | Configure production routing for `/api` to reach the backend. |

## Project Structure

```text
taskly/
├── backend/
│   ├── main.py                 # FastAPI app and OpenAI chat endpoint
│   ├── .env                    # Local API configuration
│   └── requirements.txt        # Python dependencies
├── public/                     # Static images and fonts
├── src/
│   ├── assets/                 # Frontend assets
│   ├── components/             # Reusable Vue components, including AI chat
│   ├── router/
│   │   └── index.js            # Vue Router configuration
│   ├── services/
│   │   └── geminiService.js    # Backend chat client and local demo fallback
│   ├── views/                  # Task board, planning, revenue, and reports views
│   ├── App.vue                 # Root Vue component
│   ├── main.js                 # Vue application entry point
│   └── style.css               # Tailwind directives and custom styles
├── index.html                  # HTML entry point
├── package.json                # Frontend dependencies and scripts
├── package-lock.json           # Frontend dependency lockfile
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Tailwind theme and content configuration
├── vite.config.js              # Vue plugin and development API proxy
└── README.md
```
