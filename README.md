# Campus Flow - Student Productivity Platform

A React.js course project. Students manage **courses**, **tasks** and **deadlines**, see their progress on a dashboard, and plan on a calendar. All data lives in a REST API (JSON Server) and is read and written with Axios.

## Quick start

```bash
npm install
npm run dev        # starts the API (port 3001) and the app (port 5173) together
```

Open http://localhost:5173. Other scripts:

| Script | What it does |
| --- | --- |
| `npm run api` | JSON Server only (reads and writes `db.json`) |
| `npm run web` | Vite dev server only |
| `npm run seed` | Rebuilds `db.json` with sample data dated relative to today |
| `npm run build` | Production build into `dist/` |

If the API is not running, the app shows an error screen with a **Try again** button.

## Features

- **Dashboard**: greeting, week-ahead strip, totals, completion ring, status breakdown, upcoming deadlines, recently updated tasks, weekly study progress against a personal goal, quick actions.
- **Courses**: grid/list view, search, add / edit / delete, per-course progress.
- **Course details** (`/courses/:id`): info, progress ring, completed vs pending, its tasks, add task directly.
- **Tasks**: search by title; filter by status, priority, course; sort by due date or priority; filters combine; quick status change; add / edit / delete.
- **Task details** (`/tasks/:id`): all fields, created / updated / completed times, status buttons, edit, delete.
- **Calendar** (`/calendar`): month grid with real due dates, day panel, add task for a day.
- **Profile and settings**: editable profile, academic info, weekly goal, light / dark theme.
- Extras: overdue detection, toast notifications, confirmation dialogs, notification bell, global task search, 404 page.
- Bonus concepts: `createPortal` confirmation modal, `useRef` autofocus on every form.

## Tech stack

React 19, Vite, React Router DOM, Axios, Context API, Lucide React icons, plain CSS, JSON Server 0.17.

## Project structure

```
db.json                 sample data served by JSON Server
server/seed.js          regenerates db.json
src/
  main.jsx              entry: router + providers
  App.jsx               route table
  layouts/AppLayout     sidebar + navbar + page area (loading / error handling)
  pages/                one file per screen
  components/           reusable UI pieces
  context/              DataContext, ToastContext, ModalContext
  hooks/                useAutoFocus, useTaskFilters
  services/             Axios instance + course / task / profile API calls
  utils/                dates, stats, constants, theme helpers
  styles/               tokens (colours, fonts), base, layout, components, pages
```

## API

| Resource | Calls used |
| --- | --- |
| `/courses` | GET, POST, PUT `/:id`, DELETE `/:id?_dependent=tasks` |
| `/tasks` | GET, POST, PUT `/:id` (edit form), PATCH `/:id` (status), DELETE `/:id` |
| `/profile` | GET, PATCH |

Set `VITE_API_URL` in a `.env` file to point the app at another API address.

## Working as a team on GitHub

Each member works on a branch (`feature/courses`, `feature/tasks`, ...), commits their own files, and opens a pull request. See `VIVA_GUIDE.md` for the suggested split.
