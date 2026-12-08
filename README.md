# SpeakUp Academy

**Learn English. Speak Confidently. Grow Every Day.**

SpeakUp Academy is a bilingual (English + Telugu) English Learning Management Platform built with **React, Vite, Tailwind CSS, React Router, Lucide Icons, and Chart.js**, with a lightweight Node static server (`server.mjs`) for production hosting.

## Key Features

- **Public Landing Page (`/`)**: Hero showcase, learning categories, featured courses, FAQ accordion, contact section, and dark/light theme support.
- **Student Dashboard (`/dashboard`)**: Welcome summary, daily study goal, Chart.js weekly practice chart, learning streak, recommended lessons, and real-time progress tracking.
- **Daily English Challenge (`/daily-challenge`)**: 5 vocabulary words, 5 daily sentences, 1 grammar concept, 1 listening clip, 1 speaking activity, 1 writing prompt, and 1 mini quiz.
- **Spoken English Academy (`/spoken-english`)**: 10 practical conversation categories (Beginner to Advanced) with Telugu meanings, dialogues, and audio practice.
- **Grammar Academy (`/grammar`)**: 56 comprehensive lessons covering Foundations, All 12 English Tenses, Intermediate, Advanced Grammar, and Practical English — each with English & Telugu explanations, rules, `+ / - / ?` structures, 15 examples, common mistakes, practice exercises, bookmarks, and 10-question quizzes.
- **English to Telugu Learning (`/english-to-telugu`)**: Bilingual sentence library with English-letter Telugu pronunciation, search, practice mode, and MCQs.
- **Vocabulary Builder (`/vocabulary`)**: Categorized vocabulary with Telugu meanings, pronunciation, flashcards, search, and quizzes.
- **Voice & Pronunciation Lab (`/voice-practice`)**: English & Telugu TTS (`Male` / `Female` voice preference, `Slow` / `Normal` / `Fast` speeds, volume control) and Web Speech API speech-to-text recognition with word-by-word comparison.
- **Listening Practice Academy (`/listening`)**: Beginner, Intermediate, and Advanced audio lessons with adjustable playback speed, toggleable captions/transcript, Telugu meanings, and comprehension questions.
- **Reading Academy (`/reading`)**: Stories and articles across 3 levels with Read Aloud audio, Telugu explanations, key vocabulary extraction, and comprehension checks.
- **Writing Skills Studio (`/writing`)**: Sentence, paragraph, email, formal letter, resume, and daily journal exercises with rule-based capitalization/punctuation/spelling feedback, sample answers, and saved drafts.
- **Quiz & Exam Center (`/quiz-center`)**: Grammar, Vocabulary, Sentence, Listening, and Speaking tests with 10/20/50-question options and Telugu explanations.
- **Built-in Smart Tutor (`/ai-tutor`)**: Offline-ready bilingual tutor powered by the 56 grammar lessons, vocabulary bank, and rule-based sentence checker (no private API keys exposed in frontend code).
- **Student Profile & Settings (`/profile`)**: Profile & daily study target editor, voice/theme preferences, JSON progress backup export, and demo reset.
- **Admin Console (`/admin`)**: Role-protected content management (`role === 'admin'`) for adding/publishing custom items and viewing demo accounts.

## Technology Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS 4, React Router 7, Chart.js (`react-chartjs-2`), Lucide React
- **Browser APIs**: Web Speech API (`SpeechSynthesis` & `SpeechRecognition` / `webkitSpeechRecognition`), `localStorage` / `sessionStorage`
- **Production Server**: Node.js (`server.mjs`) with SPA fallback; `netlify.toml` and `render.yaml` included

## Architecture

```text
SPEAKUP ACADEMY/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI, layout, and grammar components
│   │   ├── context/        # AuthContext, ProgressContext, ThemeContext
│   │   ├── data/           # 56 grammar lessons, spoken, vocab, listening, reading, writing data
│   │   ├── hooks/          # useSpeech (TTS, STT, voice gender/speed/volume settings)
│   │   ├── layouts/        # PublicLayout & DashboardLayout (responsive sidebar)
│   │   └── pages/          # All route pages
│   └── vite.config.js
├── netlify.toml            # Netlify build & SPA redirect rules
├── render.yaml             # Render Node web service config
└── server.mjs              # Production static server with SPA fallback
```

## Run Locally

```bash
cd frontend
npm install
npm run dev
```

*(In Windows PowerShell, use `npm.cmd install` and `npm.cmd run dev` if script execution policy restricts `npm.ps1`.)*

## Production Build & Start

```bash
npm run build
npm start
```

## Known Limitations & Roadmap

- **Demo Persistence**: Authentication and student progress currently use browser `localStorage` / `sessionStorage` (`Demo Mode`). A backend database (e.g., PostgreSQL/MongoDB) and hashed JWT/session auth are recommended before multi-device production launch.
- **Browser Voice Availability**: Native Telugu (`te-IN`) and specific Male/Female voices depend on the user's OS and browser; phonetic Indian-English and pitch adjustments are provided as automatic fallbacks.
- **Speech Recognition**: `SpeechRecognition` / `webkitSpeechRecognition` is supported primarily in Chrome and Edge; unsupported browsers fall back to listening + self-practice mode.
