@echo off
setlocal
cd /d "%~dp0"
set "NO_PAUSE="
if "%~1"=="--no-pause" set "NO_PAUSE=1"

python "%~dp0scripts\publish.py" %*
set "EXIT_CODE=%ERRORLEVEL%"

if not defined NO_PAUSE (
  echo.
  pause
)
exit /b %EXIT_CODE%
