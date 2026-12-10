@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build PerfoX 3000A TS
echo.
echo  Building PerfoX 3000A Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_perfox_3000a.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0
