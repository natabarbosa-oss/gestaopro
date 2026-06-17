import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from '../context/UserContext'
import { fetchUsers } from '../services/api'

export default function Inicio() {
  const { users } = useUsers()
  const navigate = useNavigate()
  const [apiUsers, setApiUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchUsers()
      .then(data => {
        setApiUsers(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  function getInitials(name) {
    return name
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase()
  }

  return (
    <main className="page">
      <h1 className="page-title">Bem-vindo ao GestãoPro</h1>
      <p className="page-subtitle">Aplicação de gerenciamento integrada com API REST</p>

      <div className="hero-banner">
        <h3>Sobre este projeto</h3>
        <p>
          Aplicação React com navegação entre páginas (React Router), formulário controlado
          com validação, listagem dinâmica com filtros, gerenciamento de estado compartilhado
          via Context API e integração com a API REST pública JSONPlaceholder.
        </p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <p className="metric-label">Cadastros locais</p>
          <p className="metric-value">{users.length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Usuários da API</p>
          <p className="metric-value">{loading ? '—' : apiUsers.length}</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">Páginas</p>
          <p className="metric-value">3</p>
        </div>
        <div className="metric-card">
          <p className="metric-label">API REST</p>
          <p className="metric-value" style={{ fontSize: '13px', paddingTop: '6px' }}>
            JSONPlaceholder
          </p>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Usuários da API (preview)</h2>

        {loading && <p className="loading-text">Carregando...</p>}

        {error && (
          <p className="loading-text" style={{ color: '#dc2626' }}>
            Não foi possível conectar à API.
          </p>
        )}

        {!loading && !error && (
          <>
            <div className="api-list">
              {apiUsers.slice(0, 4).map(u => (
                <div className="api-item" key={u.id}>
                  <div className="api-avatar">{getInitials(u.name)}</div>
                  <div>
                    <p className="api-name">{u.name}</p>
                    <p className="api-sub">{u.email} · {u.company?.name}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="api-more">
              E mais {apiUsers.length - 4} usuários.{' '}
              <span onClick={() => navigate('/listagem')}>Ver todos →</span>
            </p>
          </>
        )}
      </div>
    </main>
  )
}
