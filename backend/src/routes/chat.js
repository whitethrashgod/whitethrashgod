const express = require('express')
const jwt     = require('jsonwebtoken')

const router = express.Router()
const SECRET = process.env.JWT_SECRET || 'lexmanager_dev_secret'
const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions'

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'No token' })
  try { req.user = jwt.verify(token, SECRET); next() }
  catch { res.status(401).json({ error: 'Invalid token' }) }
}

// POST /api/chat
router.post('/', auth, async (req, res) => {
  const { messages, userName, userRole } = req.body
  if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'Messages required' })

  const groqKey = process.env.GROQ_API_KEY
  if (!groqKey) return res.status(503).json({ error: 'AI service not configured. Set GROQ_API_KEY env var.' })

  try {
    const response = await fetch(GROQ_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${groqKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 1024,
        temperature: 0.6,
        messages: [
          {
            role: 'system',
            content: `You are an expert Indian legal assistant embedded in LexManager. The current user is ${userName} (role: ${userRole}). Provide clear, concise, practical legal guidance on Indian law — covering relevant acts, sections, procedures, documents, and timelines. End every response with [CONFIDENCE: X%] where X is between 72 and 97.`
          },
          ...messages
        ]
      })
    })

    const data = await response.json()
    if (data.error) return res.status(502).json({ error: data.error.message })

    const raw = data.choices?.[0]?.message?.content || ''
    const confMatch = raw.match(/\[CONFIDENCE:\s*(\d+)%\]/i)
    const confidence = confMatch ? parseInt(confMatch[1]) : 85
    const content = raw.replace(/\[CONFIDENCE:\s*\d+%\]/i, '').trim()

    res.json({ content, confidence })
  } catch (e) {
    res.status(502).json({ error: 'Failed to reach AI service: ' + e.message })
  }
})

module.exports = router
