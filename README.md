# Pyrus Telegram Bot

## Как запустить в Render
1. Создай новый репозиторий на GitHub и залей туда эти файлы.
2. В Render выбери **New → Web Service** и подключи репозиторий.
3. В "Build Command" укажи:
   ```
   npm install
   ```
4. В "Start Command" укажи:
   ```
   npm start
   ```
5. В настройках Render добавь переменную окружения:
   ```
   TELEGRAM_TOKEN = твой_токен_от_BotFather
   ```
6. После деплоя Render выдаст HTTPS-ссылку, например:
   ```
   https://pyrus-bot.onrender.com
   ```
7. В сценарии Pyrus отправляй POST-запросы на:
   ```
   https://pyrus-bot.onrender.com/pyrus-webhook
   ```

Теперь бот всегда будет онлайн 🚀
