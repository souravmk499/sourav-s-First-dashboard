@echo off
title Push Netflix Clone to GitHub
color 0B
echo.
echo ========================================
echo    PUSHING TO GITHUB REPOSITORY
echo ========================================
echo.
echo Repository: https://github.com/souravmk499/sourav-s-First-dashboard.git
echo.

REM Check if git is installed
where git >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    echo After installing Git, restart this script.
    echo.
    pause
    exit /b 1
)

echo Git is installed. Proceeding...
echo.

REM Initialize git if not already initialized
if not exist .git (
    echo Initializing git repository...
    call git init
    echo.
)

REM Check if remote exists
call git remote get-url origin >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Adding remote repository...
    call git remote add origin https://github.com/souravmk499/sourav-s-First-dashboard.git
    echo.
) else (
    echo Remote already exists. Updating...
    call git remote set-url origin https://github.com/souravmk499/sourav-s-First-dashboard.git
    echo.
)

echo Adding all files...
call git add .
echo.

echo Committing changes...
call git commit -m "Initial commit: Netflix Clone with Login, Signup, and Movie Browsing" 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo No changes to commit or commit already exists.
    echo.
)

echo.
echo ========================================
echo    PUSHING TO GITHUB
echo ========================================
echo.
echo This will push to: https://github.com/souravmk499/sourav-s-First-dashboard.git
echo.
echo You may be asked for your GitHub credentials.
echo Use your GitHub username and Personal Access Token as password.
echo.

REM Try to push to main branch first
call git branch -M main 2>nul
call git push -u origin main 2>nul
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo    SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo View your repository at:
    echo https://github.com/souravmk499/sourav-s-First-dashboard
    echo.
    pause
    exit /b 0
)

REM If main failed, try master
call git branch -M master 2>nul
call git push -u origin master 2>nul
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo    SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo View your repository at:
    echo https://github.com/souravmk499/sourav-s-First-dashboard
    echo.
    pause
    exit /b 0
)

echo.
echo ========================================
echo    PUSH FAILED
echo ========================================
echo.
echo Possible reasons:
echo 1. Authentication failed - Check your GitHub credentials
echo 2. Repository doesn't exist - Make sure the repo exists on GitHub
echo 3. Network issues - Check your internet connection
echo.
echo Please check the error messages above and try again.
echo.
echo For manual push, see GIT_SETUP.md
echo.
pause
