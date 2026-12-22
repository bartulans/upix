UPIX website - local copy (website v0.28.2, 17 Dec 2026)

site\      Current published website (v0.28.2), built. All 461 files (index.html,
           JS/CSS bundle, fonts, logo, every image). Open with a local web server,
           e.g. in this folder:  npx serve site   (or: cd site && python -m http.server)
           Double-clicking index.html may not work because the JS is an ES module.
           index.html is the coming soon page; the full v0.28.2 homepage is
           full-site.html. To launch: replace index.html with full-site.html.
source\    Editable source of v0.28.2 (Vite 6, vanilla JS). Run copy-assets.bat once:
           it fills public\assets from site\assets. Then: npm install, npm run dev
           (build: build.sh)
archive\brief\           Project brief 01-05 (.md)
archive\upix-homepage\   Everything from the project folder: preview ZIPs v0.1-v0.19,
           code-only ZIPs v0.23-v0.28.2, review JPGs, unused-assets backups.
           ZIPs larger than 23 MB are split into parts (.zip.001, .002 ...).
           Run join-split-zips.bat once to rebuild them (or open .001 in 7-Zip).
