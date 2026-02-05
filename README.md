
# 📘 NoteMark

NoteMark is a **modern, full-stack Next.js (App Router)** application designed to be the ultimate digital brain for developers. It seamlessly manages **personal notes and bookmarks**, powered by intelligent AI assistance.

The project is built as a **single Next.js codebase** where both **frontend and backend APIs** live together, following modern production-grade architecture.

---

## 🚀 Live Purpose

This project demonstrates:
- Full-stack development using **Next.js 16 (App Router)**
- **AI Integration** using Groq's high-speed API (LLaMA 3)
- Modern UI with **3D elements (Three.js)** and **Framer Motion** animations
- REST-like API design using **Next.js Route Handlers**
- Real-world features: Authentication, Search, Pagination, and Dynamic Metadata

---

## 🎯 Key Features

### 🧠 AI-Powered Assistance
- **Chatbot Assistant**: Ask questions, get code snippets, or summarize ideas instantly.
- **Powered by Groq**: lighting-fast responses using LLaMA 3 models.
- **Context Aware**: Helper for your notes and ideas.

### 📝 Core Note Management
- **Rich Text / Markdown**: Create structured notes with code blocks.
- **Tag Organization**: Categorize with smart tags.
- **Drafts & Auto-save**: Never lose your thoughts.
- **Soft Delete**: Safety net with Trash & Restore functionality.

### 🔖 Smart Bookmarks
- **Auto-Fetch Metadata**: Paste a URL, and NoteMark grabs the title, description, and image.
- **Visual Grid**: Browse bookmarks visually.

### ⚡ Modern UX
- **3D Landing Page**: Interactive particle background using React Three Fiber.
- **Dark Mode**: Fully supported system-wide dark theme.
- **Responsive**: Mobile-first design using Tailwind CSS v4.

---

## 🧱 Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **3D Graphics**: React Three Fiber / Drei
- **Icons**: Lucide React

### Backend
- **API**: Next.js Route Handlers (`app/api`)
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT (JSON Web Tokens) with secure HTTP-only cookies

### AI & Utilities
- **AI Engine**: Groq API (LLaMA 3-8b)
- **Scraping**: Cheerio (for bookmark metadata)
- **Security**: bcryptjs (Password hashing)

---

## 🛠️ Installation & Setup Config

Follow these steps to get the project running locally.

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/notemark.git
cd notemark
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Environment Variables
Create a `.env.local` file in the root directory and add the following keys:

```env
# Database
MONGODB_URI=your_mongodb_connection_string

# Authentication
JWT_SECRET=your_super_secret_key_here

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

# AI Configuration (Groq)
GROQ_API_KEY=gsk_your_groq_api_key_here
```
> **Note:** Get your free Groq API key from [console.groq.com](https://console.groq.com/).

### 4️⃣ Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 📌 API Route Declarations

The backend is organized into standard RESTful endpoints located in `app/api`.

### 🤖 AI Chat
- `POST /api/ai/chat` - Interact with the AI assistant (Groq LLaMA 3).

### 📝 Notes
- `GET /api/notes` - Fetch all notes (supports search & filters).
- `POST /api/notes` - Create a new note.
- `GET /api/notes/:id` - Fetch a specific note.
- `PUT /api/notes/:id` - Update a note.
- `DELETE /api/notes/:id` - Soft delete a note.

### 🔖 Bookmarks
- `GET /api/bookmarks` - Fetch all bookmarks.
- `POST /api/bookmarks` - Create a bookmark (auto-fetches metadata).
- `DELETE /api/bookmarks/:id` - Delete a bookmark.

### 🔐 Authentication
- `POST /api/auth/register` - Create a new user account.
- `POST /api/auth/login` - Authenticate and receive JWT cookie.
- `POST /api/auth/logout` - Clear session.

---

## 🏗️ Project Structure

```
notemark/
├── app/                  # Next.js App Router
│   ├── api/              # Backend API Routes
│   ├── auth/             # Auth pages (Login/Register)
│   ├── notes/            # Note management pages
│   ├── bookmarks/        # Bookmark pages
│   ├── layout.js         # Root layout with Providers
│   └── page.js           # 3D Landing Page
├── components/           # React Components
│   ├── ai/               # AI Chatbot components
│   ├── common/           # Navbar, Footer, Loader
│   ├── home/             # Landing page visuals (Three.js)
│   └── notes/            # Note editors & cards
├── lib/                  # Utilities
│   ├── db.js             # MongoDB connection
│   └── models/           # Mongoose Schemas (User, Note, Bookmark)
├── hooks/                # Custom Hooks (useAuth, useDebounce)
└── public/               # Static Assets
```

---

## 👤 Author

**Amit Kumar**  
Full-Stack Developer | Next.js Enthusiast
