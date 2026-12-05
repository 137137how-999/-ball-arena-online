@echo off
chcp 65001 >nul
cd /d "%~dp0"
title BALL ARENA ONLINE
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is missing. Install Node.js LTS from https://nodejs.org/
  pause
  exit /b 1
)
echo.
echo Starting BALL ARENA ONLINE...
echo Keep this window open while playing.
echo Open http://localhost:3000 in your browser.
echo.
call node server.js
pause
