import { useNavigate } from 'react-router-dom'
import { useAuth } from '../components/AuthContext'
import { MOCK_CASES } from '../components/mockData'
import { StatusBadge } from '../components/UI'
import styles from './Pages.module.css'

export default function Cases() {
  const { user } = useAuth()
  const nav = useNavigate()
  const cases = MOCK_CASES.filter(c => user?.role !== 'user' || c.client === user?.name)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Cases</h1>
          <p className={styles.subtitle}>{cases.length} cases found</p>
        </div>
        <button className={`${styles.btn} ${styles.btnGold}`} onClick={() => nav('/upload')}>+ New Case</button>
      </div>
      <div className={styles.body}>
        <div className={styles.card}>
          <table className={styles.table}>
            <thead><tr><th>Case ID</th><th>Title</th><th>Client</th><th>Court</th><th>Hearing Date</th><th>Status</th></tr></thead>
            <tbody>
              {cases.map(c => (
                <tr key={c.id} onClick={() => nav(`/cases/${c.id}`)} className={styles.clickRow}>
                  <td className={styles.mono}>{c.id}</td>
                  <td className={styles.bold}>{c.title}</td>
                  <td>{c.client}</td>
                  <td className={styles.small}>{c.court}</td>
                  <td className={styles.blueText}>{c.hearing || '—'}</td>
                  <td><StatusBadge status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
