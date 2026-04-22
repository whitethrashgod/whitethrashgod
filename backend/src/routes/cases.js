const express = require('express')
const jwt     = require('jsonwebtoken')
const { Pool } = require('pg')
const multer  = require('multer')
const path    = require('path')

const router  = express.Router()
const pool    = new Pool({ connectionString: process.env.DATABASE_URL })
const SECRET  = process.env.JWT_SECRET || 'lexmanager_dev_secret'

// Storage for uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
})
const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } })

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'No token' })
  try { req.user = jwt.verify(token, SECRET); next() }
  catch { res.status(401).json({ error: 'Invalid token' }) }
}

// GET /api/cases
router.get('/', auth, async (req, res) => {
  try {
    const query = req.user.role === 'user'
      ? 'SELECT * FROM cases WHERE user_id=$1 ORDER BY created_at DESC'
      : 'SELECT * FROM cases ORDER BY created_at DESC'
    const params = req.user.role === 'user' ? [req.user.userId] : []
    const { rows } = await pool.query(query, params)
    res.json(rows)
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// GET /api/cases/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM cases WHERE id=$1', [req.params.id])
    if (!rows.length) return res.status(404).json({ error: 'Not found' })
    res.json(rows[0])
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// POST /api/cases (with file upload)
router.post('/', auth, upload.array('documents', 10), async (req, res) => {
  const { title, section, court, hearing_date, description } = req.body
  if (!title) return res.status(400).json({ error: 'Title required' })
  try {
    const { rows } = await pool.query(
      `INSERT INTO cases (title, section, court, hearing_date, description, user_id, status)
       VALUES ($1,$2,$3,$4,$5,$6,'pending') RETURNING *`,
      [title, section, court, hearing_date || null, description, req.user.userId]
    )
    // Save file refs
    if (req.files?.length) {
      for (const f of req.files) {
        await pool.query(
          'INSERT INTO documents (case_id, filename, filepath) VALUES ($1,$2,$3)',
          [rows[0].id, f.originalname, f.path]
        )
      }
    }
    res.status(201).json(rows[0])
  } catch (e) { res.status(500).json({ error: e.message }) }
})

// PATCH /api/cases/:id/status
router.patch('/:id/status', auth, async (req, res) => {
  if (!['lawyer','admin'].includes(req.user.role))
    return res.status(403).json({ error: 'Forbidden' })
  try {
    const { rows } = await pool.query(
      'UPDATE cases SET status=$1 WHERE id=$2 RETURNING *',
      [req.body.status, req.params.id]
    )
    res.json(rows[0])
  } catch (e) { res.status(500).json({ error: e.message }) }
})

module.exports = router
