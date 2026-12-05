# Bridgework

Bridgework is a browser-based 3D city that grows as you record CHI connections.

## Run locally

Use Python 3.10 or newer. From the extracted project directory:

```sh
python3 -m backend.server
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) in a WebGL-enabled browser. Python's standard library serves the frontend and API. The project bundles Three.js, the CHI catalog, and the bridge models. Use `--port 8001` if port 8000 is busy.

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
