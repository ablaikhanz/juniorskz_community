# Backend — Telegram Bot helper

Легкий сервер для безопасного использования Telegram Bot API с фронтенда.

Важно: никогда не добавляйте реальный токен (`BOT_TOKEN`) в репозиторий.

Подготовка:

1. Скопируйте `.env.example` в `.env` и вставьте ваш токен:

```bash
cd backend
cp .env.example .env
# затем отредактируйте .env и подставьте реальный BOT_TOKEN
```

2. Установите зависимости и запустите сервер:

```bash
npm install
npm run start
```

Примеры:

- Отправить сообщение с сервера (POST /sendMessage):

```bash
curl -X POST http://localhost:3000/sendMessage \
  -H 'Content-Type: application/json' \
  -d '{"chat_id":123456789, "text":"Hello from backend"}'
```

- Подключить webhook (нужен публичный HTTPS-URL):

```bash
# пример (заполните YOUR_URL и TOKEN):
curl "https://api.telegram.org/bot<TOKEN>/setWebhook?url=https://YOUR_URL/webhook"
```

Если у вас нет публичного URL, используйте polling (getUpdates) или временный туннель `ngrok`.

Безопасность и примечания:
- Держите `BOT_TOKEN` в переменных окружения.
- Обрабатывать входящие обновления (в `/webhook`) нужно асинхронно и быстро отвечать 200.
