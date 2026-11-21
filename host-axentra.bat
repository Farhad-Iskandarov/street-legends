@echo off
title STREET LEGENDS - Hosting Server (axentra.bond)
cd /d "%~dp0"

echo ========================================================
echo   STREET LEGENDS - Self-Hosting on axentra.bond
echo ========================================================
echo.
echo [1/3] Building production bundle...
call npm.cmd run build

echo.
echo [2/3] Starting local production server on port 3000...
start "Street Legends Production Server" cmd /c "npm.cmd run preview"

timeout /t 2 /nobreak >nul

echo.
echo [3/3] Starting Cloudflare Tunnel to http://localhost:3000 ...
if exist "%USERPROFILE%\.cloudflared\cert.pem" (
    .\cloudflared.exe tunnel run --url http://localhost:3000 axentra-bond
) else (
    echo First-time setup: Logging in to Cloudflare to authorize axentra.bond...
    .\cloudflared.exe tunnel login
    .\cloudflared.exe tunnel create axentra-bond
    .\cloudflared.exe tunnel route dns axentra-bond axentra.bond
    .\cloudflared.exe tunnel route dns axentra-bond www.axentra.bond
    .\cloudflared.exe tunnel run --url http://localhost:3000 axentra-bond
)
pause
