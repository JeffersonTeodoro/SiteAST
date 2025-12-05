import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'financeiro', 
    status: 'OK',
    descricao: 'Módulo Financeiro'
  });
});

router.get('/contas', (req, res) => {
  res.json({ contas: [] });
});

router.get('/lancamentos', (req, res) => {
  res.json({ lancamentos: [] });
});

export default router;
