const express = require('express')
const bcrypt  = require('bcryptjs')
const jwt     = require('jsonwebtoken')
const { Pool } = require('pg')

const router = express.Router()
const pool   = new Pool({ connectionString: process.env.DATABASE_URL })
const SECRET = process.env.JWT_SECRET || 'lexmanager_dev_secret'

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  const { name, email, password, role } = req.body
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' })
  try {
    const hashed = await bcrypt.hash(password, 10)
    const { rows } = await pool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1,$2,$3,$4) RETURNING id, name, email, role',
      [name, email, hashed, role || 'user']
    )
    const token = jwt.sign({ userId: rows[0].id, role: rows[0].role }, SECRET, { expiresIn: '7d' })
    res.json({ user: rows[0], token })
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Email already registered' })
    res.status(500).json({ error: e.message })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const { rows } = await pool.query('SELECT * FROM users WHERE email=$1', [email])
    if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' })
    const valid = await bcrypt.compare(password, rows[0].password_hash)
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' })
    const token = jwt.sign({ userId: rows[0].id, role: rows[0].role }, SECRET, { expiresIn: '7d' })
    const { password_hash, ...user } = rows[0]
    res.json({ user, token })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

module.exports = router
