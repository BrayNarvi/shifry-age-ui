#!/bin/bash
# Двойной щелчок по этому файлу в Finder — откроется терминал и запустится веб-интерфейс.
set -e
cd "$(dirname "$0")"

if ! command -v npm >/dev/null 2>&1; then
  echo "Не найден npm. Установите Node.js: https://nodejs.org/"
  read -r _
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Первый запуск: устанавливаю зависимости (npm install)…"
  npm install
fi

echo "Запускаю интерфейс. Окно терминала можно свернуть; чтобы остановить — Ctrl+C."
exec npm run dev
