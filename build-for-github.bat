@echo off
echo Building Putri Cake untuk GitHub Pages...
call npm run build
if %errorlevel% neq 0 (
  echo Build gagal!
  pause
  exit /b %errorlevel%
)
echo.
echo ===================================================
echo SELESAI!
echo Silakan upload SEMUA ISI di dalam folder "dist"
echo (index.html, .nojekyll, dan folder assets)
echo ke root repository GitHub Anda.
echo ===================================================
explorer dist
pause
