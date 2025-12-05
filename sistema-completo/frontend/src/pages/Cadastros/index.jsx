import { useState } from 'react';

export default function Cadastros() {
  const [activeSection, setActiveSection] = useState(null);

  const cadastros = [
    { id: 'fabricas', nome: 'Fabricas' },
    { id: 'familias', nome: 'Famílias' },
    { id: 'revendas', nome: 'Revendas' },
    { id: 'clientes', nome: 'Clientes' },
    { id: 'tecnicos', nome: 'Técnicos' },
    { id: 'fornecedores', nome: 'Fornecedores' },
    { id: 'transportadoras', nome: 'Transportadoras' },
    { id: 'itens', nome: 'Itens' },
    { id: 'listas', nome: 'Listas Básicas' },
    { id: 'defeitos', nome: 'Defeito Constatado' },
    { id: 'tipoAtendimento', nome: 'Tipo de Atendimento' },
    { id: 'tipoVenda', nome: 'Tipo de Venda' },
    { id: 'statusVenda', nome: 'Status de Venda' },
    { id: 'usuarios', nome: 'Usuários' },
    { id: 'substatus', nome: 'Substatus Os' }
  ];

  return (
    <div className="page-container">
      <h1>Cadastros</h1>
      <p className="subtitle">Módulo de cadastros gerais do sistema</p>
      
      <div className="cadastros-grid">
        {cadastros.map(cadastro => (
          <div 
            key={cadastro.id} 
            className="cadastro-card"
            onClick={() => setActiveSection(cadastro.id)}
          >
            <div className="card-icon">📋</div>
            <div className="card-title">{cadastro.nome}</div>
          </div>
        ))}
      </div>

      {activeSection && (
        <div className="cadastro-content">
          <h2>{cadastros.find(c => c.id === activeSection)?.nome}</h2>
          <div className="form-actions">
            <button className="btn-primary">Novo Cadastro</button>
            <button className="btn-secondary">Listar Todos</button>
          </div>
          <div className="empty-message">
            Selecione uma ação acima para começar
          </div>
        </div>
      )}

      <style jsx>{`
        .subtitle {
          color: #7f8c8d;
          margin-bottom: 30px;
        }

        .cadastros-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .cadastro-card {
          background: white;
          padding: 30px 20px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: all 0.3s;
          text-align: center;
          border: 2px solid transparent;
        }

        .cadastro-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          border-color: #3498db;
        }

        .card-icon {
          font-size: 48px;
          margin-bottom: 15px;
        }

        .card-title {
          font-weight: 600;
          color: #2c3e50;
          font-size: 16px;
        }

        .cadastro-content {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          margin-top: 30px;
        }

        .cadastro-content h2 {
          color: #2c3e50;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 3px solid #3498db;
        }

        .form-actions {
          display: flex;
          gap: 15px;
          margin-bottom: 30px;
        }

        .btn-primary {
          background: #3498db;
          color: white;
          padding: 12px 30px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 500;
          font-size: 16px;
          transition: background 0.3s;
        }

        .btn-primary:hover {
          background: #2980b9;
        }

        .btn-secondary {
          background: #95a5a6;
          color: white;
          padding: 12px 30px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 500;
          font-size: 16px;
          transition: background 0.3s;
        }

        .btn-secondary:hover {
          background: #7f8c8d;
        }

        .empty-message {
          text-align: center;
          color: #7f8c8d;
          padding: 60px;
          font-style: italic;
          background: #f8f9fa;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
}
