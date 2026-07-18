# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Obsidian Projects Board — a custom Obsidian plugin that reads from a local SQLite database (`~/.config/projects/projects.db`) and renders kanban and roadmap views inside the vault. Desktop only (uses native Node.js modules).

## Tech Stack

- **Language:** TypeScript
- **Platform:** Obsidian Plugin API (Electron/Node.js)
- **Database:** better-sqlite3 (synchronous, native module)
- **Bundler:** esbuild
- **UI:** Vanilla DOM (Svelte may be added later)

## Commands

- `npm run dev` — build with inline sourcemaps (watch mode not configured yet)
- `npm run build` — production build (no sourcemaps)

## Architecture

- `src/main.ts` — plugin entry point, extends `Plugin` class
- `src/db.ts` — SQLite connection and query helpers (reads `~/.config/projects/projects.db`)
- `src/views/` — custom `ItemView` subclasses for kanban, roadmap, etc.
- Build output (`main.js`) is gitignored; Obsidian loads it from a symlink at `.obsidian/plugins/projects-board/`

## Conventions

### Documentation Style

- **TypeScript (`src/`):** TSDoc comments on exported functions and types — a summary plus `@param` / `@returns` / `@throws`. Keep types in the signature, not in the tags (TypeScript already has them).
- **Config files** (`.env.example`, `manifest.json`): plain `#` / `//` comments only — no doc-comment convention applies. `package.json` is strict JSON and takes no comments.

### Issue & Task Workflow (Epic → Task hierarchy)

All issues on the GitHub project board follow an **Epic → Task** hierarchy:

The project board uses two classification fields:
- **Hierarchy** — `Epic` (top-level grouping) or `Task` (individual work item under an Epic). Epics use GitHub's sub-issues feature to track child tasks.
- **Type** — the work type: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `ci`, `style`, `perf`. Matches the commit/branch prefix. All issues (both epics and tasks) must have a Type.

**When creating a new issue**, always:
1. Assign a work-type label (`feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `ci`, `style`, `perf`)
2. Find the appropriate parent Epic and add the new issue as a sub-issue. If no fitting Epic exists, create one first (label it `epic`, set Hierarchy to "Epic" on the project board)
3. Add the issue to the project board and set the "Hierarchy" field (`Epic` or `Task`), the "Type" field to match the label, a "Start Date", and a "Target Date"
4. Set the "Status" field (`Todo`, `In Progress`, or `Done`)

## Contributing

All code changes to `main` go through pull requests — never commit directly to `main`. Branch, push, and open a PR.

**Authorship:** Commits are authored under the repo owner's git identity (`BezDailey <jabezdailey@icloud.com>`), never an AI/assistant identity. Do not add `Co-Authored-By` trailers, "Generated with …" footers, or similar attribution to commit messages or PR descriptions. Use conventional branch prefixes (`docs/`, `feat/`, `fix/`) — not tool-named prefixes.

**Commit messages:** Follow [Conventional Commits](https://www.conventionalcommits.org) — `type(scope): summary`, with an imperative, lowercase summary kept to ~50 characters. Allowed types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`, `build`, `perf`, `style`. The scope is optional (e.g. `docs(readme):`, `feat(db):`). Mark a breaking change with `type!:` or a `BREAKING CHANGE:` footer.

### Branch Naming

Format: `<type>/<short-description>`

Use the same type prefixes as commit messages. Examples:
- `feat/kanban-view`
- `feat/db-connection`
- `chore/esbuild-config`
- `docs/readme`
