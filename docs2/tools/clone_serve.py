#!/usr/bin/env python3
"""Serve a clone.py output folder like Cloudflare does (/docs/<slug> → docs/<slug>.html), for local checks.

    python3 docs2/tools/clone_serve.py <folder> [port]
"""
import http.server
import os
import sys


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = super().translate_path(path)
        if not os.path.exists(p) and os.path.exists(p + ".html"):
            return p + ".html"
        return p

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    os.chdir(sys.argv[1])
    http.server.ThreadingHTTPServer(("127.0.0.1", int(sys.argv[2]) if len(sys.argv) > 2 else 8080), Handler).serve_forever()
