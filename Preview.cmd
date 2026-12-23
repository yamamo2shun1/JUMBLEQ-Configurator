@echo off
setlocal
cd /d "%~dp0" || exit /b 1
if not exist "out\configurator\index.html" (
  call npm.cmd run build
  if errorlevel 1 goto failed
)
echo Keep this window open while using JUMBLEQ Configurator. Press Ctrl+C to stop.
node scripts\preview.mjs --open
if errorlevel 1 goto failed
exit /b 0

:failed
echo Could not start the preview. Check the error above.
pause
exit /b 1
