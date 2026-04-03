@echo off
title Smart CV Builder - Launcher
color 0B

echo.
echo ==========================================
echo   Smart CV Builder
echo ==========================================
echo.

:: Check Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js not found. Install from https://nodejs.org
    pause
    exit /b 1
)

set ROOT=%~dp0

:: ── Backend ─────────────────────────────
echo Starting Backend...
start "Backend" cmd /k "cd /d %ROOT%backend && npm install && npm start"

timeout /t 2 >nul

:: ── Frontend ────────────────────────────
echo Starting Frontend...
start "Frontend" cmd /k "cd /d %ROOT%frontend && npm install && npm start"

echo.
echo ==========================================
echo Frontend: http://localhost:3000
echo Backend : http://localhost:5000
echo Admin   : http://localhost:3000/admin/login
echo ==========================================
echo.

pause