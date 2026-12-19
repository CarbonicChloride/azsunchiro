import http.server, os, sys
from functools import partial

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # map clean URLs like /about to /about.html when file exists
        path = self.path.split('?',1)[0].split('#',1)[0]
        fs = self.translate_path(path)
        if not os.path.exists(fs) and not path.endswith('/'):
            html_fs = fs + '.html'
            if os.path.exists(html_fs):
                self.path = path + '.html' + (('?' + self.path.split('?',1)[1]) if '?' in self.path else '')
        return super().do_GET()

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    os.chdir(sys.argv[2] if len(sys.argv) > 2 else '.')
    http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
