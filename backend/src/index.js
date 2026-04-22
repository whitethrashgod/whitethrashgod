require('dotenv').config()
const express = require('express')
const cors    = require('cors')
const authRoutes  = require('./routes/auth')
const caseRoutes  = require('./routes/cases')
const chatRoutes  = require('./routes/chat')

const app = express()
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }))
app.use(express.json())

app.get('/api/health', (_, res) => res.json({ status: 'ok' }))
app.use('/api/auth',  authRoutes)
app.use('/api/cases', caseRoutes)
app.use('/api/chat',  chatRoutes)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`LexManager API running on port ${PORT}`))
