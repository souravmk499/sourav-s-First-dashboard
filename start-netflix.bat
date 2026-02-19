@echo off
echo Starting Netflix Clone...
echo.
echo Installing dependencies if needed...
call npm install
echo.
echo Starting development server...
echo The app will open in your browser automatically at http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.
start http://localhost:3000
call npm run dev
