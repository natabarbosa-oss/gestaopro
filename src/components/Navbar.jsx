import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        ⚡ GestãoPro
      </NavLink>

      <NavLink
        to="/"
        end
        className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
      >
        Início
      </NavLink>

      <NavLink
        to="/cadastro"
        className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
      >
        Cadastro
      </NavLink>

      <NavLink
        to="/listagem"
        className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
      >
        Listagem
      </NavLink>
    </nav>
  )
}
