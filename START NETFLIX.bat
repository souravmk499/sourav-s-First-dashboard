@echo off
title Netflix Clone - Starting...
color 0A
echo.
echo ========================================
echo    NETFLIX CLONE - STARTING SERVER
echo ========================================
echo.
echo Checking dependencies...
call npm install >nul 2>&1
echo.
echo Starting development server...
echo.
echo ========================================
echo    Server will start at:
echo    http://localhost:3000
echo ========================================
echo.
echo Opening browser in 3 seconds...
timeout /t 3 /nobreak >nul
start http://localhost:3000
echo.
echo Starting Next.js development server...
echo Press Ctrl+C to stop the server
echo.
call npm run dev
