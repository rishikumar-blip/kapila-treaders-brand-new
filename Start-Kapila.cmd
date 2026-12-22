@echo off
cd /d "%~dp0"
if not exist node_modules\express\package.json (
 call npm ci --ignore-scripts --no-fund
 if errorlevel 1 exit /b 1
)
node server.cjs
pause
