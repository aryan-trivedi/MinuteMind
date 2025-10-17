🧠 Meeting Summarizer
🚀 Objective

The Meeting Summarizer is an AI-powered tool that transcribes meeting audio recordings, extracts key insights, and generates structured summaries with action items — helping teams save time and stay organized after discussions.

🎯 Features

✅ Automatic Speech Recognition (ASR): Converts meeting audio into accurate text using advanced APIs.
✅ LLM-Powered Summarization: Generates concise summaries, highlights key decisions, and extracts actionable tasks.
✅ Action Item Extraction: Clearly identifies “who needs to do what” post-meeting.
✅ Optional Frontend: Simple web interface to upload audio files and view transcriptions & summaries.
✅ Backend Data Management: Stores transcripts and results for future reference or analytics.

🧩 System Architecture
                    ┌─────────────────────────────┐
                    │        Frontend (UI)        │
                    │  • Upload meeting audio     │
                    │  • View summary & actions   │
                    └────────────┬────────────────┘
                                 │
                                 ▼
                    ┌─────────────────────────────┐
                    │          Backend API         │
                    │  • Handles file uploads      │
                    │  • Manages DB storage        │
                    │  • Calls ASR + LLM APIs      │
                    └────────────┬────────────────┘
                                 │
                                 ▼ 
        ┌────────────────────────┴────────────────────────┐
        │                     Services                    │
        │  🎙️ Speech-to-Text  →   Deepgram API 
        │  🧠 LLM Summarizer   →  Google gemini       │
        └──────────────────────────────────────────────────┘

⚙️ Tech Stack
Component	Technology
Frontend (optional)	React.js / HTML / Tailwind CSS
Backend	Python (FastAPI / Flask)
Speech-to-Text (ASR)	Google Speech API / Azure Speech / OpenAI Whisper
Summarization (LLM)	OpenAI GPT / Azure OpenAI
Database	SQLite / PostgreSQL
Storage	Local / Cloud (Azure Blob, AWS S3)
🧠 LLM Prompt Example

Used for generating summaries and action points:

"Summarize this meeting transcript into:
1. Key decisions made
2. Discussion highlights
3. Action items (with assigned persons if mentioned)."


Example output:

📝 Summary:
- The product launch date finalized for 10th Nov.
- Marketing team will prepare a pre-launch campaign.

✅ Action Items:
- [John] Create product demo slides by Oct 20.
- [Sara] Coordinate with influencers for launch.

🔧 Setup Instructions
1. Clone the Repository
git clone https://github.com/<your-username>/meeting-summarizer.git
cd meeting-summarizer

2. Create Virtual Environment
python -m venv venv
source venv/bin/activate  # for Linux/Mac
venv\Scripts\activate     # for Windows

3. Install Dependencies
pip install -r requirements.txt

4. Set Environment Variables

Create a .env file in the root directory:

OPENAI_API_KEY=your_openai_key_here
GOOGLE_API_KEY=your_google_key_here
AZURE_SPEECH_KEY=your_azure_key_here

5. Run the Application
python app.py


Access at:
👉 http://127.0.0.1:5000

🧩 Example Workflow

Upload a .wav or .mp3 meeting recording.

The backend:

Sends audio to ASR API for transcription.

Passes transcript to LLM for summarization.

The LLM:

Extracts key decisions and action items.

User receives:

Full transcript

Short summary

Clear task list

📦 Folder Structure
meeting-summarizer/
├── app.py                  # Flask/FastAPI backend
├── frontend/               # React or HTML UI (optional)
├── models/                 # LLM & ASR service integrations
├── utils/                  # Helper functions
├── static/                 # Uploaded audio files
├── templates/              # Frontend templates (if Flask)
├── requirements.txt        # Dependencies
├── .env                    # API keys and configs
└── README.md               # Project documentation
