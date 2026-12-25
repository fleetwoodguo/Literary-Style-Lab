"""文风实验室 · 本地网页服务（Python 标准库，无第三方依赖）。

用法：python server.py   然后浏览器打开 http://127.0.0.1:8792/
接口：
  GET  /api/health      模型配置状态
  GET  /api/references  内置文学参考风格
  POST /api/metrics     {"text": "...", "ref_id": "benchmark"} → 本地硬指标
  POST /api/interpret   {"text": "...", "metrics": {...}} → 文体特征 + 人物线索
"""
from __future__ import annotations

import json
import os
import sys
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import agent
import metrics

ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
MAX_TEXT = 6000

MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".ico": "image/x-icon",
}


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        try:
            line = fmt % args
        except Exception:
            line = str(fmt)
        if "/api/" in line:
            sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), line))

    # ---------------------------------------------------------- helpers

    def _send(self, code: int, body: bytes, ctype: str, head_only: bool = False):
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def _json(self, code: int, obj, head_only: bool = False):
        self._send(code, json.dumps(obj, ensure_ascii=False).encode("utf-8"),
                   "application/json; charset=utf-8", head_only=head_only)

    def _body(self) -> dict:
        try:
            n = int(self.headers.get("Content-Length") or 0)
        except Exception:
            n = 0
        raw = self.rfile.read(min(n, 256 * 1024)) if n else b"{}"
        try:
            data = json.loads(raw.decode("utf-8") or "{}")
            return data if isinstance(data, dict) else {}
        except Exception:
            return {}

    def _serve_file(self, rel: str, head_only: bool = False):
        target = (WEB / rel).resolve()
        try:
            target.relative_to(WEB.resolve())
        except Exception:
            self._send(404, b"Not found", "text/plain; charset=utf-8", head_only)
            return
        if not target.is_file():
            self._send(404, b"Not found", "text/plain; charset=utf-8", head_only)
            return
        ctype = MIME.get(target.suffix.lower(), "application/octet-stream")
        self._send(200, target.read_bytes(), ctype, head_only)

    # ---------------------------------------------------------- methods

    def do_HEAD(self):
        self._get(head_only=True)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Allow", "GET, HEAD, POST, OPTIONS")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        self._get(head_only=False)

    def _get(self, head_only: bool):
        path = urlparse(self.path).path
        if path == "/api/health":
            self._json(200, agent.health(), head_only=head_only)
            return
        if path == "/api/references":
            self._json(200, {
                "ok": True,
                "references": [
                    {
                        "id": r["id"],
                        "name": r["name"],
                        "meta": r["meta"],
                        "scores": r["scores"],
                    }
                    for r in metrics.REFERENCE_PROFILES
                ],
            }, head_only=head_only)
            return
        if path in ("", "/"):
            self._serve_file("index.html", head_only)
            return
        self._serve_file(path.lstrip("/"), head_only)

    def do_POST(self):
        path = urlparse(self.path).path
        data = self._body()
        try:
            if path == "/api/metrics":
                text = str(data.get("text") or "").strip()
                if not text:
                    self._json(400, {"ok": False, "error": "请先贴入一段英文文本"})
                    return
                text = text[:MAX_TEXT]
                ref_id = data.get("ref_id")
                self._json(200, metrics.analyze_metrics(text, str(ref_id) if ref_id is not None else "benchmark"))
                return

            if path == "/api/interpret":
                text = str(data.get("text") or "").strip()
                if not text:
                    self._json(400, {"ok": False, "error": "请先贴入一段英文文本"})
                    return
                text = text[:MAX_TEXT]
                m = data.get("metrics")
                if not isinstance(m, dict) or not m.get("words"):
                    m = metrics.compute_metrics(text)
                self._json(200, agent.interpret(text, m))
                return
        except ValueError as e:
            self._json(400, {"ok": False, "error": str(e)})
            return
        except Exception as e:
            self._json(502, {"ok": False, "error": str(e)})
            return
        self._json(404, {"ok": False, "error": "接口不存在"})


def main():
    port = int(os.environ.get("PORT") or 8792)
    # 部署到云端时需要监听 0.0.0.0；本地访问 127.0.0.1 同样可用
    host = os.environ.get("HOST") or "0.0.0.0"
    ok = agent.health()
    print(f"文风实验室已启动：http://{host}:{port}/")
    if ok.get("configured"):
        print(f"模型：{ok.get('provider')} · {ok.get('model')}")
    else:
        print("提示：data/config.json 里还没有 API Key，硬指标可用，模型解读不可用。")
    url = f"http://127.0.0.1:{port}/"
    if os.environ.get("NO_BROWSER") != "1" and not os.environ.get("PORT"):
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
    try:
        srv = ThreadingHTTPServer((host, port), Handler)
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\n已停止。")


if __name__ == "__main__":
    main()
