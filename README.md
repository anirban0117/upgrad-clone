# UpGrad Clone + Education Chatbot (React + Flask + Gemini)

This is a ready-to-run web app skeleton:
- **Frontend**: React (Vite) + TailwindCSS
- **Backend**: Flask with **Gemini** (free tier) and optional OpenAI fallback
- **Chatbot**: Domain-constrained to *education*

## Quick Start

### 1) Backend (Flask)
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
# source venv/bin/activate

pip install -r requirements.txt
copy .env.sample .env   # Windows
# cp .env.sample .env   # macOS/Linux

# Edit .env and paste your Gemini key from Google AI Studio
# GOOGLE_API_KEY=...

python app.py
```
Backend will run on `http://127.0.0.1:5001`.

### 2) Frontend (React + Vite)
```bash
cd ../frontend
npm install
npm run dev
```
Open the printed URL (usually `http://127.0.0.1:5173`).

### 3) Try the chatbot
Click **"Ask AI Advisor"** and ask questions like:
- "Create a 6-month path from support engineer to cloud engineer."
- "MBA vs PG in Data Science for product roles?"
- "Scholarship options for online masters?"

## Notes
- The chatbot is **constrained to education** (see system prompt in `backend/app.py`).
- Change provider to OpenAI by posting `{ provider: "openai" }` in request (UI defaults to Gemini).
- If you see CORS errors, ensure both frontend and backend run on `127.0.0.1` as in this template.
