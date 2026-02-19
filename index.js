require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

// --- Telegram Bot ---
const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEBAPP_URL;
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '👋 Привіт! Щоб отримати доступ до інформації, натисніть кнопку нижче для перевірки підписки.', {
    reply_markup: {
      inline_keyboard: [
        [{
          text: '🔎 Перевірити підписку',
          web_app: { url: webAppUrl }
        }]
      ]
    }
  });
});

// --- WebApp (Express) ---
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const CHANNEL_USERNAME = process.env.CHANNEL_USERNAME;
const BOT_TOKEN = process.env.BOT_TOKEN;

app.post('/api/check-sub', async (req, res) => {
  const { userId } = req.body;
  if (!userId) {
    return res.status(400).json({ ok: false, error: 'userId required' });
  }

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/getChatMember?chat_id=${CHANNEL_USERNAME}&user_id=${userId}`;
    const tgRes = await axios.get(url);
    const status = tgRes.data.result.status;
    const isMember = ['member', 'administrator', 'creator'].includes(status);

    if (isMember) {
      const message = "✅ **Дякуємо за підписку!**\n\nТепер вам доступний ексклюзивний контент. Натисніть на кнопку нижче, щоб отримати його.";
      const photoPath = path.join(__dirname, 'success.jpg');

      bot.sendPhoto(userId, photoPath, {
        caption: message,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{
              text: '🎁 Отримати контент',
              url: process.env.SECRET_LINK
            }]
          ]
        }
      }).catch(err => {
        console.error("Failed to send photo:", err.message);
        bot.sendMessage(userId, message, {
          parse_mode: 'Markdown',
          reply_markup: {
            inline_keyboard: [[{ text: '🎁 Отримати контент', url: process.env.SECRET_LINK }]]
          }
        });
      });
    }

    res.json({ ok: true, isMember });

  } catch (e) {
    console.error(`Error checking subscription for userId=${userId}:`, e.response ? e.response.data : e.message);
    res.status(500).json({ ok: false, error: 'Помилка перевірки на стороні сервера.' });
  }
});

app.listen(PORT, () => {
  console.log(`WebApp і бот запущені. WebApp: http://localhost:${PORT}`);
});