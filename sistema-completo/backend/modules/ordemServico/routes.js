import { Router } from 'express';
const router = Router();

router.get('/', (req, res) => {
  res.json({ 
    modulo: 'ordemServico', 
    status: 'OK',
    descricao: 'Módulo de Ordem de Serviço'
  });
});

router.get('/list', (req, res) => {
  res.json({ ordens: [] });
});

router.post('/', (req, res) => {
  res.json({ message: 'OS criada com sucesso' });
});

export default router;
