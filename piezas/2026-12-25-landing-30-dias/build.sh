#!/bin/sh
# Vercel no está conectado al repo: baja web/ del commit escrito en ref.txt.
set -e
mkdir -p /tmp/repo web
curl -fsSL "https://codeload.github.com/samuelparafita-ops/clutchharness/tar.gz/$(cat ref.txt)" | tar xz -C /tmp/repo --strip-components=1
cp -r /tmp/repo/piezas/2026-12-25-landing-30-dias/web/. web/
