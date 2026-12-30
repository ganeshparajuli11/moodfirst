#!/bin/sh
# Builds the whole website into _site: the page, the choice board and the perfume example.
set -e
cd "$(dirname "$0")/.."
rm -rf _site && mkdir -p _site/choose
cp -R site/www/. _site/
cp examples/perfume/design/board.html _site/choose/
cp -R examples/perfume/design/directions _site/choose/
(cd examples/perfume && npm ci --no-audit --no-fund && PAGES_BASE="${BASE:-/moodfirst}/perfume" npm run build)
cp -R examples/perfume/out _site/perfume
touch _site/.nojekyll
