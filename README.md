# BridgeMesh

BridgeMesh is a browser-based 3D city that grows as you record CHI connections.

## Run locally

From the repository root, start the static frontend with Python 3:

```bash
python3 -m http.server 8001 --bind 127.0.0.1 --directory frontend
```

Open [http://127.0.0.1:8001/](http://127.0.0.1:8001/) in your browser.
Press `Ctrl+C` in the terminal to stop the local server.

BridgeMesh runs entirely in the browser. Python only serves the frontend
files for local development. City settings and saved connections are stored
on your device with IndexedDB. Use the same browser, address, and port
to reopen your saved city.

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

## Profiles and connections

City Settings saves your display name and city name in `instance/bridgework.sqlite3`, created automatically. Set `BRIDGEWORK_DB_PATH` to use a different database file.

`GET /api/profile` returns the current browser's profile or null. `PUT /api/profile` accepts JSON with `displayName` and `cityName` and creates or updates that profile. A browser cookie links the browser to its row. A separate browser or clearing the cookie starts a new profile. This starter uses browser-local identity and has no login or cross-device account recovery. The server binds to localhost for development.

Connections, ratings, and notes continue to use browser local storage. Browser storage is scoped to the page's origin, so entries made by opening the original HTML directly may not appear on localhost. Existing city names accessible on the same origin prefill City Settings and are saved to SQLite on the next submit.

## Start contributing

```sh
git init -b main
git add .
git commit -m "Initialize Bridgework"
```

The Git ignore rules exclude runtime databases, Python caches, and local environment files. Keep the attribution and license notices in the HTML and bundled vendor files when redistributing the project.
