# Obsidian Projects Board

A custom Obsidian plugin that renders kanban and roadmap views from a local SQLite database.

## Features

- Kanban board grouped by project status
- Roadmap view grouped by life area with progress bars
- Active tasks view with overdue highlighting
- Reads directly from a local SQLite database (no API, no sync)

## Requirements

- Obsidian 1.5.0+
- Desktop only (uses native Node.js modules)
- SQLite database at `~/.config/projects/projects.db`

## Development

```bash
npm install
npm run dev       # build with sourcemaps
npm run build     # production build
```

The plugin is symlinked into your vault's `.obsidian/plugins/projects-board/` directory during development. Reload Obsidian (Cmd+R) after each build.

## Database Schema

The plugin reads from a SQLite database with `projects`, `tasks`, `leetcode`, and `study_log` tables. See the [projects CLI](https://github.com/BezDailey/obsidian-projects-board) for schema details and data management.
