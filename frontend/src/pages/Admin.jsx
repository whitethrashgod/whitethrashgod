import { useAuth } from '../components/AuthContext'
import { MOCK_CASES } from '../components/mockData'
import { StatusBadge } from '../components/UI'
import styles from './Pages.module.css'

export default function Admin({ onToast }) {
  const { users, user } = useAuth()

  if (user?.role !== 'admin') {
    return (
      <div className={styles.page}>
        <div className={styles.body}><p style={{ color: 'var(--red)' }}>Access denied. Admin only.</p></div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>User Management</h1>
          <p className={styles.subtitle}>{users.length} registered users</p>
        </div>
      </div>
      <div className={styles.body}>
        <div className={styles.card}>
          <table className={styles.table}>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Cases</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(u => {
                const initials = u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
                const caseCount = MOCK_CASES.filter(c => c.client === u.name).length
                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: 'linear-gradient(135deg,var(--gold),var(--gold3))',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 11, fontWeight: 500, color: '#000', flexShrink: 0
                        }}>{initials}</div>
                        {u.name}
                      </div>
                    </td>
                    <td style={{ color: 'var(--text3)' }}>{u.email}</td>
                    <td><StatusBadge status={u.role === 'admin' ? 'pending' : u.role === 'lawyer' ? 'active' : 'closed'} /></td>
                    <td>{caseCount}</td>
                    <td>
                      <button
                        className={styles.btn}
                        style={{ fontSize: 11, padding: '4px 10px' }}
                        onClick={() => onToast('Edit user coming soon!')}
                      >Edit</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
