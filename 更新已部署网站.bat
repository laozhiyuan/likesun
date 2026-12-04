@echo off
chcp 65001 >nul
cd /d "%~dp0"
call npm install
if errorlevel 1 goto end
node update.mjs
:end
pause
