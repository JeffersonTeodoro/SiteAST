import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../../components/Logo'
import { useLogo } from '../../contexts/LogoContext'
import { useAuth } from '../../contexts/AuthContext'
import './login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { logoVariant, setLogoVariant } = useLogo()
  const { login, user } = useAuth()
  const navigate = useNavigate()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, senha: password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao fazer login')
      }

      // Salva dados do usuário via contexto
      login(data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Se já estiver logado, redireciona
    if (user) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  return (
    <div className="login-page">
      <header className="login-header">
        <Logo variant={logoVariant} className="login-logo" />
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <label className="logo-variant-label">
            <select
              className="logo-variant-select"
              value={logoVariant}
              onChange={(e) => setLogoVariant(e.target.value)}
              aria-label="Escolher variação do logo"
            >
              <option value="horizontal">Horizontal</option>
              <option value="colorful">Colorful</option>
              <option value="mono">Mono</option>
              <option value="icon">Icon</option>
            </select>
          </label>
          <div className="lang-cta">Português</div>
        </div>
      </header>

      <div className="login-card">
        <h1>Login</h1>
        <p className="subtitle">Entre com Seus dados de Acesso</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Email
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="password-label">
            Senha
            <div className="password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword((s) => !s)}
                aria-label="Mostrar senha"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </label>

          <div className="forgot-row">
            <a href="#">Esqueceu sua senha?</a>
          </div>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>

          <div className="forgot-row" style={{textAlign: 'center', marginTop: 16}}>
            <Link to="/register">Não tem conta? Cadastre-se</Link>
          </div>
        </form>
      </div>

    </div>
  )
}
