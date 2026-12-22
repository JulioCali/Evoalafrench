"""Test du mode hors ligne (sw.js) : python3 tools/test_offline.py  (demande playwright + Chrome)
Petit serveur qui imite worker.js : version gratuite ou Pro selon le cookie, /juego.html redirigé vers /juego."""
import json, os, threading, http.server
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a): super().__init__(*a, directory=ROOT)
    def log_message(s, *a): pass
    def do_GET(s):
        p = s.path.split("?")[0]
        if p == "/juego.html": s.send_response(307); s.send_header("Location", "/juego"); s.end_headers(); return
        if p == "/juego": s.path = "/juego.html"
        if p == "/content.json":
            ck = s.headers.get("Cookie") or ""; pro = "pro=1" in ck; user = pro or "free=1" in ck
            c = json.load(open(ROOT + p, encoding="utf8")); c["_acc"] = {"user": user, "verified": user, "pro": pro}
            b = json.dumps(c).encode(); s.send_response(200); s.send_header("Content-Type", "application/json")
            s.send_header("Cache-Control", "private, no-store"); s.end_headers(); s.wfile.write(b); return
        super().do_GET()

srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
B = f"http://localhost:{srv.server_port}"
cookie = lambda n: {"name": n, "value": "1", "url": B}
pro = "C._acc.pro"
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
    cx = br.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, locale="es"); pg = cx.new_page()
    pg.add_init_script("['onb','tuto','tour-hub','tour-guia'].forEach(k => localStorage.setItem('evoala-' + k, '1'))")
    def go(h=""): pg.goto("about:blank"); pg.goto(B + "/" + h); pg.wait_for_function("typeof C !== 'undefined' && !!C")
    cx.add_cookies([cookie("pro")]); go("#s0t0"); pg.wait_for_function("navigator.serviceWorker.controller"); pg.wait_for_timeout(5000)
    go("#s1t0"); pg.wait_for_timeout(1500)
    print("installable :", cx.new_cdp_session(pg).send("Page.getInstallabilityErrors")["installabilityErrors"] or "oui")
    cx.clear_cookies(); go(); assert not pg.evaluate(pro); pg.wait_for_timeout(500)       # démarrage sans jeton : version gratuite à l'écran…
    srv.shutdown(); srv.server_close(); cx.set_offline(True)
    go("#s0t0"); assert pg.evaluate(pro), "la version Pro gardée a été écrasée"            # … mais la version Pro reste sur le téléphone
    for h in ("#s0t0", "#s1t0"):
        go(h); f = pg.evaluate("document.querySelector('.row[data-audio]').dataset.audio.split('#')")
        assert pg.evaluate("([f,i]) => audioUrl(f,i).then(u => fetch(u)).then(r => r.blob()).then(b => b.size)", f) > 1000; print("audio hors ligne", h, "ok")
        assert pg.evaluate("[...document.images].every(i => i.naturalWidth)"); pg.screenshot(path=f"/tmp/off{h[1:]}.png")
    r = pg.goto(B + "/juego.html"); assert "Evo" in pg.content() and r.status == 200; print("jeu hors ligne ok")
    # déconnexion : auth.js efface evoala-data
    go(); pg.evaluate("caches.delete('evoala-data')")
    assert pg.evaluate("fetch('/content.json').then(() => 'servi', () => 'rien')") == "rien"; print("déconnexion ok")
    br.close()
# compte sans achat (ou remboursé) : la version gratuite remplace bien la version Pro
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start(); B = f"http://localhost:{srv.server_port}"
with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); cx = br.new_context(); pg = cx.new_page()
    get = "fetch('/content.json').then(r => r.json()).then(c => c._acc.pro)"
    cx.add_cookies([cookie("pro")]); pg.goto(B); pg.wait_for_function("navigator.serviceWorker.controller"); pg.wait_for_timeout(500); assert pg.evaluate(get); pg.wait_for_timeout(500)
    cx.clear_cookies(); cx.add_cookies([cookie("free")]); assert not pg.evaluate(get); pg.wait_for_timeout(800)
    srv.shutdown(); srv.server_close(); cx.set_offline(True)
    assert not pg.evaluate(get); print("remboursement ok"); br.close()
print("TOUT EST BON")
