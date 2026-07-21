@echo off
title Nexus Advisory - Dev Server (Frontend & Backend)
echo ========================================================
echo Starting Nexus Advisory...
echo.
echo Note: Because this is a Next.js application, both the 
echo Frontend (React) and Backend (API Routes) are started 
echo simultaneously by this single process.
echo ========================================================
echo.
echo To stop the server, simply close this window.
echo.

:: Check if node_modules exists, if not run npm install
IF NOT EXIST "node_modules\" (
    echo node_modules not found. Running npm install first...
    call npm install
)

:: Run the dev server
npm run dev

pause
