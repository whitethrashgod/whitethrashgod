import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'
import styles from './Sidebar.module.css'

const NAV = [
  { path: '/dashboard',      icon: '▦', label: 'Dashboard',      section: 'main' },
  { path: '/cases',          icon: '📁', label: 'My Cases',       section: 'main' },
  { path: '/upload',         icon: '↑',  label: 'Upload Case',    section: 'main' },
  { path: '/chatbot',        icon: '💬', label: 'AI Assistant',   section: 'tools' },
  { path: '/notifications',  icon: '🔔', label: 'Notifications',  section: 'tools', badge: true },
  { path: '/admin',          icon: '⚙',  label: 'User Management',section: 'admin', adminOnly: true },
]

export default function Sidebar({ unreadCount }) {
  const nav = useNavigate()
  const loc = useLocation()
  const { user, logout } = useAuth()

  function handleLogout() { logout(); nav('/') }

  const initials = user?.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⚖</div>
          <span className={styles.logoText}>LexManager</span>
        </div>
      </div>

      <nav className={styles.nav}>
        {['main', 'tools', ...(user?.role === 'admin' ? ['admin'] : [])].map(section => {
          const items = NAV.filter(n => n.section === section && (!n.adminOnly || user?.role === 'admin'))
          if (!items.length) return null
          return (
            <div key={section}>
              <div className={styles.sectionLabel}>{section}</div>
              {items.map(item => (
                <button
                  key={item.path}
                  className={`${styles.navItem} ${loc.pathname === item.path ? styles.active : ''}`}
                  onClick={() => nav(item.path)}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  {item.label}
                  {item.badge && unreadCount > 0 && (
                    <span className={styles.badge}>{unreadCount}</span>
                  )}
                </button>
              ))}
            </div>
          )
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.userPill}>
          <div className={styles.avatar}>{initials}</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>{user?.name}</div>
            <div className={styles.userRole}>{user?.role}</div>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout} title="Logout">⇤</button>
        </div>
      </div>
    </aside>
  )
}
