@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build GIOTTO CLASS 40000 TS
echo.
echo  Building GIOTTO CLASS 40000 Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_giotto_class.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0
