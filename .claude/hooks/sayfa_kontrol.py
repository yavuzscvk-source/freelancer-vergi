#!/usr/bin/env python3
"""PostToolUse: app/<yol>/page.js yazilinca sitemap ve Kaynaklar kayitlarini kontrol eder.

Eksik varsa cikis kodu 2 ve stderr mesaji: Claude uyariyi gorur ve duzeltir.
"""
import json
import os
import re
import sys

try:
    veri = json.load(sys.stdin)
except Exception:
    sys.exit(0)

dosya = (veri.get("tool_input") or {}).get("file_path") or ""
kok = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
yol = os.path.relpath(os.path.abspath(dosya), kok).replace(os.sep, "/")
m = re.fullmatch(r"app/(.+)/page\.js", yol)
if not m or not os.path.exists(os.path.join(kok, yol)):
    sys.exit(0)

route = "/" + m.group(1)
eksik = []

def oku(p):
    try:
        with open(os.path.join(kok, p), encoding="utf-8") as f:
            return f.read()
    except OSError:
        return ""

if f'"{route}"' not in oku("app/sitemap.js"):
    eksik.append(f"app/sitemap.js YOLLAR dizisine \"{route}\" ekle")

sayfa = oku(yol)
if "<Kaynaklar" in sayfa:
    kaynak = oku("app/Kaynaklar.js")
    if f'href: "{route}"' not in kaynak:
        eksik.append(f"app/Kaynaklar.js ARACLAR/REHBERLER haritasina href \"{route}\" kaydini ekle")
    s = re.search(r'<Kaynaklar\s+sayfa="([^"]+)"', sayfa)
    if s and not re.search(rf"\b{re.escape(s.group(1))}\s*:", kaynak):
        eksik.append(f"app/Kaynaklar.js icinde \"{s.group(1)}\" anahtari yok")

if eksik:
    print("Sayfa kontrolu (" + route + "): " + "; ".join(eksik), file=sys.stderr)
    sys.exit(2)
