<<<<<<< HEAD
# BridgeMesh
=======
# CHI BridgeMesh
>>>>>>> 6ae8edb (readme.md updated)

BridgeMesh is a browser-based 3D city that grows as you record CHI connections.

## Run locally

Install Python 3, then open a terminal in the repository root and run:

```bash
python3 -m http.server 8001 --bind 127.0.0.1 --directory frontend
```

Open [http://127.0.0.1:8001/](http://127.0.0.1:8001/) in your browser.
Press `Ctrl+C` in the terminal to stop the server.

CHI BridgeMesh is a frontend-only progressive web app. No backend,
database setup, or account is required.

## Profiles and connections

BridgeMesh saves your optional display name, city name, connections,
ratings, and notes on your device using IndexedDB.

Use the same browser profile and address to reopen your saved city.
`localhost` and `127.0.0.1` use separate storage, as do different ports.
Clearing the site's data removes the saved city from that browser.

## Start contributing

Clone the GitHub repository if you need a local copy. From the repository
root, create a branch with `git switch -c my-change`. Make your changes
in `frontend/` and test them using the local server above. Use
`git status` to review your changes, then stage and commit your files.

Keep the attribution and license notices in the HTML and bundled vendor files.

## Project layout

| Path | Purpose |
| --- | --- |
| `frontend/index.html` | City interface and dialogs |
| `frontend/css/city.css` | Styles for the city interface |
| `frontend/js/city.js` | 3D scene, controls, connection logging, and layout |
| `frontend/js/profile.js` | Profile API calls |
| `frontend/vendor/` | Three.js and GLTFLoader from the prototype |
| `frontend/assets/` | CHI catalog and six GLB bridge models |
| `backend/server.py` | Local HTTP server and profile route |
| `backend/database.py` | SQLite access |
| `backend/database/schema.sql` | User table definition |
