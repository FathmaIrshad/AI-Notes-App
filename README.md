live Vercel URL= https://ai-notes-app-amber.vercel.app/login

# ✨ AI-Powered Full-Stack Notes App

A modern, full-stack MERN note-taking application enhanced with **Google Gemini AI** for automatic tag extraction and instant content summarization. Built with secure JWT authentication, password hashing, and a responsive Tailwind CSS interface.

🔗 **[Live Demo](#)** *(Add your Vercel/Netlify link here once deployed)*

---

## 📸 Screenshots & Demo

> *Tip: Replace these placeholders with actual screenshots or short screen-recording GIFs of your app.*

| Home Dashboard & Search | AI Auto-Tagging & Summarization |
| :---: | :---: |
| ![Dashboard Screenshot](./screenshots/dashboard.png) | ![AI Features GIF](./screenshots/ai-demo.gif) |

---

## 🚀 Key Features

### 🤖 AI Capabilities (Powered by Google Gemini)
* **AI Auto-Tagging (`/ai/generate-tags`):** Uses **Structured JSON Output (`responseSchema`)** with `gemini-3.5-flash-lite` to analyze note titles and content and automatically extract 3–5 relevant lowercase tags without duplicates.
* **One-Click Summarization (`/ai/summarize`):** Uses **System Instruction Prompting** to condense lengthy notes into 2–4 concise, readable bullet points.
* **Secure Backend Proxy:** All Gemini API calls run exclusively through authenticated Express endpoints, keeping API keys hidden from the client.

### 🔐 Authentication & Security
* **JWT Authentication:** Protected REST API routes using custom `Bearer` token verification middleware (`authenticateToken`) and Axios request interceptors.
* **Password Hashing:** User credentials are salted and hashed with `bcrypt` prior to MongoDB storage.
* **Single-Use Password Reset Flow:** Forgot/Reset password workflow using time-limited (15-minute), single-use JWT reset links invalidated automatically upon password change.
* **User-Scoped Data Isolation:** Every database query filters by `userId: req.user._id`, ensuring users can only view, edit, pin, or delete their own notes.

### 📝 Core Productivity UX
* **Full CRUD & Pinning:** Create, edit, delete, and pin important notes to the top of the grid.
* **Instant Live Search:** Zero-latency client-side filtering across note titles and content.
* **Responsive Design & Feedback:** Mobile-friendly modal workflows, custom toast notifications, and contextual empty states.

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite, React Router DOM, Tailwind CSS, Axios, React Modal, React Icons
* **Backend:** Node.js, Express.js, Mongoose, JSON Web Token (`jsonwebtoken`), `bcrypt`, `dotenv`
* **Database:** MongoDB Atlas
* **AI Integration:** Google GenAI SDK (`@google/genai` — `gemini-3.5-flash-lite`)

---

## 📂 Project Structure

```text
NOTES-APP/
├── backend/
│   ├── models/
│   │   ├── note.model.js       # Mongoose schema for notes & user references
│   │   └── user.model.js       # Mongoose schema for users
│   ├── index.js                # Express server, auth routes, CRUD & Gemini AI endpoints
│   ├── utilities.js            # JWT authentication middleware
│   └── .env                    # Environment variables (ignored by Git)
└── frontend/
    └── notes-app/
        └── src/
            ├── components/     # Navbar, NoteCard, SearchInput, TagInput, Toast, EmptyCard
            ├── pages/          # Home, Login, SignUp, ForgotPassword, ResetPassword
            └── utils/          # Axios instance with token interceptor & helpers
```

---

## ⚙️ Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com
cd NOTES-APP
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory:
```env
MONGODB_URI=your_mongodb_atlas_connection_string
ACCESS_TOKEN=your_jwt_secret_key
GEMINI_API_KEY=your_google_ai_studio_api_key
```

Start the backend server:
```bash
npm start
```
*(Runs on `http://localhost:8000`)*

### 3. Frontend Setup
Open a new terminal window:
```bash
cd frontend/notes-app
npm install
npm run dev
```
*(Runs on `http://localhost:5173`)*

---

## 🔌 API Endpoints

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/create-account` | No | Register a new user with `bcrypt` hashing |
| `POST` | `/login` | No | Authenticate user and issue 30-day JWT |
| `POST` | `/forgot-password` | No | Generate a 15-minute password reset link |
| `POST` | `/reset-password/:userId/:token` | No | Verify reset token and update password |
| `GET` | `/get-user` | Yes | Fetch logged-in user profile |
| `GET` | `/get-all-notes` | Yes | Retrieve user's notes (pinned first) |
| `POST` | `/add-note` | Yes | Create a new note |
| `PUT` | `/edit-note/:noteId` | Yes | Update note title, content, or tags |
| `PUT` | `/update-note-pinned/:noteId` | Yes | Toggle note pin status |
| `DELETE` | `/delete-note/:noteId` | Yes | Delete a note |
| `POST` | `/ai/generate-tags` | Yes | Generate structured JSON tags via Gemini |
| `POST` | `/ai/summarize` | Yes | Summarize note content via Gemini |

---

## 🔮 Future Improvements
* Semantic search using MongoDB Atlas Vector Search and text embeddings
* Tag-based filtering pills on the dashboard
* Automated email delivery for password resets via Nodemailer
