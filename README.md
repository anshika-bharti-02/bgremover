# 🎨 BGRemover — AI-Powered Background Remover (MERN Stack)

> Full-stack resume project · Remove backgrounds with AI · Built with MongoDB, Express, React, Node.js + Remove.bg API

---

## ✨ Features

- **JWT Authentication** — Register, login, protected routes
- **Image Upload** — Drag & drop or click, with size & type validation (JPG/PNG/WEBP, max 10MB)
- **AI Background Removal** — Powered by [Remove.bg](https://www.remove.bg/) API
- **Before/After Slider** — Interactive comparison of original vs. processed image
- **Download PNG** — Download transparent background result
- **Upload History** — Paginated list of all past uploads with thumbnails
- **User Dashboard** — Stats: total uploads, completed, failed, success rate
- **Profile Page** — Edit name, view account info & activity stats
- **Dark Mode** — System-aware + toggleable, persisted in localStorage
- **Responsive UI** — Works on mobile and desktop

---

## 🗂 Project Structure

```
bgremover/
├── backend/
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile
│   │   └── imageController.js     # Upload, remove bg, history, delete
│   ├── middleware/
│   │   ├── auth.js                # JWT protection middleware
│   │   └── upload.js              # Multer file upload config
│   ├── models/
│   │   ├── User.js                # User schema (bcrypt hashing)
│   │   └── Image.js               # Image schema with status tracking
│   ├── routes/
│   │   ├── auth.js                # /api/auth/*
│   │   └── images.js              # /api/images/*
│   ├── uploads/                   # Stored images (gitignored)
│   ├── server.js                  # Express app entry
│   ├── .env.example               # Environment variables template
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── context/
    │   │   ├── AuthContext.jsx    # Global auth state + axios config
    │   │   └── ThemeContext.jsx   # Dark mode toggle
    │   ├── pages/
    │   │   ├── LandingPage.jsx    # Public home
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   ├── Dashboard.jsx      # Stats + recent images
    │   │   ├── UploadPage.jsx     # Upload + before/after slider
    │   │   ├── HistoryPage.jsx    # Paginated history + delete
    │   │   └── ProfilePage.jsx    # Edit profile + stats
    │   ├── components/
    │   │   └── Layout.jsx         # Sidebar + mobile nav
    │   ├── App.js                 # Router + protected routes
    │   └── index.js
    ├── tailwind.config.js
    ├── .env.example
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- [Remove.bg API Key](https://www.remove.bg/api) (free tier: 50 API calls/month)

---

### 1. Clone & Setup

```bash
git clone <your-repo-url>
cd bgremover
```

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/bgremover
JWT_SECRET=change_this_to_a_long_random_string
REMOVEBG_API_KEY=your_removebg_api_key
BACKEND_URL=http://localhost:5000
```

Start the backend:
```bash
npm run dev     # development (nodemon)
npm start       # production
```

---

### 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:
```env
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Get current user |
| PUT | `/api/auth/profile` | Yes | Update name |

### Images
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/images/upload` | Yes | Upload + remove background |
| GET | `/api/images/history` | Yes | Get upload history (paginated) |
| GET | `/api/images/stats` | Yes | Get user stats |
| DELETE | `/api/images/:id` | Yes | Delete image |

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, React Router 6, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| File Upload | Multer |
| AI API | Remove.bg |
| HTTP Client | Axios |

---

## 📄 Resume Description

> **AI-Powered Background Remover** | MERN Stack  
> Developed a full-stack web application enabling users to remove image backgrounds using AI-based image processing APIs. Implemented secure authentication using JWT and MongoDB-based user management. Integrated Remove.bg API for real-time background removal. Built a responsive React frontend with drag-and-drop upload, interactive before/after comparison slider, paginated upload history, dark mode, and user dashboard with activity statistics.

---

## 📝 Notes

- Uploaded images are stored locally in `backend/uploads/`. For production, replace with **Cloudinary** or **AWS S3**.
- Remove.bg free tier gives 50 API calls/month. Check [pricing](https://www.remove.bg/pricing) for more.
- Add `uploads/` to `.gitignore` before pushing.

---
## 🌐 Live Demo

**Live App:** https://bgremover-7joadedyz-me122.vercel.app

**GitHub:** https://github.com/anshika-bharti-02/bgremover


## 🔮 Future Enhancements

- [ ] Cloudinary integration for cloud image storage
- [ ] Credit system with usage limits
- [ ] Admin dashboard
- [ ] Batch processing
- [ ] Social share button
