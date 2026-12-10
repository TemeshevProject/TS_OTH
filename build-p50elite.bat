@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build P50 Elite TS
echo.
echo  Building P50 Elite Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_p50elite.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0
