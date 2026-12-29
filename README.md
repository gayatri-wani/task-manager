# TaskPilot: AI-Powered Task and Productivity Management

A responsive full-stack web app to manage daily tasks, track progress and get AI help breaking large tasks into smaller steps.

![React](https://img.shields.io/badge/React-18-61dafb) ![Express](https://img.shields.io/badge/Express-5-333333) ![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47a248) ![AI](https://img.shields.io/badge/AI-Groq-f55036)

**Live demo:** https://task-manager-zgih.onrender.com (free hosting, so the first load may take about a minute)

## 📄 Project documentation

| Document | What's inside | Link |
|---|---|---|
| Architecture and implementation brief | Architecture diagram, data flow, database, security, API and screenshots | [**Open PDF**](docs/TaskPilot-Brief.pdf) |

## 📸 Screenshots

### Login
![Login](docs/screenshots/login.png)

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### AI suggestion
![AI suggestion](docs/screenshots/ai.png)

## ✨ Features
- JWT registration and login, with private data per user
- Create, view, update and delete tasks with priority, status, deadline, category and subtasks
- Search, filtering and sorting
- Drag-and-drop board and list views
- Progress statistics and overdue alerts
- AI task descriptions and step breakdown
- Responsive design with dark mode

## 🧰 Technologies

| Layer | Tools |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express 5, Mongoose, JWT, bcrypt |
| Database | MongoDB Atlas |
| AI | Groq API (`openai/gpt-oss-20b`) |
| Hosting | Render |

## 🚀 Installation

```bash
git clone https://github.com/gayatri-wani/task-manager.git
cd task-manager
```

Copy `.env.example` to `.env` in both `server` and `client`, and fill in the values. Then run these in two separate terminals, starting from the project folder:

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173.

## 🔐 Environment variables

| Variable | Purpose |
|---|---|
| `PORT` | API port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Token signing secret |
| `CLIENT_URL` | Allowed frontend origin |
| `AI_API_URL`, `AI_API_KEY`, `AI_MODEL` | AI provider. A labelled mock is used if any is empty |
| `VITE_API_URL` | API address used by the frontend |

## 🏗️ Architecture

```mermaid
flowchart TD
  A[React client] -->|REST API with JWT| B[Express server]
  B --> C[Auth and task routes]
  B --> D[AI route]
  C --> E[Mongoose models]
  E --> F[(MongoDB Atlas)]
  D --> G[AI service]
  G --> H[Groq API]
```

The React client calls a REST API. Express routes handle requests, Mongoose models validate data, and AI calls sit in a separate service. In production, Express also serves the built React app.

## 🗄️ Database schema
- **User:** name, email (unique), password (hashed), timestamps
- **Task:** user (ref User), title, description, category, priority (1 to 3), status (todo, in-progress, done), dueDate, subtasks (title, done), timestamps
- One user has many tasks.

## 🔌 API

| Method | Route | Input |
|---|---|---|
| POST | `/api/auth/register` | name, email, password |
| POST | `/api/auth/login` | email, password |
| GET | `/api/auth/me` | none |
| GET | `/api/tasks` | query: search, status, priority, category, sort |
| GET | `/api/tasks/stats` | none |
| POST | `/api/tasks` | task fields |
| GET, PATCH, DELETE | `/api/tasks/:id` | task fields for PATCH |
| POST | `/api/ai/suggest` | title, mode (description or steps) |

Task, AI and `/me` routes require `Authorization: Bearer <token>`. Errors return `{ "message": "..." }` with status 400, 401, 404, 409, 429, 500 or 502.

## ⚖️ Technical decisions and trade-offs
- Task queries are scoped to the logged-in user.
- The AI key stays on the server.
- The JWT is stored in localStorage: simple, but exposed if XSS occurs.
- No pagination or automated tests yet.
- Overdue status is calculated by UTC date.

## 🤖 AI tools and APIs
Claude (code generation, debugging and documentation), Groq API (`openai/gpt-oss-20b`).

## 🏢 Organization
[SyncSaS Technologies on GitHub](https://github.com/SyncSasTechnologies)