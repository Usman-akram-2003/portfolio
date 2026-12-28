# M Usman Akram — App Developer Portfolio

Minimalist portfolio showcasing **FastDL Suite** (Windows + Android), **EduSync Scheduler Suite** (Windows Admin + Android Viewer + Demo Video), **Habit Tracker ("Level Up")**, and **Street Light Manager** (Admin + Employee).

## Local Development

```bash
npm install
npm run dev
```

## Adding a New Project

1. Add your app's icon, screenshots, and optional `.mp4` demo inside `public/apps/<project-id>/`.
2. Add a new project object inside the `PROJECTS` array in `src/data/portfolio.ts`.
3. Commit and push to `main` — GitHub Actions automatically builds and deploys to **Azure Static Web Apps**.
