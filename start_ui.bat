@echo off
title Smart Study OS — Academic Command Center
cd /d "%~dp0"
echo Starting Smart Study OS Web Interface...
start "" "http://localhost:3847"
node "ui\server.js"
pause
