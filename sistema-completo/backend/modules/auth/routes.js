import express from 'express'
import User from '../../models/User.js'

const router = express.Router()

// Registro de novo usuário
router.post('/register', async (req, res) => {
  try {
    const { nome, email, senha } = req.body

    // Validações básicas
    if (!nome || !email || !senha) {
      return res.status(400).json({ 
        error: 'Nome, email e senha são obrigatórios' 
      })
    }

    if (senha.length < 6) {
      return res.status(400).json({ 
        error: 'A senha deve ter no mínimo 6 caracteres' 
      })
    }

    // Verifica se usuário já existe
    const usuarioExistente = await User.findOne({ email })
    if (usuarioExistente) {
      return res.status(400).json({ 
        error: 'Email já cadastrado' 
      })
    }

    // Cria novo usuário
    const novoUsuario = new User({
      nome,
      email,
      senha
    })

    await novoUsuario.save()

    res.status(201).json({
      message: 'Usuário cadastrado com sucesso',
      user: {
        id: novoUsuario._id,
        nome: novoUsuario.nome,
        email: novoUsuario.email
      }
    })
  } catch (error) {
    console.error('Erro no registro:', error)
    res.status(500).json({ error: 'Erro ao cadastrar usuário' })
  }
})

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body

    if (!email || !senha) {
      return res.status(400).json({ 
        error: 'Email e senha são obrigatórios' 
      })
    }

    // Busca usuário
    const usuario = await User.findOne({ email })
    if (!usuario) {
      return res.status(401).json({ 
        error: 'Email ou senha inválidos' 
      })
    }

    // Verifica se está ativo
    if (!usuario.ativo) {
      return res.status(401).json({ 
        error: 'Usuário inativo' 
      })
    }

    // Verifica senha
    const senhaValida = await usuario.compararSenha(senha)
    if (!senhaValida) {
      return res.status(401).json({ 
        error: 'Email ou senha inválidos' 
      })
    }

    res.json({
      message: 'Login realizado com sucesso',
      user: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email
      }
    })
  } catch (error) {
    console.error('Erro no login:', error)
    res.status(500).json({ error: 'Erro ao realizar login' })
  }
})

export default router
