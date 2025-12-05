import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'cadastros', 
    status: 'OK',
    descricao: 'Módulo de Cadastros'
  });
});

router.get('/clientes', (req, res) => {
  res.json({ clientes: [] });
});

router.get('/fornecedores', (req, res) => {
  res.json({ fornecedores: [] });
});

export default router;
