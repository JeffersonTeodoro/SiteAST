import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'pdv', 
    status: 'OK',
    descricao: 'Módulo PDV - Ponto de Venda'
  });
});

router.post('/venda', (req, res) => {
  res.json({ message: 'Venda registrada' });
});

export default router;
