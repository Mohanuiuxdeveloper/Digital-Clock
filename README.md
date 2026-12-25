# FocusDesk — productivity dashboard

A modern evolution of the original Digital Clock project. A responsive, dependency-free workspace for daily focus.

## Features
- Accurate local clock, 12/24-hour format and New York, London and India time zones.
- Configurable focus timer with pause, resume and reset. Uses a deadline rather than counting ticks.
- Daily task list with completion and removal.
- Local persistence for preferences, tasks and completed sessions.

## Run locally
Open `index.html` or serve the directory with `python -m http.server 8000` then open http://localhost:8000.

## Tests
With Node.js 18 or newer: `node --test clock.test.js`.

## Scope
Client-only demo; no account, backend, notifications or external services. A running timer does not persist across reloads. Task data stays in browser storage.

Built for learning and portfolio demonstration. Original project history remains in Git.
