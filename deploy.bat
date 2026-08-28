@echo off
chcp 65001 >nul
title DMAA Bot - Deploy
cd /d "C:\Users\koste\Downloads\DMAA-Bot-Discord"

echo ============================================
echo   DMAA Bot - rejestracja komend slash
echo ============================================
echo.

echo [1/2] Instalowanie zaleznosci (npm install)...
call npm install
if errorlevel 1 (
    echo.
    echo BLYD podczas npm install. Sprawdz czy masz Node.js.
    pause
    exit /b 1
)

echo.
echo [2/2] Rejestrowanie komend (npm run deploy)...
call npm run deploy
if errorlevel 1 (
    echo.
    echo BLYD podczas deploy. Sprawdz token i GUILD_ID w pliku .env
    pause
    exit /b 1
)

echo.
echo ============================================
echo   GOTOWE! Komendy zostaly zarejestrowane.
echo   Na Discordzie / komendy moga pojawic sie
echo   z kilkusekundowym opoznieniem.
echo ============================================
echo.
pause
