# Sistema Completo ERP

Sistema ERP completo com frontend React + Vite e backend Node.js + Express + MongoDB.

## 🎯 Módulos do Sistema

### Frontend (React + Vite)
- ✅ **Ordem de Serviço** - Gerenciamento de OS
- ✅ **Cadastros** - Clientes, fornecedores, produtos
- ✅ **Financeiro** - Gestão financeira e contas
- ✅ **Compras** - Gestão de compras e pedidos
- ✅ **PDV** - Ponto de Venda
- ✅ **Vendas** - Gestão de vendas
- ✅ **Estoque** - Controle de estoque
- ✅ **Nota Fiscal** - Emissão e gestão de NF
- ✅ **Configurações** - Configurações do sistema
- ✅ **Notificações** - Central de notificações
- ✅ **Credenciais** - Autenticação e acessos
- ✅ **Relatórios** - Geração de relatórios

### Backend (Node.js + Express)
- ✅ Arquitetura modular
- ✅ 12 módulos com rotas independentes
- ✅ Auto-carregamento de módulos
- ✅ Integração com MongoDB
- ✅ API RESTful

## 📋 Pré-requisitos

1. **Node.js** (versão 18 ou superior)
   - Download: https://nodejs.org/

2. **MongoDB**
   - Download: https://www.mongodb.com/try/download/community
   - Ou use MongoDB Atlas (cloud)

## 🚀 Instalação

### 1. Instalar dependências do Backend

```powershell
cd backend
npm install
```

### 2. Instalar dependências do Frontend

```powershell
cd frontend
npm install
```

## ▶️ Executando o Projeto

### Opção 1: Rodar em terminais separados

**Terminal 1 - Backend:**
```powershell
cd backend
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

### Opção 2: PowerShell (processos separados)

```powershell
# Na raiz do projeto sistema-completo

# Iniciar Backend
cd backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm start"

# Iniciar Frontend
cd ..\frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; npm run dev"
```

## 📁 Estrutura do Projeto

```
sistema-completo/
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── OrdemServico/
│   │   │   ├── Cadastros/
│   │   │   ├── Financeiro/
│   │   │   ├── Compras/
│   │   │   ├── PDV/
│   │   │   ├── Vendas/
│   │   │   ├── Estoque/
│   │   │   ├── NotaFiscal/
│   │   │   ├── Configuracoes/
│   │   │   ├── Notificacoes/
│   │   │   ├── Credenciais/
│   │   │   └── Relatorios/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── backend/
    ├── modules/
    │   ├── ordemServico/routes.js
    │   ├── cadastros/routes.js
    │   ├── financeiro/routes.js
    │   ├── compras/routes.js
    │   ├── pdv/routes.js
    │   ├── vendas/routes.js
    │   ├── estoque/routes.js
    │   ├── notaFiscal/routes.js
    │   ├── configuracoes/routes.js
    │   ├── notificacoes/routes.js
    │   ├── credenciais/routes.js
    │   └── relatorios/routes.js
    ├── index.js
    ├── .env
    └── package.json
```

## 🌐 Endpoints da API

Todos os módulos estão disponíveis em:

- **Base URL:** `http://localhost:3001`
- **Ordem de Serviço:** `http://localhost:3001/api/ordemServico`
- **Cadastros:** `http://localhost:3001/api/cadastros`
- **Financeiro:** `http://localhost:3001/api/financeiro`
- **Compras:** `http://localhost:3001/api/compras`
- **PDV:** `http://localhost:3001/api/pdv`
- **Vendas:** `http://localhost:3001/api/vendas`
- **Estoque:** `http://localhost:3001/api/estoque`
- **Nota Fiscal:** `http://localhost:3001/api/notaFiscal`
- **Configurações:** `http://localhost:3001/api/configuracoes`
- **Notificações:** `http://localhost:3001/api/notificacoes`
- **Credenciais:** `http://localhost:3001/api/credenciais`
- **Relatórios:** `http://localhost:3001/api/relatorios`

## 🔧 Configuração

### Backend (.env)

```env
MONGO_URI=mongodb://localhost:27017/sistema_completo
PORT=3001
```

Se usar MongoDB Atlas ou outra URL, edite o arquivo `.env` no backend.

## 🌐 Acessos

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **API Status:** http://localhost:3001/

## 📦 Tecnologias

### Frontend
- React 18.3.1
- Vite 6.0.3
- React Router DOM 6.22.0
- CSS3

### Backend
- Node.js
- Express 4.18.2
- MongoDB + Mongoose 8.0.0
- CORS 2.8.5
- dotenv 16.3.1

## 🛠️ Próximos Passos

1. ✅ Estrutura básica criada
2. 🔄 Implementar Models (Mongoose schemas)
3. 🔄 Desenvolver CRUD completo para cada módulo
4. 🔄 Adicionar autenticação JWT
5. 🔄 Implementar formulários React
6. 🔄 Adicionar validações
7. 🔄 Criar componentes reutilizáveis
8. 🔄 Implementar upload de arquivos
9. 🔄 Adicionar geração de PDF
10. 🔄 Implementar Dashboard com gráficos

## 📝 Comandos Úteis

### Backend
```powershell
npm start              # Iniciar servidor
npm run dev           # Modo desenvolvimento com watch
```

### Frontend
```powershell
npm run dev           # Servidor de desenvolvimento
npm run build         # Build para produção
npm run preview       # Preview do build de produção
```

## 🔍 Testando a API

### PowerShell
```powershell
# Testar conexão
Invoke-RestMethod -Uri http://localhost:3001

# Testar módulo específico
Invoke-RestMethod -Uri http://localhost:3001/api/ordemServico
Invoke-RestMethod -Uri http://localhost:3001/api/cadastros
```

### Browser
Acesse diretamente no navegador:
- http://localhost:3001/
- http://localhost:3001/api/ordemServico

## ⚠️ Solução de Problemas

### MongoDB não conecta
1. Verifique se o MongoDB está rodando
2. Confirme a URL no arquivo `.env`
3. Para MongoDB local: `mongod`

### Porta já em uso
- **Backend (3001):** Altere `PORT` no `.env`
- **Frontend (5173):** Vite escolherá automaticamente outra porta

### Erro ao instalar dependências
```powershell
# Limpar cache e reinstalar
npm cache clean --force
Remove-Item node_modules -Recurse -Force
Remove-Item package-lock.json
npm install
```

## 📄 Licença

ISC

## 👨‍💻 Desenvolvimento

Sistema desenvolvido com arquitetura modular para facilitar manutenção e escalabilidade.

### Adicionar novo módulo:

1. **Backend:** Criar pasta em `backend/modules/nomeModulo/` com `routes.js`
2. **Frontend:** Criar pasta em `frontend/src/pages/NomeModulo/` com `index.jsx`
3. **Rota:** Adicionar rota no `App.jsx`

O sistema carrega módulos automaticamente!

---

**Status:** ✅ Pronto para desenvolvimento

**Última atualização:** Dezembro 2025
