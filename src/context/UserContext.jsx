import { createContext, useContext, useState } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('gestaopro_users') || '[]')
    } catch {
      return []
    }
  })

  const [toast, setToast] = useState(null)

  function addUser(user) {
    const updated = [...users, { ...user, id: Date.now() }]
    setUsers(updated)
    localStorage.setItem('gestaopro_users', JSON.stringify(updated))
  }

  function removeUser(id) {
    const updated = users.filter(u => u.id !== id)
    setUsers(updated)
    localStorage.setItem('gestaopro_users', JSON.stringify(updated))
  }

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(null), 2800)
  }

  return (
    <UserContext.Provider value={{ users, addUser, removeUser, showToast }}>
      {children}
      {toast && <div className="toast">{toast}</div>}
    </UserContext.Provider>
  )
}

export function useUsers() {
  return useContext(UserContext)
}
