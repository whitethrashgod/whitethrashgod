import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MOCK_CASES } from '../components/mockData'
import { StatusBadge } from '../components/UI'
import styles from './Pages.module.css'

const SAMPLE_DOCS = ['Petition.pdf','Evidence_Bundle.pdf','Court_Notice.pdf','Agreement_Copy.pdf','Witness_Statement.pdf']

export default function CaseDetail() {
  const { id } = useParams()
  const nav = useNavigate()
  const [tab, setTab] = useState('details')
  const c = MOCK_CASES.find(x => x.id === id)

  if (!c) return <div className={styles.page}><div className={styles.body}><p>Case not found.</p></div></div>

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button className={styles.btn} onClick={() => nav('/cases')}>← Back</button>
          <h1 className={styles.title}>{c.title}</h1>
          <StatusBadge status={c.status} />
        </div>
        <p className={styles.subtitle}>{c.id} · Filed {c.filed}</p>
      </div>

      <div className={styles.body}>
        <div className={styles.detailGrid}>
          <div>
            <div className={styles.tabs}>
              {['details','documents','timeline'].map(t => (
                <button key={t} className={`${styles.tab} ${tab === t ? styles.activeTab : ''}`} onClick={() => setTab(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}{t === 'documents' ? ` (${c.docs})` : ''}
                </button>
              ))}
            </div>

            {tab === 'details' && (
              <div className={styles.card}>
                <div style={{ padding: '1.25rem' }}>
                  <p className={styles.desc}>{c.description}</p>
                  <div className={styles.sectionPill}>
                    <div className={styles.sectionPillLabel}>Applicable Legal Section</div>
                    <div>{c.section}</div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'documents' && (
              <div className={styles.card}>
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {SAMPLE_DOCS.slice(0, c.docs).map(d => (
                    <div key={d} className={styles.fileRow}>
                      <span>📄</span>
                      <div style={{ flex: 1 }}>
                        <div className={styles.fileName}>{d}</div>
                        <div className={styles.fileSize}>PDF · Added {c.filed}</div>
                      </div>
                      <button className={styles.btn}>Download</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'timeline' && (
              <ul className={styles.timeline}>
                {[
                  { icon: '📋', label: 'Case Filed',                  date: c.filed,          gold: false },
                  { icon: '✉',  label: 'Notice Issued to Respondent', date: '+5 days',         gold: false },
                  { icon: '👤', label: 'Lawyer Assigned',             date: '+10 days',        gold: false },
                  { icon: '📅', label: 'First Hearing Scheduled',     date: c.hearing || 'Pending', gold: true  },
                ].map((e, i) => (
                  <li key={i} className={styles.timelineItem}>
                    <div className={`${styles.timelineDot} ${e.gold ? styles.goldDotTl : ''}`}>{e.icon}</div>
                    <div>
                      <div className={styles.tlEvent}>{e.label}</div>
                      <div className={styles.tlDate}>{e.date}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <div className={styles.card} style={{ marginBottom: '1rem' }}>
              <div className={styles.cardHeader}><span className={styles.cardTitle}>Case Info</span></div>
              <div style={{ padding: '0 1.25rem' }}>
                {[
                  ['Case ID', <span className={styles.mono}>{c.id}</span>],
                  ['Court', c.court],
                  ['Judge', c.judge],
                  ['Section', c.section],
                  ['Hearing', <span className={styles.blueText}>{c.hearing || 'None scheduled'}</span>],
                  ['Client', c.client],
                ].map(([k, v]) => (
                  <div key={k} className={styles.infoRow}>
                    <span className={styles.infoKey}>{k}</span>
                    <span className={styles.infoVal}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <button
              className={`${styles.btn} ${styles.btnGold}`}
              style={{ width: '100%', padding: 10, fontSize: 14 }}
              onClick={() => nav('/chatbot')}
            >Ask AI About This Case ↗</button>
          </div>
        </div>
      </div>
    </div>
  )
}
