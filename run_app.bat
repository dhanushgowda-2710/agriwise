@echo off
echo ===================================================
echo AgriWise: Bootstrapping Frontend Application
echo ===================================================

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in your system PATH.
    echo Please install Node.js (v18+) from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

echo [INFO] Node.js detected! Installing dependencies...
cd /d "%~dp0\frontend"
call npm install

if %errorlevel% neq 0 (
    echo [ERROR] Failed to install npm dependencies.
    pause
    exit /b 1
)

echo [INFO] Starting Vite PWA local development server...
call npm run dev
pause
