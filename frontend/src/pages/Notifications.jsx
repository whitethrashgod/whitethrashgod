import { useState } from 'react'
import { MOCK_NOTIFICATIONS } from '../components/mockData'
import styles from './Pages.module.css'

export default function Notifications({ onNotifChange }) {
  const [notifs, setNotifs] = useState(MOCK_NOTIFICATIONS)

  function markRead(id) {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
    onNotifChange(notifs.filter(n => !n.read && n.id !== id).length)
  }

  function markAll() {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })))
    onNotifChange(0)
  }

  const unread = notifs.filter(n => !n.read).length

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>{unread} unread</p>
        </div>
        {unread > 0 && (
          <button className={styles.btn} onClick={markAll}>Mark all read</button>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.card}>
          {notifs.map(n => (
            <div key={n.id} className={`${styles.notifItem} ${!n.read ? styles.unread : ''}`}>
              <div className={`${styles.notifDot} ${n.read ? styles.dotRead : ''}`} />
              <div style={{ flex: 1 }}>
                <div className={styles.notifTitle}>{n.title}</div>
                <div className={styles.notifDesc}>{n.desc}</div>
                <div className={styles.notifTime}>{n.time}</div>
              </div>
              {!n.read && (
                <button className={styles.btn} style={{ fontSize: 11, padding: '4px 10px', flexShrink: 0 }} onClick={() => markRead(n.id)}>
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
