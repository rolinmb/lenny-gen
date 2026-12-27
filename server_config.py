from http.server import SimpleHTTPRequestHandler
from urllib.parse import urlparse, unquote
from pathlib import Path
import posixpath

HOST = "127.0.0.1"
PORT = 8000

DEV_PUBLIC_DIRNAME = "public"
DEV_INDEX_HTML = "index.html"
SSL_DIR = "ssl_dev"

BASE_DIR = Path(__file__).resolve().parent
DIR = (BASE_DIR / DEV_PUBLIC_DIRNAME).resolve()
CFILE = BASE_DIR / SSL_DIR / "dev_cert.pem"
KFILE = BASE_DIR / SSL_DIR / "dev_key.pem"

# Only files explicitly listed here can be served (relative to DEV_PUBLIC_DIRNAME).
ALLOWED_FILES = {
    DEV_INDEX_HTML,
    "app.min.js",
}

# Algorithmic denylist rules (replaces manual path permutations)
BLOCKED_DIR_SEGMENTS = {
    "ssl", "dev_ssl", "keys", "dev_keys", "private", "secrets",
    "public", "__pycache__", "node_modules",
}
BLOCKED_EXTENSIONS = {
    ".pem", ".key", ".crt", ".p12", ".pfx", ".der",
    ".py", ".pyc", ".sh", ".bat", ".env", ".zip",
    ".tar", ".gz", ".bak", ".old", ".orig", ".swp",
    ".tmp", ".log", ".sql", ".sqlite", ".db", ".map",
}

BLOCKED_FILENAMES = {
    "main.js",
    "driver_wasm.zip",
    "driver.wasm",
    "prod_driver.wasm",
    "dev_driver.wasm",
    "driver_v1.wasm",
    "app.wasm",
    "main.wasm",
    "main.js",
    "prod.js",
    "live.js",
    "application.js",
}

class DevHandlerHTTP(SimpleHTTPRequestHandler):
    server_version = "DevServer"
    sys_version = ""

    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".wasm": "application/wasm",
        ".js": "application/javascript",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _reject(self):
        # Uniform 404 prevents attackers from probing what exists vs. what's blocked.
        self.send_error(404, "server_config.py : DevHandlerHTTP() ~ _reject() :: ERROR ::: File not available.")
        return False

    def _validate_request(self):
        raw_url_path = urlparse(self.path).path

        # 1. Block encoded slashes, backslashes, null bytes, or control chars before/after decode
        decoded_once = unquote(raw_url_path)
        decoded_twice = unquote(decoded_once)
        for candidate in (raw_url_path, decoded_once, decoded_twice):
            if (
                "\\" in candidate
                or "\x00" in candidate
                or any(ord(ch) < 32 for ch in candidate)
            ):
                return self._reject()

        if raw_url_path == "/":
            norm_path = DEV_INDEX_HTML
        else:
            norm_path = posixpath.normpath(decoded_once).lstrip("/")

        if norm_path in ("", "."):
            norm_path = DEV_INDEX_HTML

        # 2. Split segments and block dotfiles (.env, .git, ..), blocked dirs, and backup files
        parts = [p for p in norm_path.split("/") if p]
        lower_parts = [p.lower() for p in parts]

        if any(p.startswith(".") for p in parts):
            return self._reject()
        if any(p in BLOCKED_DIR_SEGMENTS for p in lower_parts[:-1]):
            return self._reject()

        basename = lower_parts[-1]
        _, ext = posixpath.splitext(basename)
        if (
            basename in BLOCKED_FILENAMES
            or basename.endswith("~")
            or ext in BLOCKED_EXTENSIONS
        ):
            return self._reject()

        # 3. Strict allowlist check
        if norm_path not in ALLOWED_FILES:
            return self._reject()

        # 4. Symlink & filesystem containment check
        try:
            resolved = (DIR / norm_path).resolve(strict=True)
        except OSError:
            return self._reject()

        if not resolved.is_relative_to(DIR) or not resolved.is_file():
            return self._reject()

        self.path = f"/{norm_path}"
        return True

    def do_GET(self):
        if not self._validate_request():
            return
        super().do_GET()

    def do_HEAD(self):
        if not self._validate_request():
            return
        super().do_HEAD()

    def list_directory(self, path):
        self.send_error(404, "server_config.py : DevHandlerHTTP() ~ list_directory() :: ERROR ::: File not available.")
        return None


class DevHandlerHTTPS(DevHandlerHTTP):
    pass