import argparse
import json
import re
from http.cookies import CookieError, SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from .database import get_profile, init_database, save_profile

FRONTEND = Path(__file__).resolve().parent.parent / "frontend"
PROFILE_PATH = "/api/profile"
COOKIE = "bridgework_profile"


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(FRONTEND), **kwargs)

    def user_id(self):
        try:
            cookie = SimpleCookie(self.headers.get("Cookie", "")).get(COOKIE)
        except CookieError:
            return None
        if cookie and re.fullmatch(r"[a-f0-9]{64}", cookie.value):
            return cookie.value
        return None

    def send_json(self, status, data, user_id=None):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if user_id:
            self.send_header(
                "Set-Cookie", f"{COOKIE}={user_id}; Path=/api/; HttpOnly; SameSite=Strict; Max-Age=31536000"
            )
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == PROFILE_PATH:
            self.send_json(200, {"profile": get_profile(self.user_id())})
        elif path.startswith("/api/"):
            self.send_json(404, {"error": "Unknown endpoint."})
        else:
            super().do_GET()

    def do_PUT(self):
        if urlsplit(self.path).path != PROFILE_PATH:
            self.send_json(404, {"error": "Unknown endpoint."})
            return
        if self.headers.get_content_type() != "application/json":
            self.send_json(415, {"error": "Expected application/json."})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 4096:
                raise ValueError
            data = json.loads(self.rfile.read(size))
            if not isinstance(data, dict):
                raise ValueError
            names = [data.get(field) for field in ("displayName", "cityName")]
            if any(not isinstance(name, str) for name in names):
                raise ValueError
            display_name, city_name = (name.strip() for name in names)
            for name in (display_name, city_name):
                if not 1 <= len(name) <= 80 or "\x00" in name:
                    raise ValueError
                name.encode("utf-8")
        except ValueError:
            self.send_json(400, {"error": "Enter both names, up to 80 characters each."})
            return
        user_id = save_profile(self.user_id(), display_name, city_name)
        self.send_json(200, {"profile": dict(displayName=display_name, cityName=city_name)}, user_id)


def main():
    parser = argparse.ArgumentParser(description="Run Bridgework locally.")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    init_database()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print(f"Bridgework is running at http://127.0.0.1:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
