# Energy Tycoon — iPhone PWA

## Запуск и сборка
1. Установить Node.js 20+.
2. В папке проекта выполнить `npm install`.
3. Для локального запуска: `npm run dev`.
4. Для production-сборки: `npm run build` (готовый сайт появится в `dist/`).

## Публикация
Загрузить проект в GitHub и импортировать репозиторий в Vercel.
Framework: Vite; Build Command: `npm run build`; Output Directory: `dist`; Install Command: `npm install`.
После публикации открыть HTTPS-ссылку в Safari на iPhone → Поделиться → На экран «Домой».

## PWA
В проект добавлены manifest, service worker, иконки и метатеги для iOS.
Для установки и первого запуска нужен HTTPS. После первого успешного открытия service worker кэширует оболочку приложения.
Прогресс игры сохраняется в localStorage; экспорт/импорт сохранения доступен в боковом меню.
