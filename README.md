# CEO Recruitment Bot (Cloudflare Workers)

Telegram bot with `/start`, `/exam`, and `/help`, hosted on Cloudflare Workers using a webhook.


## Cloudflare secrets
Add encrypted Worker secrets:
- `BOT_TOKEN`: token from Telegram BotFather
- `WEBHOOK_SECRET`: random secret string (same value used when registering webhook)

## Webhook URL
`https://YOUR-WORKER.workers.dev/webhook`

Register Telegram webhook using the Telegram Bot API `setWebhook` and pass `secret_token` equal to `WEBHOOK_SECRET`.
