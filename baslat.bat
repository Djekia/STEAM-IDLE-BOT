@echo off
title Steam Idle Bot - Web UI
cd /d "%~dp0"

echo.
echo   ========================================
echo     Steam Idle Bot - Web UI
echo     Tarayicide ac: http://localhost:3000
echo   ========================================
echo.

:: Bagimliliklari kontrol et
if not exist node_modules (
    echo [*] Bagimliliklar yukleniyor...
    npm install
    echo.
)

:: Sunucuyu baslat
node server.js
pause
