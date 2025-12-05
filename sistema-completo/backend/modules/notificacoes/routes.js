import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'notificacoes', 
    status: 'OK',
    descricao: 'Módulo de Notificações'
  });
});

router.get('/list', (req, res) => {
  res.json({ notificacoes: [] });
});

export default router;
