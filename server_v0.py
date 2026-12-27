from server_config import HOST, PORT, DIR, ALLOWED_FILES, DevHandlerHTTP
from http.server import ThreadingHTTPServer
import webbrowser

def main():

    # Validate required files.
    for fname in ALLOWED_FILES:
        if not (DIR / fname).is_file():
            raise FileNotFoundError(
                f"server.py : main() :: ERROR ::: Missing required file: {DIR / fname}"
            )

    # Initialize HTTP server.
    server = ThreadingHTTPServer((HOST, PORT), DevHandlerHTTP)

    url = f"http://{HOST}:{PORT}/"

    print("_dev__dev_server_http.py : main() :: Development server started")
    print(f"_dev__dev_server_http.py : main() :: Serving: {DIR}")
    print(f"_dev__dev_server_http.py : main() :: URL:     {url}")
    print("_dev__dev_server_http.py : main() :: Available files:")

    for filename in sorted(ALLOWED_FILES):
        print(f"    - {filename}")

    print("server.py : main() :: Press Ctrl+C to stop the server.")

    try:
        webbrowser.open(url)
        server.serve_forever()

    except KeyboardInterrupt:
        print("\nserver.py : main() :: KeyboardInterrupt detected; shutting down server...")

    finally:
        server.server_close()


if __name__ == "__main__":
    main()
