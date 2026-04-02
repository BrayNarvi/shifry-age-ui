@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

where npm >nul 2>&1
if errorlevel 1 (
  echo Не найден npm. Установите Node.js с https://nodejs.org/ ^(LTS^)
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Первый запуск: устанавливаю зависимости ^(npm install^)...
  call npm install
  if errorlevel 1 (
    echo Ошибка npm install.
    pause
    exit /b 1
  )
  echo.
)

echo Запускаю интерфейс. Окно можно свернуть; остановка сервера: Ctrl+C
echo.
call npm run dev
echo.
pause
