import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'estoque', 
    status: 'OK',
    descricao: 'Módulo de Estoque'
  });
});

router.get('/produtos', (req, res) => {
  res.json({ produtos: [] });
});

router.get('/movimentacoes', (req, res) => {
  res.json({ movimentacoes: [] });
});

export default router;
