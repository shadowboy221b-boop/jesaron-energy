@echo off
title Jesaron Energy - local site
cd /d "%~dp0"
start "" http://localhost:5173
echo Site is running at http://localhost:5173  (close this window to stop it)
node dev-server.js
pause
