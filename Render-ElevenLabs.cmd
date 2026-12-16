@echo off
cd /d "%~dp0"
".venv\Scripts\python.exe" scripts\demo.py
if errorlevel 1 (
  pause
  exit /b 1
)
echo Video saved to videos\demo\voiced.mp4
pause
