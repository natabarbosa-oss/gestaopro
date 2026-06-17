import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUsers } from '../context/UserContext'

const CARGOS = [
  'Desenvolvedor Frontend',
  'Desenvolvedor Backend',
  'Designer UX/UI',
  'Product Manager',
  'DevOps Engineer',
  'Data Analyst',
  'QA Engineer',
]

const initialForm = {
  nome: '',
  email: '',
  cargo: '',
  departamento: '',
  observacoes: '',
}

const initialErrors = {
  nome: '',
  email: '',
  cargo: '',
  departamento: '',
}

export default function Cadastro() {
  const { addUser, showToast } = useUsers()
  const navigate = useNavigate()

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState(initialErrors)
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Limpa erro do campo ao digitar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  function validate() {
    const newErrors = { ...initialErrors }
    let valid = true

    if (!form.nome.trim() || form.nome.trim().length < 3) {
      newErrors.nome = 'Nome deve ter ao menos 3 caracteres.'
      valid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim() || !emailRegex.test(form.email)) {
      newErrors.email = 'Informe um e-mail válido.'
      valid = false
    }

    if (!form.cargo) {
      newErrors.cargo = 'Selecione um cargo.'
      valid = false
    }

    if (!form.departamento.trim() || form.departamento.trim().length < 2) {
      newErrors.departamento = 'Informe o departamento (mín. 2 caracteres).'
      valid = false
    }

    setErrors(newErrors)
    return valid
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    // Simula delay de envio (como seria com API real)
    setTimeout(() => {
      addUser({
        nome: form.nome.trim(),
        email: form.email.trim(),
        cargo: form.cargo,
        departamento: form.departamento.trim(),
        observacoes: form.observacoes.trim(),
      })
      showToast('✅ Usuário cadastrado com sucesso!')
      setSubmitting(false)
      navigate('/listagem')
    }, 500)
  }

  function handleClear() {
    setForm(initialForm)
    setErrors(initialErrors)
  }

  return (
    <main className="page">
      <h1 className="page-title">Cadastro de Usuário</h1>
      <p className="page-subtitle">Preencha os campos abaixo para adicionar um novo usuário</p>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="nome">Nome completo *</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex: João Silva"
              className={errors.nome ? 'error-input' : ''}
            />
            {errors.nome && <span className="error-msg">{errors.nome}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="email">E-mail *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Ex: joao@empresa.com"
              className={errors.email ? 'error-input' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="cargo">Cargo *</label>
            <select
              id="cargo"
              name="cargo"
              value={form.cargo}
              onChange={handleChange}
              className={errors.cargo ? 'error-input' : ''}
            >
              <option value="">Selecione um cargo</option>
              {CARGOS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.cargo && <span className="error-msg">{errors.cargo}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="departamento">Departamento *</label>
            <input
              type="text"
              id="departamento"
              name="departamento"
              value={form.departamento}
              onChange={handleChange}
              placeholder="Ex: Tecnologia"
              className={errors.departamento ? 'error-input' : ''}
            />
            {errors.departamento && <span className="error-msg">{errors.departamento}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="observacoes">Observações</label>
            <textarea
              id="observacoes"
              name="observacoes"
              value={form.observacoes}
              onChange={handleChange}
              placeholder="Informações adicionais (opcional)"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn" onClick={handleClear}>
              Limpar
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Salvando...' : 'Salvar usuário'}
            </button>
          </div>

        </form>
      </div>
    </main>
  )
}
