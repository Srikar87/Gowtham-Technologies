@echo off
title Gowtham Technologies Local Server
echo ==============================================================
echo           Gowtham Technologies Landing Page Local Runner
echo ==============================================================
echo.
echo [1/3] Verifying and installing dependencies...
call npm install --no-audit --no-fund
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] npm install failed. Please ensure Node.js is installed.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [2/3] Starting Next.js Development Server...
echo The application will compile in development mode.
echo.
echo [3/3] Launching your browser to http://localhost:3000 ...
start "" "http://localhost:3000"

call npm run dev
pause
