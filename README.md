## Simple Task Tracker (Frontend)

React + TypeScript frontend for the take-home challenge.  
This app allows users to:

- create tasks from a single input form
- fetch and display tasks from the Rails API
- see the list update immediately after creating a task (no page refresh)

---

## Architecture Decision: Multi-Repo

This project uses a **multi-repo** structure:

- **Frontend** (this repo): React + TypeScript + Vite
- **Backend** (separate repo): Ruby on Rails API

### Reasoning

Both monorepo and multi-repo are valid. **Multi-repo** was chosen to keep frontend and backend clearly separated:

1. **Separation of concerns**: frontend owns UI, backend owns persistence and business logic.

2. **Independent evolution**: each service can be developed, tested, and deployed independently.

3. **Tooling isolation**: Node and Ruby dependencies stay in their own repositories.


---

## Quick Start

### Prerequisites

- Node.js v18+
- Rails backend running on `http://localhost:3000` (from the backend repo)

### Run Frontend

```bash
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

### Run Tests

```bash
npm test
```

### Running Both Apps Together

1. Start the Rails API first on `http://localhost:3000`
2. Start this frontend with `npm run dev`
3. Open `http://localhost:5173`

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| UI | React 18 |
| Language | TypeScript |
| Build | Vite |
| Data Fetching | React Query |
| Testing | Jest + React Testing Library |

---

## Project Structure

```
src/
├── components/
│   ├── TasksView.tsx     # Main container component
│   ├── TaskForm.tsx      # Task creation form
│   ├── TaskListItem.tsx  # Individual task display
│   └── ErrorMessage.tsx  # Reusable error display
├── hooks/
│   ├── useFetchTasks.ts          # Fetches tasks (useQuery)
│   └── useCreateTaskMutation.ts  # Creates tasks (useMutation)
├── services/
│   └── api.ts            # API client
├── types/
│   └── task.ts           # TypeScript types
└── __tests__/
    ├── components/       # Component tests
    ├── hooks/            # Hook tests
    ├── services/         # API tests
    └── utils/            # Shared test utilities
```

---

## Backend API Contract

The frontend expects these endpoints from the Rails API:

### `GET /tasks`

Returns all tasks (newest first).

```json
[
  { "id": 2, "description": "Newer task", "created_at": "2024-01-02T00:00:00Z" },
  { "id": 1, "description": "Older task", "created_at": "2024-01-01T00:00:00Z" }
]
```

### `POST /tasks`

Creates a new task.

**Request:**
```json
{ "description": "Task description" }
```

**Response (201):**
```json
{ "id": 1, "description": "Task description", "created_at": "2024-01-01T00:00:00Z" }
```

**Error Response (422):**
```json
{ "errors": ["Description can't be blank"] }
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## Configuration

API base URL is configured in `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3000';
```

---

## Submission Checklist

- [x] SPA with one main task flow (create + list)
- [x] Form submits to `POST /tasks`
- [x] List loads from `GET /tasks` on mount
- [x] List updates after successful creation without refresh
- [x] Frontend setup and run instructions included
- [ ] Backend README includes setup/run and API details (in backend repo)
