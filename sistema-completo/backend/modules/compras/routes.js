import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'compras', 
    status: 'OK',
    descricao: 'Módulo de Compras'
  });
});

router.get('/pedidos', (req, res) => {
  res.json({ pedidos: [] });
});

export default router;
