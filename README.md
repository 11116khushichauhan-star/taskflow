# TaskFlow — To-Do App

A small beginner-friendly task manager built with HTML, CSS and vanilla JavaScript.

## Features
- Add, complete and delete tasks
- Filter all, pending and completed tasks
- Task counters
- Saves tasks in browser Local Storage
- Responsive layout

## Run locally
1. Download or clone this repository.
2. Open `index.html` in your browser.

Optional: use the **Live Server** extension in VS Code for a local development server.

## Deploy to Vercel
1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) with GitHub.
3. Select **Add New → Project**.
4. Import your TaskFlow repository.
5. Leave Framework Preset as **Other**.
6. Leave Build Command and Output Directory empty (or use the default static settings).
7. Click **Deploy**.

No build command or environment variables are required.

## Project structure
```text
taskflow/
├── index.html
├── style.css
├── script.js
└── README.md
```

Tasks are stored in the current browser using Local Storage. They are not synced between devices.
