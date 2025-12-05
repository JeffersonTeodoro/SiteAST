import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Logo from '../../components/Logo'
import { useLogo } from '../../contexts/LogoContext'
import '../Login/login.css'

export default function Register() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmaSenha, setConfirmaSenha] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const { logoVariant, setLogoVariant } = useLogo()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    // Validações
    if (!nome || !email || !senha || !confirmaSenha) {
      setError('Todos os campos são obrigatórios')
      return
    }

    if (senha.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres')
      return
    }

    if (senha !== confirmaSenha) {
      setError('As senhas não coincidem')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome, email, senha })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao cadastrar')
      }

      setSuccess('Cadastro realizado com sucesso! Redirecionando...')
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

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
        <h1>Cadastro</h1>
        <p className="subtitle">Crie sua conta de acesso</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <label>
            Nome Completo
            <input
              type="text"
              placeholder="Seu nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />
          </label>

          <label>
            Email
            <input
              type="email"
              placeholder="seu@email.com"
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
                placeholder="Mínimo 6 caracteres"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                minLength={6}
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

          <label className="password-label">
            Confirmar Senha
            <div className="password-row">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Digite a senha novamente"
                value={confirmaSenha}
                onChange={(e) => setConfirmaSenha(e.target.value)}
                required
              />
            </div>
          </label>

          <button className="submit-btn" type="submit" disabled={loading}>
            {loading ? 'Cadastrando...' : 'Cadastrar'}
          </button>

          <div className="forgot-row" style={{textAlign: 'center', marginTop: 16}}>
            <Link to="/">Já tem conta? Faça login</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
