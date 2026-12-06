@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build MATACHANA S1010 TS
echo.
echo  Building MATACHANA S1010 E-2 Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_matachana_s1010.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0