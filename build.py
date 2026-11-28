#!/usr/bin/env python3
"""Arma las dos versiones de la página a partir de body.html, styles.css y app.js.

- index.html: versión para GitHub Pages. Archivos locales, política de seguridad (CSP)
  estricta y huellas de integridad (SRI) en cada archivo.
- dist/artifact.html: versión de un solo archivo para Claude (todo en línea).

Uso: python3 build.py
"""
import base64
import hashlib
import os

ROOT = os.path.dirname(os.path.abspath(__file__))


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as fh:
        return fh.read()


def sri(name):
    with open(os.path.join(ROOT, name), "rb") as fh:
        return "sha384-" + base64.b64encode(hashlib.sha384(fh.read()).digest()).decode()


body = read("body.html")
css = read("styles.css")
app = read("app.js")
vendor = read("vendor/xlsx.full.min.js")

CSP = "; ".join([
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data: blob:",
    "font-src 'none'",
    "connect-src 'none'",        # la página no puede enviar datos a ningún servidor
    "media-src 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "worker-src 'none'",
    "child-src 'none'",
    "manifest-src 'none'",
    "form-action 'none'",
    "base-uri 'none'",
    "upgrade-insecure-requests",
])

index = f"""<!doctype html>
<html lang="es" data-standalone="1">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="no-referrer">
<meta http-equiv="X-Content-Type-Options" content="nosniff">
<meta name="robots" content="noindex,nofollow">
<title>Generador DIOT</title>
<link rel="stylesheet" href="styles.css" integrity="{sri('styles.css')}">
</head>
<body>
{body}
<script src="vendor/xlsx.full.min.js" integrity="{sri('vendor/xlsx.full.min.js')}"></script>
<script src="app.js" integrity="{sri('app.js')}"></script>
</body>
</html>
"""
with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as fh:
    fh.write(index)

def ascii_js(src):
    """Escapa todo carácter no ASCII como \\uXXXX (válido en cadenas, regex, identificadores y comentarios de JS)."""
    out = []
    for ch in src:
        o = ord(ch)
        if o < 128:
            out.append(ch)
        elif o <= 0xFFFF:
            out.append("\\u%04x" % o)
        else:
            o -= 0x10000
            out.append("\\u%04x\\u%04x" % (0xD800 + (o >> 10), 0xDC00 + (o & 0x3FF)))
    return "".join(out)


vendor = ascii_js(vendor)

os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
artifact = f"""<title>Generador DIOT</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="referrer" content="no-referrer">
<style>
{css}</style>
{body}
<script>
{vendor}
</script>
<script>
{app}</script>
"""
with open(os.path.join(ROOT, "dist", "artifact.html"), "w", encoding="utf-8") as fh:
    fh.write(artifact)

print("index.html y dist/artifact.html generados")
