# KINEMATICA — Official Robotics & Engineering Team Portfolio

Official portfolio website for **KINEMATICA**, an interdisciplinary student engineering and robotics team.

> **"Engineering Motion. Building Intelligence."**

---

## Project Structure

```text
kinematica/
├── index.html
├── README.md
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── logo/
│       │   └── kinematica-mark.svg
│       ├── team/
│       │   └── member-placeholder.svg
│       ├── projects/
│       │   └── robot-placeholder.svg
│       └── gallery/
│           └── lab-placeholder.svg
├── css/
│   └── style.css
└── js/
    ├── data.js
    ├── main.js
    └── robot3d.js
```

---

## Features
- **Interactive 3D Capture-the-Flag Robot Viewer (`js/robot3d.js`)**: Real-time Three.js 3D model with 360° orbit/zoom, camera presets (`Iso View`, `Front Gripper`, `Top View`), `Auto-Rotate`, and animated `Test Gripper` action.
- **Centralized Editable Data (`js/data.js`)**: Edit team members, institutional affiliation, projects, gallery items, and contact details without touching HTML.
- **Responsive & Accessible**: Mobile-first layout, keyboard-accessible Lightbox, active section highlighting, and `prefers-reduced-motion` support.

---

## GitHub Pages Deployment

1. Push the contents of `kinematica/` to your GitHub repository's `main` branch.
2. Open **Settings → Pages** in your repository.
3. Under **Source**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/`.
