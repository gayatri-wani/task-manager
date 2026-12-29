# TaskPilot: AI-Powered Task and Productivity Management

Live demo: ADD_RENDER_URL

## Features
- JWT registration and login, with private data per user
- Create, view, update and delete tasks with priority, status, deadline, category and subtasks
- Search, filtering and sorting
- Drag-and-drop board and list views
- Progress statistics and overdue alerts
- AI task descriptions and step breakdown
- Responsive design with dark mode

## Technologies
React, Vite, Node.js, Express 5, MongoDB Atlas, Mongoose, JWT, bcrypt, Groq API

## Installation
```
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```
Copy each `.env.example` to `.env` before running.

## Environment variables
| Variable | Purpose |
|---|---|
| PORT | API port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Token signing secret |
| CLIENT_URL | Allowed frontend origin |
| AI_API_URL, AI_API_KEY, AI_MODEL | AI provider. A labelled mock is used if any is empty |
| VITE_API_URL | API address used by the frontend |

## Database schema
- **User:** name, email (unique), password (hashed), timestamps
- **Task:** user (ref User), title, description, category, priority (1 to 3), status (todo, in-progress, done), dueDate, subtasks (title, done), timestamps
- One user has many tasks.

## API
| Method | Route | Input |
|---|---|---|
| POST | /api/auth/register | name, email, password |
| POST | /api/auth/login | email, password |
| GET | /api/auth/me | none |
| GET | /api/tasks | query: search, status, priority, category, sort |
| GET | /api/tasks/stats | none |
| POST | /api/tasks | task fields |
| GET, PATCH, DELETE | /api/tasks/:id | task fields for PATCH |
| POST | /api/ai/suggest | title, mode (description or steps) |

Task, AI and `/me` routes require `Authorization: Bearer <token>`. Errors return `{ "message": "..." }` with status 400, 401, 404, 409, 429, 500 or 502.

## Architecture
The React client calls a REST API. Express routes handle requests, Mongoose models validate data, and AI calls sit in a separate service. In production, Express also serves the built React app.

## Technical decisions and trade-offs
- Task queries are scoped to the logged-in user.
- The AI key stays on the server.
- The JWT is stored in localStorage: simple, but exposed if XSS occurs.
- No pagination or automated tests yet.
- Overdue status is calculated by UTC date.

## Screenshots
![Login](docs/screenshots/login.png)
![Dashboard](docs/screenshots/dashboard.png)
![AI suggestion](docs/screenshots/ai.png)

## AI tools and APIs
Claude (code generation and debugging), Groq API (`openai/gpt-oss-20b`).


## Organization
SyncSaS Technologies: https://github.com/SyncSasTechnologies