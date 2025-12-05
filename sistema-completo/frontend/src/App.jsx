import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import OrdemServico from './pages/OrdemServico'
import Login from './pages/Login'
import Register from './pages/Register'
import Logo from './components/Logo'
import { LogoProvider, useLogo } from './contexts/LogoContext'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Cadastros from './pages/Cadastros'
import Financeiro from './pages/Financeiro'
import Compras from './pages/Compras'
import PDV from './pages/PDV'
import Vendas from './pages/Vendas'
import Estoque from './pages/Estoque'
import NotaFiscal from './pages/NotaFiscal'
import Configuracoes from './pages/Configuracoes'
import Notificacoes from './pages/Notificacoes'
import Credenciais from './pages/Credenciais'
import Relatorios from './pages/Relatorios'

function SidebarHeader() {
  const { logoVariant, setLogoVariant } = useLogo()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:16}}>
        <Logo variant={logoVariant} className="app-logo" />
        <h2>Sistema ERP</h2>
      </div>
      {user && (
        <div style={{fontSize:13,color:'#666',marginBottom:12,padding:'8px 0',borderBottom:'1px solid #e0e0e0'}}>
          <div style={{marginBottom:4}}>👤 {user.nome}</div>
          <button 
            onClick={handleLogout}
            style={{
              background:'#dc3545',
              color:'#fff',
              border:'none',
              padding:'6px 12px',
              borderRadius:4,
              cursor:'pointer',
              fontSize:12,
              width:'100%'
            }}
          >
            Sair
          </button>
        </div>
      )}
    </div>
  )
}

function AppContent() {
  const { user } = useAuth()

  // Se não estiver logado, renderiza apenas o conteúdo de login/cadastro sem sidebar
  if (!user) {
    return (
      <div style={{width: '100%', minHeight: '100vh'}}>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
    )
  }

  // Se estiver logado, renderiza com sidebar
  return (
    <div className="app-container">
      <nav className="sidebar">
        <SidebarHeader />
        <ul>
          <li><Link to="/dashboard">📊 Dashboard</Link></li>
          <li><Link to="/ordem-servico">🔧 Ordem de Serviço</Link></li>
          <li><Link to="/cadastros">📁 Cadastros</Link></li>
          <li><Link to="/financeiro">💲 Financeiro</Link></li>
          <li><Link to="/compras">🛒 Compras</Link></li>
          <li><Link to="/pdv">🧾 Ponto de Venda (PDV)</Link></li>
          <li><Link to="/vendas">🏪 Vendas</Link></li>
          <li><Link to="/estoque">📦 Estoque</Link></li>
          <li><Link to="/nota-fiscal">📋 Nota Fiscal</Link></li>
          <li><Link to="/configuracoes">⚙️ Configurações</Link></li>
          <li><Link to="/notificacoes">🔔 Notificações</Link></li>
          <li><Link to="/credenciais">🎫 Credenciais</Link></li>
          <li><Link to="/relatorios">📄 Relatórios</Link></li>
          <li><Link to="/telecontrol">📡 Telecontrol</Link></li>
        </ul>
      </nav>
      
      <main className="main-content">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ordem-servico" element={<OrdemServico />} />
          <Route path="/cadastros" element={<Cadastros />} />
          <Route path="/financeiro" element={<Financeiro />} />
          <Route path="/compras" element={<Compras />} />
          <Route path="/pdv" element={<PDV />} />
          <Route path="/vendas" element={<Vendas />} />
          <Route path="/estoque" element={<Estoque />} />
          <Route path="/nota-fiscal" element={<NotaFiscal />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="/notificacoes" element={<Notificacoes />} />
          <Route path="/credenciais" element={<Credenciais />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <LogoProvider>
        <AppContent />
      </LogoProvider>
    </AuthProvider>
  )
}

export default App
