# Shifry (age, shared secret)

Browser app for encrypting and decrypting text and files using `age` with a shared passphrase.
Everything runs locally in your browser. No data is uploaded to a server.

## Features

- Encrypt text to an armored `age` block (easy to send in chat).
- Decrypt armored `age` blocks back to plaintext.
- Encrypt any file to `.age`.
- Decrypt `.age` files back to the original file.
- Generate a cryptographically secure passphrase via `crypto.getRandomValues`.

## Requirements

- Node.js 18+ (LTS recommended)
- npm 9+

## Quick Start (All Platforms)

```bash
npm install
npm run dev
```

Open the local URL shown in terminal (usually `http://localhost:5173`).

## Run on macOS

### Option 1: Terminal

```bash
npm install
npm run dev
```

### Option 2: Double-click script

1. In Finder, open project folder.
2. Double-click `start.command`.
3. Browser should open local app URL automatically.

## Run on Windows

### Option 1: Command Prompt / PowerShell

```bash
npm install
npm run dev
```

### Option 2: Double-click script

1. Open project folder in Explorer.
2. Double-click `start.bat`.
3. Browser should open local app URL automatically.

## Build for production

```bash
npm run build
npm run preview
```

---

# Шифры (age, общий секрет)

Веб-приложение для шифрования и расшифровки текста и файлов в формате `age` с общим паролем (`passphrase`).
Работает полностью в браузере: данные не отправляются на сервер.

## Возможности

- Шифрование текста в armored-блок для отправки в мессенджер.
- Расшифровка armored-блока обратно в текст.
- Шифрование любых файлов в `.age`.
- Расшифровка `.age` файлов обратно в исходный файл.
- Генерация криптостойкого секрета через `crypto.getRandomValues`.

## Требования

- Node.js 18+ (рекомендуется LTS)
- npm 9+

## Быстрый запуск (для всех платформ)

```bash
npm install
npm run dev
```

После запуска откройте адрес из терминала (обычно `http://localhost:5173`).

## Запуск на macOS

### Вариант 1: через Terminal

```bash
npm install
npm run dev
```

### Вариант 2: двойной клик

1. Откройте папку проекта в Finder.
2. Запустите `start.command`.
3. Откроется локальный адрес приложения в браузере.

## Запуск на Windows

### Вариант 1: через CMD / PowerShell

```bash
npm install
npm run dev
```

### Вариант 2: двойной клик

1. Откройте папку проекта в Explorer.
2. Запустите `start.bat`.
3. Откроется локальный адрес приложения в браузере.

## Сборка

```bash
npm run build
npm run preview
```

## Как пользоваться

1. Введите или сгенерируйте общий секрет.
2. Выберите вкладку:
   - **Текст**: введите текст -> нажмите "Зашифровать".
   - **Файлы**: выберите файл -> нажмите "Скачать .age".
3. Для расшифровки используйте тот же секрет:
   - вставьте armored-блок и нажмите "Расшифровать";
   - либо выберите `.age` файл и нажмите "Скачать расшифрованный файл".

## Безопасность

- Не передавайте секрет через мессенджер.
- Передавайте секрет только офлайн или по отдельному защищенному каналу.
- Не храните секреты в репозитории и в `.env` файлах.

## Стек

- Vite
- age-encryption
