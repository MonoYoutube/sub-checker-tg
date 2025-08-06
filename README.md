# Telegram Bot for Subscription Check

This project is a Telegram bot with WebApp for checking user subscription to a channel and providing secret content only to subscribers.

## Features
- Check if user is subscribed to the specified channel
- Web application for convenient checking
- Provide exclusive content only to subscribers
- Messages and interface completely in Ukrainian language

## Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/kun3741/subscribe-checker
cd sub-checker-tg
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the project root and add:
```
BOT_TOKEN=your_bot_token
WEBAPP_URL=https://your_domain_or_ngrok
CHANNEL_ID=@your_channel
SECRET_LINK=https://example.com/secret
PORT=3000
```
- **BOT_TOKEN** — your Telegram bot token
- **WEBAPP_URL** — URL where your web app is accessible (use ngrok or your server)
- **CHANNEL_ID** — username or ID of your channel (e.g., @my_channel)
- **SECRET_LINK** — link to secret content
- **PORT** — port for server startup (default 3000)

### 4. Start the server
```bash
node index.js
```

### 5. Configure WebApp in BotFather
- In BotFather use the `/setdomain` command and specify your WEBAPP_URL
- In `/setcommands` add the `/start` command

### 6. Usage
- User writes `/start` to the bot
- Bot sends a button for subscription check via WebApp
- Web app checks subscription and provides link to content only to subscribers

## Project Structure
- `index.js` — main server and bot logic
- `public/` — static web app files (HTML, CSS, JS)

## FAQ
**Q:** How to find out your CHANNEL_ID?
**A:** Use @username of your channel or its numeric ID (e.g., -1001234567890).

**Q:** How to deploy on hosting?
**A:** Use any Node.js hosting (Heroku, Render, VPS). Don't forget to set environment variables.

**Q:** How to make the secret content link unique?
**A:** You can generate unique links for each user in the subscription handler.

## Tips
- For testing use [ngrok](https://ngrok.com/) to expose the port externally.
- Don't publish your BOT_TOKEN and SECRET_LINK in public access.
- For production use HTTPS.

---

**Author:** [kun3741] 