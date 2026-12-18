@echo off
setlocal
cd /d "%~dp0"
python "%~dp0scripts\new-paper.py" %*
set "EXIT_CODE=%ERRORLEVEL%"
echo.
pause
exit /b %EXIT_CODE%
