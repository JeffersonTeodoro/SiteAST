import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Conectar ao MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB conectado com sucesso'))
  .catch(err => console.error('❌ Erro ao conectar MongoDB:', err));

// Rota de teste
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Sistema Completo ERP',
    version: '1.0.0',
    status: 'online'
  });
});

// Importar rotas de módulos dinamicamente
const modulesPath = path.join(__dirname, 'modules');
const modules = fs.readdirSync(modulesPath);

console.log('\n📦 Carregando módulos...');

for (const folder of modules) {
  const routeFile = path.join(modulesPath, folder, 'routes.js');
  
  if (fs.existsSync(routeFile)) {
    try {
      const routeModule = await import(`./modules/${folder}/routes.js`);
      app.use(`/api/${folder}`, routeModule.default);
      console.log(`   ✓ Módulo carregado: /api/${folder}`);
    } catch (error) {
      console.error(`   ✗ Erro ao carregar módulo ${folder}:`, error.message);
    }
  }
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}\n`);
});
