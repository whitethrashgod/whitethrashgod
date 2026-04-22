import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { MOCK_CASES } from '../components/mockData'
import styles from './Pages.module.css'

export default function Upload({ onToast }) {
  const nav = useNavigate()
  const { user } = useAuth()
  const [files, setFiles] = useState([])
  const [drag, setDrag] = useState(false)
  const [form, setForm] = useState({ title: '', section: '', court: '', date: '', desc: '' })
  const fileRef = useRef()

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function addFiles(incoming) {
    setFiles(prev => [...prev, ...Array.from(incoming)])
  }

  function handleDrop(e) {
    e.preventDefault(); setDrag(false)
    addFiles(e.dataTransfer.files)
  }

  function removeFile(i) { setFiles(prev => prev.filter((_, idx) => idx !== i)) }

  function submit() {
    if (!form.title.trim()) { onToast('Please enter a case title.'); return }
    const newCase = {
      id: 'LC-2025-00' + Math.floor(Math.random() * 9 + 1),
      title: form.title, client: user?.name,
      status: 'pending', section: form.section || 'To be determined',
      filed: new Date().toISOString().split('T')[0],
      hearing: form.date || null, judge: 'To be assigned',
      court: form.court || 'To be assigned', docs: files.length,
      description: form.desc || 'No description provided.'
    }
    MOCK_CASES.unshift(newCase)
    onToast(`Case submitted! ID: ${newCase.id}`)
    setTimeout(() => nav('/cases'), 1500)
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Upload New Case</h1>
          <p className={styles.subtitle}>Add case details and supporting documents</p>
        </div>
      </div>
      <div className={styles.body}>
        <div style={{ maxWidth: 700 }}>
          <div className={styles.card} style={{ marginBottom: '1.5rem' }}>
            <div className={styles.cardHeader}><span className={styles.cardTitle}>Case Information</span></div>
            <div style={{ padding: '1.25rem' }}>
              <div className={styles.formGrid}>
                <div className={styles.group}><label className={styles.label}>Case Title</label><input className={styles.input} value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Property Dispute — Koramangala" /></div>
                <div className={styles.group}><label className={styles.label}>Legal Section</label><input className={styles.input} value={form.section} onChange={e => set('section', e.target.value)} placeholder="e.g. Section 138 NI Act" /></div>
                <div className={styles.group}><label className={styles.label}>Court Name</label><input className={styles.input} value={form.court} onChange={e => set('court', e.target.value)} placeholder="e.g. City Civil Court" /></div>
                <div className={styles.group}><label className={styles.label}>Hearing Date</label><input className={styles.input} type="date" value={form.date} onChange={e => set('date', e.target.value)} /></div>
              </div>
              <div className={styles.group}><label className={styles.label}>Description</label><textarea className={styles.input} value={form.desc} onChange={e => set('desc', e.target.value)} style={{ minHeight: 90, resize: 'vertical' }} placeholder="Brief description of the case..." /></div>
            </div>
          </div>

          <div className={styles.card} style={{ marginBottom: '1.5rem' }}>
            <div className={styles.cardHeader}><span className={styles.cardTitle}>Upload Documents</span></div>
            <div style={{ padding: '1.25rem' }}>
              <div
                className={`${styles.uploadZone} ${drag ? styles.dragActive : ''}`}
                onClick={() => fileRef.current.click()}
                onDragOver={e => { e.preventDefault(); setDrag(true) }}
                onDragLeave={() => setDrag(false)}
                onDrop={handleDrop}
              >
                <div className={styles.uploadIcon}>📤</div>
                <div className={styles.uploadText}>Drag & drop files or click to browse</div>
                <div className={styles.uploadHint}>Supports PDF, JPG, PNG · Max 20MB each</div>
              </div>
              <input ref={fileRef} type="file" style={{ display: 'none' }} multiple accept=".pdf,.jpg,.png" onChange={e => addFiles(e.target.files)} />
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {files.map((f, i) => (
                  <div key={i} className={styles.fileRow}>
                    <span>{f.type.includes('pdf') ? '📄' : '🖼'}</span>
                    <div style={{ flex: 1 }}>
                      <div className={styles.fileName}>{f.name}</div>
                      <div className={styles.fileSize}>{(f.size / 1024).toFixed(1)} KB</div>
                    </div>
                    <button className={styles.removeBtn} onClick={() => removeFile(i)}>✕</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
            <button className={styles.btn} onClick={() => nav('/cases')}>Cancel</button>
            <button className={`${styles.btn} ${styles.btnGold}`} style={{ padding: '10px 24px' }} onClick={submit}>Submit Case</button>
          </div>
        </div>
      </div>
    </div>
  )
}
