@echo off
title Sakura Music
cd /d "%~dp0"
if exist "bin\sakura-launcher.exe" (
  start "" "bin\sakura-launcher.exe"
  exit /b 0
)
echo Sakura Music: no se encontro el lanzador nativo.
echo Compilelo con: npm run launcher
echo.
pause
