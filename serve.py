import http.server, os, sys
from functools import partial

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Mirror the production .htaccess canonical rules locally:
        # /index.html -> / and /about.html -> /about (301)
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        query = ('?' + self.path.split('?', 1)[1]) if '?' in self.path else ''
        if path.count('/') == 1 and path.endswith('.html'):
            clean = '/' if path == '/index.html' else path[:-5]
            if os.path.exists(self.translate_path(path)):
                self.send_response(301)
                self.send_header('Location', clean + query)
                self.end_headers()
                return

        # map clean URLs like /about to /about.html when file exists
        fs = self.translate_path(path)
        if not os.path.exists(fs) and not path.endswith('/'):
            html_fs = fs + '.html'
            if os.path.exists(html_fs):
                self.path = path + '.html' + query
        return super().do_GET()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
    http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
