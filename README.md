## Business Nesta – Local Setup & Sharing

### Requirements
- Node.js 18+
- npm (bundled with Node)
- `ngrok.exe` (optional, for sharing the dev server) placed inside `project/`

### 1. Install dependencies
Run once after cloning or whenever dependencies change:
```powershell
cd project
npm install
```

### 2. Start the dev server locally
```powershell
cd project
npm run dev -- --host 0.0.0.0 --port 5173
```
- Local URL: http://localhost:5173
- Leave this terminal open; stop with `Ctrl+C`.

### 3. Share the site with ngrok (optional)
In a **new** terminal:
```powershell
cd project
.\ngrok.exe http 5173
```
- Copy the “Forwarding” URL ngrok prints and share it.
- Keep the ngrok terminal open while sharing.

### Notes
- Always run commands from the `project/` directory.
- If `npm install` reports vulnerabilities, run `npm audit fix` when you have time.
- Close both the Vite and ngrok terminals to stop everything.

