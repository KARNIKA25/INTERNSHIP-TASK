# Taskflow Workspace

A small React task-management workspace built with Vite and React Router. The Home page is a welcome dashboard; the Tasks page fetches todos from JSONPlaceholder and shows each task's ID, title, and completion status.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The sidebar links use React Router to switch between Home and Tasks without a full page reload. `Layout` keeps the sidebar and header visible while its `Outlet` renders the selected page.

The Tasks page fetches `https://jsonplaceholder.typicode.com/todos` with `fetch` inside `useEffect`, stores the response in state, and renders each todo as a table row. Loading, error, and empty states are also handled.
