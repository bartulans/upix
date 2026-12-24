UPIX website (production website, based on preview v0.28.2)

source\    Authoritative, editable source (Vite 6, vanilla JS). All images, fonts and the logo
           are in source\public\assets and tracked in Git: a fresh clone is complete.
             cd source
             npm ci              (first time)
             npm run dev         local dev server, http://localhost:5173, reloads on save
             npm run build       preview build to source\dist (noindex)
             npm run build:live  production build to source\dist-live (indexable)
             npm run check:site  compares source\dist-live with site\
             npm run build:site  production build, then replaces site\
           Requires Node.js LTS. Python is no longer needed.
site\      Built website (output of npm run build:site). Never edit by hand.
docs\briefs\   Original project briefs 00-05 (historical reference).
CLAUDE.md      Current project instructions, approved decisions, Git rules.
archive\   Local only, not in Git: old preview ZIPs v0.1-v0.28.2, review JPGs, brief copies.
           ZIPs larger than 23 MB are split into parts (.zip.001, .002 ...).
           Run archive\upix-homepage\join-split-zips.bat once to rebuild them (or open .001 in 7-Zip).
