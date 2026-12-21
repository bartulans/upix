@echo off
rem Copies all images, fonts and logo from ..\site\assets into public\assets (needed once before npm run dev / build)
cd /d "%~dp0"
robocopy "..\site\assets" "public\assets" /E /XF index-*.js index-*.css /NFL /NDL /NJH /NJS
echo public\assets ready.
pause
