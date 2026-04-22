import styles from './UI.module.css'

export function StatusBadge({ status }) {
  const map = {
    active:  { cls: 'badgeActive',   label: 'Active'   },
    pending: { cls: 'badgePending',  label: 'Pending'  },
    closed:  { cls: 'badgeClosed',   label: 'Closed'   },
    hearing: { cls: 'badgeHearing',  label: 'Hearing'  },
  }
  const { cls, label } = map[status] || { cls: 'badgeClosed', label: status }
  return <span className={`${styles.badge} ${styles[cls]}`}>{label}</span>
}

export function Toast({ message }) {
  return <div className={styles.toast}>{message}</div>
}

export function Toaster({ toasts }) {
  return (
    <div className={styles.toaster}>
      {toasts.map(t => <Toast key={t.id} message={t.message} />)}
    </div>
  )
}
