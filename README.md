# Festival Planner

REST API для составления программы фестиваля.

## Возможности

- создание, просмотр, редактирование и удаление мероприятий;
- просмотр полной программы, отсортированной по дате и времени;
- проверка обязательных полей и времени мероприятия.

## Стек

Node.js, Express, PostgreSQL, Sequelize, Jest, Supertest, Swagger UI, Docker, GitHub Actions.

## Запуск локально

1. Скопируйте `.env.example` в `.env`.
2. Установите зависимости: `npm install`.
3. Запустите PostgreSQL (или выполните `docker compose up --build`).
4. Для локального запуска приложения: `npm start`.

При запуске через Docker Compose приложение доступно на http://localhost:3000.

## Тесты

```bash
npm test
```

## Документация

После публикации GitHub Pages документация будет доступна по адресу:
`https://solo-max.github.io/festival-planner/`

Swagger UI для локального запуска API: http://localhost:3000/api-docs

## Docker

Сборка: `docker build -t festival-planner .`

## GitHub Container Registry

После успешного push в ветку `main` образ публикуется как:
`ghcr.io/<владелец>/<репозиторий>:latest`

Чтобы скачивание было доступно без авторизации, после первой публикации откройте страницу пакета в GitHub:
Package settings → Change visibility → Public.

## GitHub Pages

В репозитории откройте Settings → Pages и выберите Source: GitHub Actions.
После push в `main` документация из папки `docs` публикуется автоматически.


Test Pul request
