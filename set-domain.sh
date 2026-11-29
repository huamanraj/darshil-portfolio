#!/bin/sh
# Usage: ./set-domain.sh https://your-domain.example
# Replaces the __SITE_URL__ placeholder (canonical, Open Graph, JSON-LD, sitemap, robots).
set -e
[ -n "$1" ] || { echo "Usage: $0 https://your-domain.example" >&2; exit 1; }
URL=$(printf '%s' "$1" | sed 's#/*$##')
for f in index.html robots.txt sitemap.xml; do sed -i.bak "s#__SITE_URL__#$URL#g" "$f" && rm -f "$f.bak"; done
echo "Set to $URL"
