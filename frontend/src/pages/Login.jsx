import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import styles from './Login.module.css'

export default function Login() {
  const [tab, setTab] = useState('login')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ email: 'user@demo.com', password: 'demo123', name: '', role: 'user' })
  const { login, signup } = useAuth()
  const nav = useNavigate()

  function set(k, v) { setForm(f => ({ ...f, [k]: v })); setError('') }

  function handleLogin() {
    try { login(form.email, form.password); nav('/dashboard') }
    catch (e) { setError(e.message) }
  }

  function handleSignup() {
    try { signup(form.name, form.email, form.password, form.role); nav('/dashboard') }
    catch (e) { setError(e.message) }
  }

  function fillDemo(email) { setForm(f => ({ ...f, email, password: 'demo123' })); setTab('login') }

  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⚖</div>
          <span className={styles.logoText}>LexManager</span>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.tabs}>
          <button className={`${styles.tabBtn} ${tab === 'login' ? styles.activeTab : ''}`} onClick={() => setTab('login')}>Sign In</button>
          <button className={`${styles.tabBtn} ${tab === 'signup' ? styles.activeTab : ''}`} onClick={() => setTab('signup')}>Sign Up</button>
        </div>

        {tab === 'login' ? (
          <>
            <div className={styles.group}>
              <label className={styles.label}>Email</label>
              <input className={styles.input} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Password</label>
              <input className={styles.input} type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            </div>
            <button className={styles.btnPrimary} onClick={handleLogin}>Sign In</button>
          </>
        ) : (
          <>
            <div className={styles.group}>
              <label className={styles.label}>Full Name</label>
              <input className={styles.input} value={form.name} onChange={e => set('name', e.target.value)} placeholder="John Doe" />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Email</label>
              <input className={styles.input} type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Role</label>
              <select className={styles.input} value={form.role} onChange={e => set('role', e.target.value)}>
                <option value="user">General User</option>
                <option value="lawyer">Lawyer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className={styles.group}>
              <label className={styles.label}>Password</label>
              <input className={styles.input} type="password" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" />
            </div>
            <button className={styles.btnPrimary} onClick={handleSignup}>Create Account</button>
          </>
        )}

        <hr className={styles.divider} />
        <div className={styles.demo}>
          Demo accounts:&nbsp;
          <span onClick={() => fillDemo('user@demo.com')}>User</span> ·&nbsp;
          <span onClick={() => fillDemo('lawyer@demo.com')}>Lawyer</span> ·&nbsp;
          <span onClick={() => fillDemo('admin@demo.com')}>Admin</span>
        </div>
      </div>
    </div>
  )
}
