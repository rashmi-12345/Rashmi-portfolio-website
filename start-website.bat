@echo off
cd /d "%~dp0"
echo Installing website dependencies...
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Please check that Node.js is installed and your internet connection is working.
  pause
  exit /b 1
)
echo.
echo Starting Rashmi Shrestha portfolio website...
call npm run dev
