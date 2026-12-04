#!/bin/sh
# Rendert een of meer films: sh _engine/build-alles.sh film-07-sherry ...
cd "$(dirname "$0")/.."; export LIB=${LIB:-$HOME/lemo-opuscar} PLAYWRIGHT_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for f in "$@"; do cp _engine/build.sh "$f/build.sh"; cp -n pilot-wit-van-rood/CREDITS "$f/CREDITS"; NAAM=$f sh "$f/build.sh" > "$f/out/build.log" 2>&1; echo "$f exit $?"; done
