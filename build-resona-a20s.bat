@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build Resona A20S TS
echo.
echo  Building Resona A20S Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_resona_a20s.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0
