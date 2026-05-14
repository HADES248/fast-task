# FastTask — Task Manager UI

A beautiful black & green task management app built to learn Supabase.

## Project Structure

```
src/
├── types/
│   └── index.ts          # Task, Priority, Status, Page types
├── components/
│   ├── Navbar.tsx         # Sticky navigation bar
│   └── TaskCard.tsx       # Individual task card
└── pages/
    ├── HomePage.tsx       # Task list with filters, stats, progress bar
    ├── AddTaskPage.tsx    # Form to create a new task
    └── AboutPage.tsx      # Why this was built (to learn Supabase)
App.tsx                    # Root component with state + routing
```

## Getting Started

```bash
npx create-vite@latest fast-task --template typescript
cd fast-task
# Replace src/ with the provided files
npm start
```

## Next Steps: Wire up Supabase

1. `npm install @supabase/supabase-js`
2. Create a `.env` with `REACT_APP_SUPABASE_URL` and `REACT_APP_SUPABASE_ANON_KEY`
3. Create `src/lib/supabase.ts` — initialize the client
4. Replace in-memory state with Supabase queries
5. Add Auth with `supabase.auth.signUp / signInWithOAuth`
6. Enable Row Level Security on your `tasks` table
7. Subscribe to real-time changes with `supabase.channel(...).on(...)`

## Design

- **Theme**: Pure black (`#050505`) background with **green** (`#22c55e`) accents
- **Cards**: Dark glassmorphism with priority-colored left borders
- **Filters**: Status, priority, search, and sort controls
- **Stats**: Live task count with progress bar
