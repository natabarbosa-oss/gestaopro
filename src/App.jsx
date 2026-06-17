import { Routes, Route } from 'react-router-dom'
import { UserProvider } from './context/UserContext'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Cadastro from './pages/Cadastro'
import Listagem from './pages/Listagem'

export default function App() {
  return (
    <UserProvider>
      <div style={{ minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/listagem" element={<Listagem />} />
        </Routes>
      </div>
    </UserProvider>
  )
}
