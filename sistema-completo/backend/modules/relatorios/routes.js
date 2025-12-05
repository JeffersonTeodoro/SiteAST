import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'relatorios', 
    status: 'OK',
    descricao: 'Módulo de Relatórios'
  });
});

router.get('/vendas', (req, res) => {
  res.json({ relatorio: 'vendas', dados: [] });
});

router.get('/financeiro', (req, res) => {
  res.json({ relatorio: 'financeiro', dados: [] });
});

router.get('/estoque', (req, res) => {
  res.json({ relatorio: 'estoque', dados: [] });
});

export default router;
