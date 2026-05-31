# Vijay Malviya - Full-Stack Modern Portfolio Website

A premium, highly-responsive full-stack portfolio website tailored for **Vijay Malviya (Gas Industry Professional & Field Operations Supervisor)**. 

Featuring a modern dark-theme first design, micro-animations, glassmorphic UI elements, custom dark/light theme switching, a secure Admin Dashboard CMS (to manage projects, blogs, and contact inbox messages), automated GDPR-compliant Visitor Analytics tracking, and an OpenAI-powered conversational AI Assistant chatbot (with smart local fallbacks).

---

## 🚀 Tech Stack

### Frontend (`/client`)
- **Core**: React.js (Vite compiler)
- **Styling**: Tailwind CSS v3 (Custom HSL theme colors, glassmorphic filters, and borders)
- **Animations**: Framer Motion (slideups, spring widgets, pulse lights)
- **Icons & UX**: Lucide React + Canvas Confetti (celebration effects)
- **Routing**: React Router DOM (Dynamic Blogs and Protected Admin Gateways)

### Backend (`/server`)
- **Server**: Node.js + Express.js
- **Database**: MongoDB + Mongoose (5 fully structured models)
- **Security**: Helmet (secure HTTP headers) + CORS (cross-origin mapping) + Express Rate Limit
- **Auth**: JSON Web Tokens (JWT) + bcryptjs password hashing
- **Integration**: OpenAI API (conversational GPT-3.5 assistant)

---

## 📂 Folder Structure

```
portfolio-website/
├── client/                     # React Frontend
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/         # Navbar, Hero, About, Projects, Blog, Contact, Login, Dashboard, Chatbot
│   │   ├── context/            # Global Theme (Dark/Light) and Auth (JWT/Demo) providers
│   │   ├── App.jsx             # Main Router and Analytics Hit Tracker middleware
│   │   ├── index.css           # Tailwind custom imports and glassmorphic helpers
│   │   └── main.jsx            # Entry point
│   ├── tailwind.config.js      # Custom styles configurations
│   ├── postcss.config.js       # Autoprefixer
│   └── package.json
│
├── server/                     # Node.js Express Backend
│   ├── config/                 # MongoDB database link setup
│   ├── middleware/             # Secure JWT auth gate interceptors
│   ├── models/                 # Mongoose Schemas (User, Project, Blog, Message, Analytics)
│   ├── routes/                 # Routing endpoints (Auth, Projects, Blogs, Contacts, Analytics, Chat)
│   ├── scripts/                # Database seeder scripts
│   ├── .env                    # Local environment variables
│   ├── .env.example            # Environment variables template
│   └── package.json
│
└── README.md                   # Setup and Deployment manual
```

---

## ⚙️ Environment Configuration

Navigate to the `server/` directory and check the active `.env` file. You can configure:

```env
PORT=5000
NODE_ENV=development

# Database connection link (Local or MongoDB Atlas)
MONGODB_URI=mongodb://localhost:27017/portfolio

# Secure encryption key for admin logins
JWT_SECRET=super_secret_jwt_key_change_me_in_production
JWT_EXPIRE=30d

# Initial Admin Credentials (used during seeding)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=adminpassword123

# OpenAI API Key (Chatbot fallback triggers if empty)
OPENAI_API_KEY=your_openai_api_key_here
```

---

## 💻 Local Setup & Installation

### Prerequisite
1. Ensure **Node.js** (v16+) is installed.
2. Ensure **MongoDB** is running locally (or copy a MongoDB Atlas connection string to `server/.env`).

### Step 1: Set Up and Seed the Backend
1. Open your terminal in the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the initial admin account, project lists, and articles:
   ```bash
   npm run seed
   ```
4. Start the Express development server (supports hot reloading):
   ```bash
   npm run dev
   ```
   *The backend will boot up on http://localhost:5000.*

### Step 2: Set Up and Launch the Frontend
1. Open a new terminal in the `client` directory:
   ```bash
   cd client
   ```
2. Install frontend assets:
   ```bash
   npm install
   ```
3. Boot the Vite local compiler:
   ```bash
   npm run dev
   ```
   *The React interface will boot on http://localhost:5173.*

---

## 🔒 Administrative Controls & Credentials

Access the **Admin Dashboard** by clicking **Admin Login** in the navigation header or by browsing straight to http://localhost:5173/login.

### Default Credentials
- **Username**: `admin`
- **Password**: `adminpassword123`

### 💡 High-Fidelity Demo Mode (No Server Required)
If you run the frontend independently without compiling the MongoDB backend, the React application automatically engages a smart **Demo Mode**. You can log in using `admin` / `adminpassword123` to test all project additions, blog creation, message deletions, and analytics updates locally in the browser!

---

## ☁️ Deployment Manual

### 1. Database (MongoDB Atlas)
1. Register for a free tier at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster and copy your Connection String (e.g. `mongodb+srv://<user>:<pwd>@cluster.mongodb.net/...`).
3. Replace the `MONGODB_URI` inside your server production variables.

### 2. Backend API (Render / Heroku)
1. Push the repository to GitHub.
2. Sign in to [Render](https://render.com) and create a new **Web Service**.
3. Link the GitHub repository and specify:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Add the environment variables (`MONGODB_URI`, `JWT_SECRET`, `OPENAI_API_KEY`) to the Environment tab on Render.

### 3. Frontend Client (Vercel / Netlify)
1. Sign in to [Vercel](https://vercel.com).
2. Create a new project, select the repository, and specify:
   - **Root Directory**: `client`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Under Environment Variables, add:
   - `VITE_API_URL` = `https://your-backend-render-url.onrender.com/api`
