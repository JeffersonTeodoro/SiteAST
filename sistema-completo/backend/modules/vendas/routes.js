import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'vendas', 
    status: 'OK',
    descricao: 'Módulo de Vendas'
  });
});

router.get('/list', (req, res) => {
  res.json({ vendas: [] });
});

export default router;
