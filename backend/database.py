import os
import sqlite3
from contextlib import closing
from pathlib import Path
from secrets import token_hex

BACKEND = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("BRIDGEWORK_DB_PATH", BACKEND.parent / "instance" / "bridgework.sqlite3"))


def init_database():
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(DB_PATH)) as db:
        db.executescript((BACKEND / "database" / "schema.sql").read_text(encoding="utf-8"))


def get_profile(user_id):
    with closing(sqlite3.connect(DB_PATH)) as db:
        row = db.execute(
            "SELECT display_name, city_name FROM users WHERE id = ?", (user_id,)
        ).fetchone()
    return dict(displayName=row[0], cityName=row[1]) if row else None


def save_profile(user_id, display_name, city_name):
    with closing(sqlite3.connect(DB_PATH)) as db, db:
        updated = db.execute(
            """UPDATE users SET display_name = ?, city_name = ?,
               updated_at = CURRENT_TIMESTAMP WHERE id = ?""",
            (display_name, city_name, user_id),
        )
        if not updated.rowcount:
            user_id = token_hex(32)
            db.execute(
                "INSERT INTO users (id, display_name, city_name) VALUES (?, ?, ?)",
                (user_id, display_name, city_name),
            )
    return user_id
