import { useNavigate } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { MOCK_CASES } from '../components/mockData'
import { StatusBadge } from '../components/UI'
import styles from './Pages.module.css'

export default function Dashboard() {
  const { user } = useAuth()
  const nav = useNavigate()
  const cases = MOCK_CASES.filter(c => user?.role !== 'user' || c.client === user?.name)
  const active  = cases.filter(c => c.status === 'active').length
  const pending = cases.filter(c => c.status === 'pending').length
  const hearing = cases.filter(c => c.status === 'hearing').length
  const closed  = cases.filter(c => c.status === 'closed').length

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>Welcome back, {user?.name}</p>
        </div>
        <button className={`${styles.btn} ${styles.btnGold}`} onClick={() => nav('/upload')}>+ New Case</button>
      </div>

      <div className={styles.body}>
        <div className={styles.statsGrid}>
          <div className={styles.stat}><div className={styles.statLabel}>Total Cases</div><div className={styles.statVal}>{cases.length}</div><div className={styles.statSub}>All time</div></div>
          <div className={styles.stat}><div className={styles.statLabel}>Active</div><div className={`${styles.statVal} ${styles.green}`}>{active}</div><div className={styles.statSub}>In progress</div></div>
          <div className={styles.stat}><div className={styles.statLabel}>Upcoming Hearings</div><div className={`${styles.statVal} ${styles.blue}`}>{hearing + pending}</div><div className={styles.statSub}>Scheduled</div></div>
          <div className={styles.stat}><div className={styles.statLabel}>Resolved</div><div className={`${styles.statVal} ${styles.muted}`}>{closed}</div><div className={styles.statSub}>Closed</div></div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>Recent Cases</span>
            <button className={styles.btn} onClick={() => nav('/cases')}>View all →</button>
          </div>
          <table className={styles.table}>
            <thead><tr><th>Case ID</th><th>Title</th><th>Section</th><th>Hearing</th><th>Status</th></tr></thead>
            <tbody>
              {cases.slice(0, 4).map(c => (
                <tr key={c.id} onClick={() => nav(`/cases/${c.id}`)} className={styles.clickRow}>
                  <td className={styles.mono}>{c.id}</td>
                  <td className={styles.bold}>{c.title}</td>
                  <td className={styles.small}>{c.section}</td>
                  <td className={styles.blueText}>{c.hearing || '—'}</td>
                  <td><StatusBadge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}><span className={styles.cardTitle}>Upcoming Hearings</span></div>
          {cases.filter(c => c.hearing).map(c => (
            <div key={c.id} className={styles.notifItem}>
              <div className={styles.goldDot} />
              <div>
                <div className={styles.notifTitle}>{c.title}</div>
                <div className={styles.notifDesc}>{c.court} · {c.judge}</div>
                <div className={styles.notifDate}>📅 {c.hearing}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
