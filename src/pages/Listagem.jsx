import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from '../context/UserContext'
import { fetchUsers } from '../services/api'

export default function Listagem() {
  const { users, removeUser, showToast } = useUsers()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [filterCargo, setFilterCargo] = useState('')

  const [apiUsers, setApiUsers] = useState([])
  const [apiLoading, setApiLoading] = useState(true)
  const [apiError, setApiError] = useState(false)

  useEffect(() => {
    fetchUsers()
      .then(data => {
        setApiUsers(data)
        setApiLoading(false)
      })
      .catch(() => {
        setApiError(true)
        setApiLoading(false)
      })
  }, [])

  function handleDelete(id) {
    removeUser(id)
    showToast('🗑️ Usuário removido.')
  }

  const filtered = users.filter(u => {
    const q = search.toLowerCase()
    const matchSearch =
      !q || u.nome.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    const matchCargo = !filterCargo || u.cargo === filterCargo

    return matchSearch && matchCargo
  })

  const cargosUnicos = [...new Set(users.map(u => u.cargo))]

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
      <h1 className="page-title">Listagem de Usuários</h1>
      <p className="page-subtitle">
        {users.length} cadastro(s) local(is) · dados também consumidos da API REST
      </p>

      {/* ── Cadastros locais ── */}
      <div className="card">
        <h2 className="card-title">Cadastros locais</h2>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Buscar por nome ou e-mail..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select value={filterCargo} onChange={e => setFilterCargo(e.target.value)}>
            <option value="">Todos os cargos</option>
            {cargosUnicos.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {users.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <p>
              Nenhum cadastro ainda.{' '}
              <span className="empty-link" onClick={() => navigate('/cadastro')}>
                Adicionar agora
              </span>
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum resultado para os filtros aplicados.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome / E-mail</th>
                  <th>Cargo</th>
                  <th>Departamento</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td>
                      <p className="td-name">{u.nome}</p>
                      <p className="td-sub">{u.email}</p>
                    </td>
                    <td>{u.cargo}</td>
                    <td>{u.departamento}</td>
                    <td><span className="badge badge-success">Ativo</span></td>
                    <td>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(u.id)}
                        aria-label="Remover usuário"
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Dados da API REST ── */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h2 className="card-title">Usuários da API REST</h2>
        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '1rem' }}>
          Consumido de: jsonplaceholder.typicode.com/users
        </p>

        {apiLoading && <p className="loading-text">Carregando dados da API...</p>}

        {apiError && (
          <p className="loading-text" style={{ color: '#dc2626' }}>
            Erro ao conectar à API. Verifique sua conexão.
          </p>
        )}

        {!apiLoading && !apiError && (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Empresa</th>
                  <th>Cidade</th>
                </tr>
              </thead>
              <tbody>
                {apiUsers.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div className="api-avatar" style={{ width: 32, height: 32, fontSize: '11px', flexShrink: 0 }}>
                          {getInitials(u.name)}
                        </div>
                        <div>
                          <p className="td-name">{u.name}</p>
                          <p className="td-sub">@{u.username}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: '13px' }}>{u.email}</td>
                    <td style={{ fontSize: '13px' }}>{u.company?.name}</td>
                    <td>
                      <span className="badge badge-info">{u.address?.city}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
