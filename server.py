#!/usr/bin/env python3
"""
Lightweight HTTP Server for Vidya Parayana Student App
Serves files on http://localhost:8080 with proper MIME types for JS ES Modules.
"""

import http.server
import socketserver
import os
import sys

# Force UTF-8 stdout encoding on Windows
if sys.platform == 'win32':
    import io
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8', errors='replace')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8', errors='replace')

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

import urllib.request
import urllib.parse

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # Proxy endpoint for live Google Sheet sync
        if self.path.startswith('/api/sync-sheet'):
            parsed = urllib.parse.urlparse(self.path)
            params = urllib.parse.parse_qs(parsed.query)
            target_url = params.get('url', [''])[0]
            if not target_url:
                target_url = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQsd8mmwU1nMWPpcyXVKJetrumUCErky72x9QivMcwvNba2Xpuakr8EJ2BAoJOcpNMDKZKLdVPrtx0R/pub?output=csv"
            
            try:
                req = urllib.request.Request(target_url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req, timeout=10) as resp:
                    data = resp.read()
                    self.send_response(200)
                    self.send_header('Content-Type', 'text/csv; charset=utf-8')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(data)
                    return
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'text/plain; charset=utf-8')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(f"Proxy error: {str(e)}".encode('utf-8'))
                return

        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

def run_server():
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("=" * 65)
        print("VIDYA PARAYANA - SACRED STUDENT PARAYANA COUNTER APP")
        print(f"Server running at: http://localhost:{PORT}")
        print(f"Root Directory:    {DIRECTORY}")
        print("Press Ctrl+C to stop the server.")
        print("=" * 65)
        sys.stdout.flush()
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nShutting down server.")
            sys.exit(0)

if __name__ == '__main__':
    run_server()
