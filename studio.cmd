@echo off
setlocal
cd /d "%~dp0"
python "%~dp0studio\server.py" %*
endlocal
