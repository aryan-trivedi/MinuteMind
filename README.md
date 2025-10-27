🧠 Meeting Summarizer  |   💡 “Turn every meeting into clear, actionable outcomes — powered by Deepgram and Gemini.”


🚀 Objective
The Meeting Summarizer is an AI-powered tool that transcribes meeting audio, extracts insights, and generates action-oriented summaries using Deepgram ASR and Google Gemini LLM.
It streamlines post-meeting documentation — saving time and improving team productivity.

🎯 Features

✅ Automatic Transcription with Deepgram:
Uploads audio to AWS S3 → Sends link to Deepgram → Generates highly accurate text transcript.

✅ AI-Powered Summarization with Google Gemini:
Summarizes meeting content into clear key points, decisions, and action items.  

✅ Cloud Storage (AWS S3):
Ensures reliable and scalable audio file management.

✅ Python Backend (FastAPI/Flask):
Handles uploads, API calls, and orchestrates ASR + LLM operations.

✅ Optional Frontend (React):
Provides a simple interface to upload audio and view results.

🧩 System Architecture


<img width="443" height="797" alt="image" src="https://github.com/user-attachments/assets/a679ad2b-de9e-47f3-8525-4f04aee3b3bc" />



Workflow Summary

User uploads .mp3 or .wav file via frontend.

File is uploaded to AWS S3 (storage bucket).

The S3 URL is sent to Deepgram API for transcription.

The transcript text is then processed by Google Gemini LLM.

Gemini outputs:

Meeting Summary

Key Points / Highlights

Action Items / End Results

The backend returns structured results to the frontend for display or download.

⚙️ Tech Stack
Component	Technology
Frontend (optional)	React.js / Tailwind CSS
Backend	Python (FastAPI / Flask)
Speech-to-Text (ASR)	Deepgram API
Summarization (LLM)	Google Gemini
Storage	AWS S3
Database (optional)	SQLite / PostgreSQL
Hosting (optional)	AWS EC2 / Render / Vercel
🧠 LLM Prompt Example (Gemini)

Used for generating structured meeting summaries:

Summarize this meeting transcript into:
1. A concise summary (2-3 paragraphs)
2. Key discussion points and decisions
3. Action items with responsible persons (if mentioned)
4. Final outcomes or next steps

Example Output
📝 Summary:
- The team finalized the feature set for the next sprint.
- Budget allocation for marketing was discussed and approved.

📌 Key Points:
- New login flow to be implemented by backend team.
- QA testing cycle to start on Monday.
- Marketing team will handle pre-launch ads.

✅ Action Items:
- [Aarav] Integrate authentication API by Oct 22.
- [Priya] Prepare marketing campaign brief by Oct 24.
- [Team] Share updated project plan in next meeting.

🎯 End Results:
- Sprint scope and marketing strategy finalized.

🔧 Setup Instructions
1️⃣ Clone the Repository
git clone https://github.com/<your-username>/meeting-summarizer.git
cd meeting-summarizer

2️⃣ Create Virtual Environment
python -m venv venv
source venv/bin/activate  # for Linux/Mac
venv\Scripts\activate     # for Windows

3️⃣ Install Dependencies
pip install -r requirements.txt

4️⃣ Set Environment Variables

Create a .env file in the root directory:


DEEPGRAM_API_KEY=your_deepgram_api_key_here


GOOGLE_API_KEY=your_google_gemini_api_key_here


AWS_ACCESS_KEY_ID=your_aws_access_key_here


AWS_SECRET_ACCESS_KEY=your_aws_secret_key_here


AWS_S3_BUCKET=your_s3_bucket_name


AWS_S3_REGION=your_s3_region




5️⃣ Run the Application


python app.py


Access the backend locally at:


👉 http://127.0.0.1:5000

🧩 Example Workflow

Upload an audio file (.wav / .mp3) via UI or API endpoint.

File gets stored in AWS S3 and a public link is generated.

The Deepgram API converts the audio link into text.

The text transcript is sent to Google Gemini for summarization.

The Gemini model outputs:

Summary

Key Discussion Points

Action Items

End Results / Decisions

The summarized output is returned as JSON or rendered in the UI.



🧮 Evaluation Criteria
Parameter	Description
Transcription Accuracy	Deepgram transcription clarity
Summary Quality	Gemini LLM summary coherence & structure
Prompt Effectiveness	Relevance of decisions and action items
Code Structure	Readable, modular, and maintainable backend
🧭 Future Enhancements

Speaker diarization (who said what)

Real-time meeting transcription

Slack / Teams integration for action item notifications

Meeting insights dashboard

Multi-language support

👨‍💻 Contributors
ARYAN TRIVEDI : DEVELOPER / PROJECT LEAD


This project is licensed under the MIT License — free for use and modification.

💡 “Turn every meeting into clear, actionable outcomes — powered by Deepgram and Gemini.”
