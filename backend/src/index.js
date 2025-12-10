const express = require('express')
const axios = require('axios')
require('dotenv').config()

const app = express()
app.use(express.json())

const TOKEN = process.env.BOT_TOKEN
if (!TOKEN) {
  console.warn('Warning: BOT_TOKEN not set. Set BOT_TOKEN in environment or .env file.')
}

const TELEGRAM_API_BASE = (token) => `https://api.telegram.org/bot${token}`

app.get('/health', (req, res) => res.json({ ok: true, ts: Date.now() }))

// Endpoint for Telegram webhook to POST updates to
app.post('/webhook', (req, res) => {
  console.log('Webhook update received:', JSON.stringify(req.body).slice(0, 2000))
  // You should handle updates here (messages, callbacks, inline queries, etc.)
  res.sendStatus(200)
})

// Simple proxy to send message via bot (server-side uses BOT_TOKEN)
app.post('/sendMessage', async (req, res) => {
  const { chat_id, text } = req.body
  if (!chat_id || !text) return res.status(400).json({ error: 'chat_id and text required' })
  if (!TOKEN) return res.status(500).json({ error: 'BOT_TOKEN not configured' })

  try {
    const resp = await axios.post(`${TELEGRAM_API_BASE(TOKEN)}/sendMessage`, { chat_id, text })
    res.json(resp.data)
  } catch (err) {
    console.error(err?.response?.data || err.message)
    res.status(500).json({ error: 'failed to send' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Backend listening on ${PORT}`))
