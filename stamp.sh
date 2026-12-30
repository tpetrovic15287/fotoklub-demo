#!/bin/sh
# Run after changing style.css, mock.js or app.js and before committing. It puts a fingerprint of each file in its
# address, so phones never mix a new page with old saved files.
cd "$(dirname "$0")" || exit 1
for f in style.css mock.js app.js; do
  v=$(sha256sum "$f" | cut -c1-8)
  sed -i -E "s#\"$f(\\?v=[0-9a-f]+)?\"#\"$f?v=$v\"#" index.html
done
grep -oE '[a-z]+\.(css|js)\?v=[0-9a-f]+' index.html
