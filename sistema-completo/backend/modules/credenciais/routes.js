import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'credenciais', 
    status: 'OK',
    descricao: 'Módulo de Credenciais'
  });
});

router.post('/login', (req, res) => {
  res.json({ token: 'example-token' });
});

router.post('/refresh', (req, res) => {
  res.json({ token: 'new-token' });
});

export default router;
