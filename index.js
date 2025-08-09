require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const bodyParser = require('body-parser');

const TOKEN = process.env.TELEGRAM_TOKEN;
if (!TOKEN) {
    console.error("❌ Ошибка: TELEGRAM_TOKEN не задан в переменных окружения");
    process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });
const app = express();
app.use(bodyParser.json());

let orders = {}; // taskId → chatId

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, 'Введите номер вашего заказа:');
});

bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const text = msg.text.trim();

    if (text.startsWith('/')) return;

    orders[text] = chatId;
    bot.sendMessage(chatId, `Теперь вы будете получать обновления по заказу #${text}`);
});

app.post('/pyrus-webhook', (req, res) => {
    const { taskId, status } = req.body;
    const chatId = orders[taskId];
    if (chatId) {
        bot.sendMessage(chatId, `Статус вашего заказа #${taskId} изменился: ${status}`);
    }
    res.sendStatus(200);
});

app.get('/', (req, res) => {
    res.send('✅ Bot is running');
});

app.listen(3000, () => console.log('🚀 Сервер запущен на порту 3000'));
