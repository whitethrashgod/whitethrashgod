import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../components/AuthContext'
import styles from './Chatbot.module.css'

const GROQ_API = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL    = 'llama-3.3-70b-versatile'   // free on Groq

const SUGGESTIONS = [
  'What documents are needed for a property dispute?',
  'Explain Section 138 of the Negotiable Instruments Act',
  'How long does a consumer forum case typically take?',
  'What is the limitation period for filing a civil suit?',
  'Explain the process for filing an Industrial Dispute case',
]

function TypingDots() {
  return (
    <span className={styles.typingDots}>
      <span /><span /><span />
    </span>
  )
}

export default function Chatbot() {
  const { user } = useAuth()
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('groq_key') || '')
  const [keyInput, setKeyInput] = useState('')
  const [keySaved, setKeySaved] = useState(!!localStorage.getItem('groq_key'))
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Namaste! I'm your AI Legal Assistant powered by **Llama 3** (via Groq). I can help you understand Indian legal sections, suggest required documents, explain legal terms, and answer case-related queries.\n\nHow can I assist you today?`,
      confidence: 98
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const bottomRef = useRef()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  function saveKey() {
    if (!keyInput.startsWith('gsk_')) {
      alert('Groq API keys start with "gsk_". Get one free at console.groq.com')
      return
    }
    localStorage.setItem('groq_key', keyInput)
    setApiKey(keyInput)
    setKeySaved(true)
  }

  function clearKey() {
    localStorage.removeItem('groq_key')
    setApiKey(''); setKeyInput(''); setKeySaved(false)
  }

  async function send(text) {
    const msg = text || input.trim()
    if (!msg || loading) return
    if (!apiKey) { alert('Please enter your Groq API key first.'); return }

    setInput('')
    setShowSuggestions(false)
    setMessages(prev => [...prev, { role: 'user', content: msg }])
    setLoading(true)

    const history = [
      ...messages.map(m => ({ role: m.role, content: m.content })),
      { role: 'user', content: msg }
    ]

    try {
      const res = await fetch(GROQ_API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1024,
          temperature: 0.6,
          messages: [
            {
              role: 'system',
              content: `You are an expert Indian legal assistant embedded in LexManager, a legal case management platform. The current user is ${user?.name} (role: ${user?.role}). Provide clear, concise, and practical legal guidance focused on Indian law — covering relevant acts, sections, procedures, required documents, and timelines. Always be professional and helpful. End every response with [CONFIDENCE: X%] where X is a number between 72 and 97.`
            },
            ...history
          ]
        })
      })

      const data = await res.json()

      if (data.error) throw new Error(data.error.message)

      const raw = data.choices?.[0]?.message?.content || 'No response received.'
      const confMatch = raw.match(/\[CONFIDENCE:\s*(\d+)%\]/i)
      const confidence = confMatch ? parseInt(confMatch[1]) : 85
      const content = raw.replace(/\[CONFIDENCE:\s*\d+%\]/i, '').trim()

      setMessages(prev => [...prev, { role: 'assistant', content, confidence }])
    } catch (e) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `**Error:** ${e.message}\n\nPlease check your Groq API key. Get a free key at [console.groq.com](https://console.groq.com).`,
        confidence: null,
        isError: true
      }])
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  function renderContent(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br/>')
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>AI Legal Assistant</h1>
          <p className={styles.subtitle}>Powered by Llama 3.3 70B via Groq · Free API</p>
        </div>
        <div className={styles.modelBadge}>
          <span className={styles.modelDot} />
          llama-3.3-70b
        </div>
      </div>

      {!keySaved ? (
        <div className={styles.keyBanner}>
          <div className={styles.keyBannerTitle}>🔑 Enter your free Groq API key to enable the AI assistant</div>
          <div className={styles.keyBannerSub}>
            Get a free key (no credit card) at{' '}
            <a href="https://console.groq.com" target="_blank" rel="noreferrer">console.groq.com</a>
            {' '}→ API Keys → Create API Key
          </div>
          <div className={styles.keyRow}>
            <input
              className={styles.keyInput}
              type="password"
              placeholder="gsk_xxxxxxxxxxxxxxxxxxxx"
              value={keyInput}
              onChange={e => setKeyInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && saveKey()}
            />
            <button className={styles.saveBtn} onClick={saveKey}>Save Key</button>
          </div>
        </div>
      ) : (
        <div className={styles.keyActive}>
          <span>✓ Groq API key active · Llama 3.3 70B</span>
          <button className={styles.clearKeyBtn} onClick={clearKey}>Change key</button>
        </div>
      )}

      <div className={styles.chatArea}>
        <div className={styles.messages}>
          {messages.map((m, i) => (
            <div key={i} className={`${styles.msgRow} ${m.role === 'user' ? styles.userRow : ''}`}>
              <div className={`${styles.avatar} ${m.role === 'assistant' ? styles.aiAvatar : styles.userAvatar}`}>
                {m.role === 'assistant' ? '⚖' : user?.name?.[0] || 'U'}
              </div>
              <div>
                <div
                  className={`${styles.bubble} ${m.role === 'user' ? styles.userBubble : styles.aiBubble} ${m.isError ? styles.errorBubble : ''}`}
                  dangerouslySetInnerHTML={{ __html: renderContent(m.content) }}
                />
                {m.role === 'assistant' && m.confidence && (
                  <div className={styles.confidence}>
                    <div className={styles.confBar}>
                      <div className={styles.confFill} style={{ width: `${m.confidence}%` }} />
                    </div>
                    {m.confidence}% confidence
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className={styles.msgRow}>
              <div className={`${styles.avatar} ${styles.aiAvatar}`}>⚖</div>
              <div className={`${styles.bubble} ${styles.aiBubble}`}><TypingDots /></div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {showSuggestions && (
          <div className={styles.suggestions}>
            {SUGGESTIONS.map(s => (
              <button key={s} className={styles.chip} onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}

        <div className={styles.inputArea}>
          <div className={styles.inputRow}>
            <textarea
              className={styles.textInput}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a legal question... (Enter to send, Shift+Enter for new line)"
              rows={1}
              disabled={loading || !keySaved}
            />
            <button
              className={styles.sendBtn}
              onClick={() => send()}
              disabled={loading || !keySaved || !input.trim()}
            >
              {loading ? '...' : 'Send ↗'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
