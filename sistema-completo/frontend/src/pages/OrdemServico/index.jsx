import { useState } from 'react';
import './ordemServico.css';

export default function OrdemServico() {
  const [activeSection, setActiveSection] = useState('nova');
  const [tipoAtendimento, setTipoAtendimento] = useState('');

  return (
    <div className="page-container">
      <h1>Ordem de Serviço</h1>
      
      <div className="os-menu">
        <button 
          className={activeSection === 'nova' ? 'active' : ''}
          onClick={() => setActiveSection('nova')}
        >
          Nova Ordem de Serviço
        </button>
        <button 
          className={activeSection === 'consultar' ? 'active' : ''}
          onClick={() => setActiveSection('consultar')}
        >
          Consultar Ordem de Serviço
        </button>
        <button 
          className={activeSection === 'analises' ? 'active' : ''}
          onClick={() => setActiveSection('analises')}
        >
          Listar Análises e Consertos
        </button>
        <button 
          className={activeSection === 'separacao' ? 'active' : ''}
          onClick={() => setActiveSection('separacao')}
        >
          Listar OS Em Separação
        </button>
      </div>

      <div className="os-content">
        {activeSection === 'nova' && (
          <div className="section">
            <h2>Nova Ordem de Serviço</h2>
            <form className="os-form">
              {/* Informações Iniciais */}
              <div className="form-row">
                <div className="form-group">
                  <label>Data Abertura *</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Tipo Atendimento *</label>
                  <select 
                    required 
                    value={tipoAtendimento} 
                    onChange={(e) => setTipoAtendimento(e.target.value)}
                  >
                    <option value="">Selecione...</option>
                    <optgroup label="ATENDIMENTO EXTERNO">
                      <option value="ATENDIMENTO EXTERNO">ATENDIMENTO EXTERNO</option>
                      <option value="Fora de Garantia">Fora de Garantia</option>
                      <option value="GARANTIA DA FÁBRICA">GARANTIA DA FÁBRICA</option>
                      <option value="GARANTIA DA LOJA">GARANTIA DA LOJA</option>
                      <option value="GARANTIA ESTENDIDA">GARANTIA ESTENDIDA</option>
                    </optgroup>
                  </select>
                </div>
                <div className="form-group">
                  <label>Box</label>
                  <input type="text" placeholder="Box" />
                </div>
                <div className="form-group">
                  <label>Prateleira</label>
                  <input type="text" placeholder="Prateleira" />
                </div>
              </div>

              {/* Seção Garantia - aparece apenas quando tipo é GARANTIA DA FÁBRICA */}
              {tipoAtendimento === 'GARANTIA DA FÁBRICA' && (
                <div className="form-section">
                  <h3>ℹ️ Garantia</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="required-label">Fábrica</label>
                      <select required>
                        <option value="">Selecione...</option>
                        <option>Fábrica 1</option>
                        <option>Fábrica 2</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="required-label">Número NF</label>
                      <input type="text" placeholder="Número NF" required />
                    </div>
                    <div className="form-group">
                      <label>Data Da Compra</label>
                      <input type="date" placeholder="Data Da Compra" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>CNPJ Revenda</label>
                      <div className="input-with-button">
                        <input type="text" placeholder="CNPJ Revenda" />
                        <button type="button" className="btn-search">🔍</button>
                      </div>
                    </div>
                    <div className="form-group flex-2">
                      <label>Nome Revenda</label>
                      <div className="input-with-button">
                        <input type="text" placeholder="Nome Revenda" />
                        <button type="button" className="btn-search">🔍</button>
                      </div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="required-label">CEP *</label>
                      <input type="text" placeholder="CEP" required />
                    </div>
                    <div className="form-group flex-2">
                      <label className="required-label">Endereço *</label>
                      <input type="text" placeholder="Endereço" required />
                    </div>
                    <div className="form-group">
                      <label className="required-label">Número *</label>
                      <input type="text" placeholder="Número" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="required-label">Bairro *</label>
                      <input type="text" placeholder="Bairro" required />
                    </div>
                    <div className="form-group">
                      <label className="required-label">Cidade *</label>
                      <input type="text" placeholder="Cidade" required />
                    </div>
                    <div className="form-group">
                      <label className="required-label">Estado *</label>
                      <select required>
                        <option value="">Selecione...</option>
                        <option>SP</option>
                        <option>RJ</option>
                        <option>MG</option>
                        <option>ES</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Telefone</label>
                      <input type="tel" placeholder="Telefone" />
                    </div>
                  </div>
                </div>
              )}

              {/* Dados Cliente */}
              <div className="form-section">
                <h3>👤 Dados Cliente</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Tipo *</label>
                    <select required>
                      <option value="">Selecione...</option>
                      <option>Física</option>
                      <option>Jurídica</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>CPF</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="CPF" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Código Cliente</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="Código Cliente" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group flex-2">
                    <label>Nome Cliente</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="Nome Cliente" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="required-label">CEP *</label>
                    <input type="text" placeholder="CEP" required />
                  </div>
                  <div className="form-group flex-2">
                    <label className="required-label">Endereço *</label>
                    <input type="text" placeholder="Endereço" required />
                  </div>
                  <div className="form-group">
                    <label className="required-label">Numero *</label>
                    <input type="text" placeholder="Numero" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Complemento</label>
                    <input type="text" placeholder="Complemento" />
                  </div>
                  <div className="form-group">
                    <label className="required-label">Bairro *</label>
                    <input type="text" placeholder="Bairro" required />
                  </div>
                  <div className="form-group">
                    <label className="required-label">Estado *</label>
                    <select required>
                      <option value="">Selecione...</option>
                      <option>SP</option>
                      <option>RJ</option>
                      <option>MG</option>
                      <option>ES</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="required-label">Cidade *</label>
                    <input type="text" placeholder="Cidade" required />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Telefone</label>
                    <div className="input-with-button">
                      <input type="tel" placeholder="Telefone" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Celular</label>
                    <div className="input-with-button">
                      <input type="tel" placeholder="Celular" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group flex-2">
                    <label>E-Mail</label>
                    <input type="email" placeholder="E-Mail" />
                    <small style={{color: '#999', fontSize: '11px'}}>📧 Caso mais de um, separar por vír...</small>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Observações Do Cliente</label>
                    <textarea placeholder="Observações Do Cliente" rows="3"></textarea>
                  </div>
                </div>
              </div>

              {/* Dados Portador */}
              <div className="form-section">
                <h3>ℹ️ Dados Portador</h3>
                <div className="form-row">
                  <div className="form-group flex-2">
                    <label>Nome Portador</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="Nome Portador" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>CPF Portador</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="CPF Portador" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Telefone</label>
                    <input type="tel" placeholder="Telefone" />
                  </div>
                  <div className="form-group">
                    <label>Celular</label>
                    <input type="tel" placeholder="Celular" />
                  </div>
                  <div className="form-group flex-2">
                    <label>E-Mail</label>
                    <input type="email" placeholder="E-Mail" />
                    <small style={{color: '#999', fontSize: '11px'}}>📧 Caso mais de um, separar por vír...</small>
                  </div>
                </div>
              </div>

              {/* Dados Técnico */}
              <div className="form-section">
                <h3>🔧 Dados Técnico</h3>
                <div className="form-row">
                  <div className="form-group flex-2">
                    <label>Nome Técnico</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="Nome Técnico" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>CPF Técnico</label>
                    <div className="input-with-button">
                      <input type="text" placeholder="CPF Técnico" />
                      <button type="button" className="btn-search">🔍</button>
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Telefone</label>
                    <input type="tel" placeholder="Telefone" />
                  </div>
                  <div className="form-group">
                    <label>Celular</label>
                    <input type="tel" placeholder="Celular" />
                  </div>
                  <div className="form-group flex-2">
                    <label>E-Mail</label>
                    <input type="email" placeholder="E-Mail" />
                    <small style={{color: '#999', fontSize: '11px'}}>📧 Caso mais de um, separar por vír...</small>
                  </div>
                </div>
              </div>

              {/* Produtos */}
              <div className="form-section">
                <h3>ℹ️ Produtos</h3>
                <div className="produtos-table">
                  <table>
                    <thead style={{background: '#f9e9b8'}}>
                      <tr>
                        <th>PRODUTO NOME</th>
                        <th>SÉRIE</th>
                        <th>DEFEITO RECLAMADO</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <div className="input-with-button">
                            <input type="text" placeholder="" />
                            <button type="button" className="btn-search-orange">🔍</button>
                          </div>
                        </td>
                        <td>
                          <div className="input-with-button">
                            <input type="text" placeholder="" />
                            <button type="button" className="btn-search-orange">🔍</button>
                          </div>
                        </td>
                        <td>
                          <input type="text" placeholder="" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="form-row" style={{marginTop: '20px'}}>
                  <div className="form-group">
                    <label>Número Patrimônio</label>
                    <input type="text" placeholder="Número Patrimônio" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group full-width">
                    <label>Obs/Acessórios</label>
                    <textarea placeholder="Obs/Acessórios" rows="4"></textarea>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-gravar">Gravar</button>
              </div>
            </form>
          </div>
        )}

        {activeSection === 'consultar' && (
          <div className="section">
            <h2>Consultar Ordem de Serviço</h2>
            
            {/* Filtros */}
            <div className="filter-section">
              <h3>🔍 Filtrar Resultados</h3>
              <div className="filter-grid">
                <div className="form-group">
                  <label>Número Da OS</label>
                  <input type="text" placeholder="Número Da OS" />
                </div>
                <div className="form-group">
                  <label>Data Inicial <span className="badge-blue">Data Digitação</span></label>
                  <input type="date" defaultValue="2024-12-04" />
                </div>
                <div className="form-group">
                  <label>Data Final <span className="badge-blue">Data Digitação</span></label>
                  <input type="date" defaultValue="2025-12-04" />
                </div>
                <div className="form-group checkbox-group">
                  <label>Incluir Finalizadas</label>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="form-group">
                  <label>CPF/CNPJ</label>
                  <input type="text" placeholder="CPF/CNPJ" />
                </div>
                <div className="form-group">
                  <label>Tipo</label>
                  <select>
                    <option value="">Selecione...</option>
                    <option>Física</option>
                    <option>Jurídica</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Nome</label>
                  <input type="text" placeholder="Nome" />
                </div>
                <div className="form-group">
                  <label>Produto</label>
                  <input type="text" placeholder="Produto" />
                </div>
                <div className="form-group">
                  <label>Número De Série</label>
                  <input type="text" placeholder="Número De Série" />
                </div>
                <div className="form-group">
                  <label>OS Substatus</label>
                  <select>
                    <option value="">Selecione...</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Possui Peças?</label>
                  <select>
                    <option value="">Selecione...</option>
                    <option>Sim</option>
                    <option>Não</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>OS Status</label>
                  <select>
                    <option value="">Selecione Um Ou Mais Status</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>OS's Reincidentes</label>
                  <select>
                    <option value="">Todas</option>
                    <option>Sim</option>
                    <option>Não</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Família</label>
                  <select>
                    <option value="">Selecione...</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Técnico</label>
                  <select>
                    <option value="">Selecione...</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Atendente</label>
                  <select>
                    <option value="">Selecione...</option>
                  </select>
                </div>
              </div>
              <div className="filter-actions">
                <button className="btn-pesquisar">🔍 Pesquisar</button>
                <button className="btn-menos-campos">Menos Campos De Busca ◀</button>
              </div>
            </div>

            {/* Cards de Status */}
            <div className="status-cards-horizontal">
              <div className="status-item">
                <span className="status-label">Em Análise</span>
                <span className="status-badge green">160</span>
                <span className="status-new orange">41 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Aguardando Peças</span>
                <span className="status-badge green">30</span>
                <span className="status-new orange">41 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Aguardando Retirada</span>
                <span className="status-badge green">35</span>
                <span className="status-new orange">41 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Aguardando Orçamento</span>
                <span className="status-badge green">1</span>
                <span className="status-new orange">3 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Em Separação</span>
                <span className="status-badge green">1</span>
                <span className="status-new orange">1 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Aguardando Aprovação</span>
                <span className="status-badge green">61</span>
                <span className="status-new orange">68 New</span>
              </div>
              <div className="status-item">
                <span className="status-label">Aguardando Serviço</span>
                <span className="status-badge green">4</span>
                <span className="status-new orange">6 New</span>
              </div>
            </div>

            {/* Tabela de Resultados */}
            <div className="table-container">
              <table className="os-table">
                <thead>
                  <tr>
                    <th>OS</th>
                    <th>PRODUTO</th>
                    <th>CÓDIGO CLIENTE</th>
                    <th>CLIENTE RAZÃO SOCIAL</th>
                    <th>TIPO</th>
                    <th>DATA ABERTURA</th>
                    <th>DATA APROVAÇÃO</th>
                    <th>DATA REPROVAÇÃO</th>
                    <th>DIAS EM ABERTO</th>
                    <th>STATUS</th>
                    <th>TOTAL</th>
                    <th>AÇÕES</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>2616</td>
                    <td>- CAIXA AMPLIFICADA AMVOX ACA401</td>
                    <td></td>
                    <td>LUIZ FERNANDO DA SOLEDADE COSTA</td>
                    <td>Fora de Garantia</td>
                    <td><span className="date-badge">04/12/2025</span></td>
                    <td>-</td>
                    <td>-</td>
                    <td>1</td>
                    <td>Em Análise</td>
                    <td>0,00</td>
                    <td>
                      <div className="dropdown-wrapper">
                        <button className="btn-menu">☰</button>
                        <div className="dropdown-menu">
                          <a href="#" className="dropdown-item"><span className="icon-edit">✏️</span> Editar</a>
                          <a href="#" className="dropdown-item"><span className="icon-history">🔄</span> Histórico da Os</a>
                          <a href="#" className="dropdown-item"><span className="icon-check">📋</span> Finalizar Análise</a>
                          <a href="#" className="dropdown-item"><span className="icon-print">🖨️</span> Imprimir Oficina</a>
                          <a href="#" className="dropdown-item"><span className="icon-print">🖨️</span> Imprimir Abertura</a>
                        </div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === 'analises' && (
          <div className="section">
            <h2>Listar Análises e Consertos</h2>
            
            {/* Abas */}
            <div className="tabs-container">
              <button className="tab-button active">Os Análise/Conserto</button>
              <button className="tab-button">Consultar Os</button>
            </div>

            {/* Auto Atualizar */}
            <div className="auto-update">
              <label>
                <input type="checkbox" defaultChecked />
                <span>Atualizar a cada 1 minuto</span>
              </label>
            </div>

            {/* Seção Em Análise */}
            <div className="analise-section">
              <h3 className="section-subtitle">Em Análise</h3>
              <div className="table-container">
                <table className="os-table analise-table">
                  <thead>
                    <tr>
                      <th>Os</th>
                      <th>Tipo OS</th>
                      <th>Produto</th>
                      <th>Dias em Aberto</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="5" className="empty-state">Nenhuma OS em análise no momento</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Seção Aguardando Serviço */}
            <div className="analise-section">
              <h3 className="section-subtitle">Aguardando Serviço</h3>
              <div className="table-container">
                <table className="os-table analise-table">
                  <thead>
                    <tr>
                      <th>Os</th>
                      <th>Tipo OS</th>
                      <th>Produto</th>
                      <th>Data Aprovação</th>
                      <th>Data Reprovação</th>
                      <th>Analise Finalizada</th>
                      <th>SLA</th>
                      <th>Dias em aberto</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan="9" className="empty-state">Nenhuma OS aguardando serviço no momento</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'separacao' && (
          <div className="section">
            <h2>Listar OS Em Separação</h2>
            
            {/* Abas */}
            <div className="tabs-container">
              <button className="tab-button active">Os em separacao</button>
              <button className="tab-button">Consultar Os</button>
            </div>

            {/* Tabela de OS em Separação */}
            <div className="table-container">
              <table className="os-table separacao-table">
                <thead>
                  <tr>
                    <th></th>
                    <th>Os</th>
                    <th>Pedido</th>
                    <th>Pessoa Nome</th>
                    <th>Tipo Atendimento</th>
                    <th>Data Abertura</th>
                    <th>Data Aprovação</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="9" className="empty-state">Nenhuma OS em separação no momento</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="table-info">
              Mostrando 0 até 0 de 0 registros
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .os-menu {
          display: flex;
          gap: 10px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .os-menu button {
          padding: 12px 24px;
          border: 2px solid #3498db;
          background: white;
          color: #3498db;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s;
        }

        .os-menu button:hover {
          background: #ecf6ff;
        }

        .os-menu button.active {
          background: #3498db;
          color: white;
        }

        .os-content {
          margin-top: 20px;
        }

        .section h2 {
          color: #2c3e50;
          margin-bottom: 20px;
          font-size: 24px;
        }

        .os-form {
          max-width: 100%;
        }

        .form-section {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          border-left: 4px solid #3498db;
        }

        .form-section h3 {
          color: #2c3e50;
          margin-bottom: 15px;
          font-size: 18px;
          font-weight: 600;
        }

        .form-row {
          display: flex;
          gap: 15px;
          margin-bottom: 15px;
          flex-wrap: wrap;
        }

        .form-group {
          flex: 1;
          min-width: 200px;
        }

        .form-group.flex-2 {
          flex: 2;
        }

        .form-group.full-width {
          flex: 1 0 100%;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #2c3e50;
          font-weight: 500;
          font-size: 14px;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 14px;
          background: white;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
        }

        .form-group textarea {
          resize: vertical;
        }

        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 2px solid #ddd;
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

        /* Filtros */
        .filter-section {
          background: #fff;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          border: 1px solid #ddd;
        }

        .filter-section h3 {
          color: #2c3e50;
          margin-bottom: 15px;
          font-size: 16px;
          font-weight: 600;
        }

        .filter-row {
          display: flex;
          gap: 15px;
          align-items: flex-end;
          flex-wrap: wrap;
        }

        .checkbox-group {
          display: flex;
          align-items: center;
        }

        .checkbox-group label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          margin: 0;
        }

        .checkbox-group input[type="checkbox"] {
          width: auto;
          cursor: pointer;
        }

        /* Cards de Status */
        .status-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 25px;
        }

        .status-card {
          padding: 20px;
          border-radius: 8px;
          color: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .status-card.blue { background: #3498db; }
        .status-card.orange { background: #e67e22; }
        .status-card.yellow { background: #f39c12; }
        .status-card.purple { background: #9b59b6; }
        .status-card.gray { background: #95a5a6; }
        .status-card.green { background: #27ae60; }

        .status-title {
          font-size: 14px;
          margin-bottom: 10px;
          opacity: 0.9;
        }

        .status-count {
          font-size: 32px;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .badge-new {
          font-size: 12px;
          background: rgba(255,255,255,0.3);
          padding: 4px 8px;
          border-radius: 12px;
          font-weight: normal;
        }

        /* Tabela de Consulta */
        .table-container {
          overflow-x: auto;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .consulta-table {
          min-width: 1200px;
        }

        .consulta-table th {
          background: #2c3e50;
          color: white;
          padding: 12px 8px;
          text-align: left;
          font-weight: 500;
          font-size: 13px;
          white-space: nowrap;
        }

        .consulta-table td {
          padding: 12px 8px;
          border-bottom: 1px solid #ddd;
          font-size: 13px;
        }

        .os-number {
          font-weight: bold;
          color: #3498db;
        }

        .product-info {
          max-width: 200px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .days-open {
          text-align: center;
          font-weight: bold;
        }

        .status-badge {
          padding: 5px 12px;
          border-radius: 15px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
        }

        .status-badge.analise {
          background: #3498db;
          color: white;
        }

        .total-value {
          text-align: right;
          font-weight: 500;
        }

        .action-buttons {
          display: flex;
          gap: 5px;
        }

        .btn-action {
          background: white;
          border: 1px solid #ddd;
        .empty-state {
          text-align: center;
          color: #7f8c8d;
          padding: 40px;
          font-style: italic;
        }

        /* Tabs */
        .tabs-container {
          display: flex;
          gap: 5px;
          margin-bottom: 20px;
          border-bottom: 2px solid #ddd;
        }

        .tab-button {
          padding: 12px 24px;
          background: #f8f9fa;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          font-weight: 500;
          color: #666;
          transition: all 0.3s;
        }

        .tab-button:hover {
          background: #e9ecef;
        }

        .tab-button.active {
          background: white;
          color: #3498db;
          border-bottom-color: #3498db;
        }

        /* Auto Update */
        .auto-update {
          margin-bottom: 20px;
          padding: 12px;
          background: #fff3cd;
          border-radius: 5px;
          border-left: 4px solid #ffc107;
        }

        .auto-update label {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          margin: 0;
          font-size: 14px;
          color: #856404;
        }

        .auto-update input[type="checkbox"] {
          width: auto;
          cursor: pointer;
        }

        /* Seções de Análise */
        .analise-section {
          margin-bottom: 30px;
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .section-subtitle {
          color: #2c3e50;
        .analise-table td {
          padding: 10px 8px;
        }

        /* Separação */
        .separacao-table {
          font-size: 13px;
        }

        .separacao-table th {
          background: #34495e;
          font-size: 12px;
          padding: 10px 8px;
        }

        .separacao-table td {
          padding: 10px 8px;
        }

        .table-info {
          margin-top: 15px;
          padding: 10px;
          background: #f8f9fa;
          border-radius: 5px;
          color: #666;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
}
