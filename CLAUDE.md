# CLAUDE.md

## Project
A simple Hebrew (RTL) to-do app, the final exercise of the course ("אפליקציית משימות").

## Stack
- Plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.
- Open `index.html` in a browser to run the app.

## Files
- `index.html` - markup and layout (`lang="he" dir="rtl"`).
- `styles.css` - all styling.
- `app.js` - state, localStorage persistence and rendering.

## Features
- Add a task (empty input is rejected with a message).
- Mark a task done or not done.
- Delete a task.
- Filter: all / active / done.
- Counter of remaining tasks and "clear done" button.
- Tasks persist in `localStorage` under the key `todo-tasks`.

## Conventions
- Keep UI text in Hebrew.
- Render user text with `textContent`, never `innerHTML`.
