#!/bin/sh
# Injects the original UPIX logo shapes into index.html, then builds with Vite.
set -e
cd "$(dirname "$0")"
python3 -c "import re
s=open('public/assets/brand/upix-logo.svg').read()
shapes=''.join('<%s%s/>'%m for m in re.findall(r'<(path|rect|circle)\b([^>]*)/>',s))
open('index.html','w').write(open('index.template.html').read().replace('__LOGO_SHAPES__',shapes))"
npx vite build --base=./
