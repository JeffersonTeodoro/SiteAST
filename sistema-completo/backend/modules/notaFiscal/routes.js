import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'notaFiscal', 
    status: 'OK',
    descricao: 'Módulo de Nota Fiscal'
  });
});

router.post('/emitir', (req, res) => {
  res.json({ message: 'Nota fiscal emitida' });
});

router.get('/list', (req, res) => {
  res.json({ notas: [] });
});

export default router;
