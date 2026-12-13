@echo off
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Build SR2000 TS
echo.
echo  Building SR2000 Word document...
echo  Close Microsoft Word before continue.
echo.
where node >nul 2>&1 || (echo Node.js not found & pause & exit /b 1)
node run_fill_sr2000.js
set ERR=!ERRORLEVEL!
if not "!ERR!"=="0" (echo BUILD FAILED & pause & exit /b !ERR!)
echo DONE.
pause
exit /b 0