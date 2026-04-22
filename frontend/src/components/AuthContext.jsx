import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const DEMO_USERS = [
  { id: 1, name: 'Arjun Sharma',  email: 'user@demo.com',   password: 'demo123', role: 'user'   },
  { id: 2, name: 'Priya Mehta',   email: 'lawyer@demo.com', password: 'demo123', role: 'lawyer' },
  { id: 3, name: 'Rajesh Admin',  email: 'admin@demo.com',  password: 'demo123', role: 'admin'  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState(DEMO_USERS)

  function login(email, password) {
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password.')
    setUser(found)
    return found
  }

  function signup(name, email, password, role) {
    if (users.find(u => u.email === email)) throw new Error('Email already registered.')
    const newUser = { id: Date.now(), name, email, password, role }
    setUsers(prev => [...prev, newUser])
    setUser(newUser)
    return newUser
  }

  function logout() { setUser(null) }

  return (
    <AuthContext.Provider value={{ user, users, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
