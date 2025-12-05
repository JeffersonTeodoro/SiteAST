import React, { useState } from 'react'
import './dashboard.css'

export default function Dashboard() {
  const [dataInicio, setDataInicio] = useState('2025-09-05')
  const [dataFim, setDataFim] = useState('2025-12-04')
  const [cpfCnpj, setCpfCnpj] = useState('')
  const [nomeCliente, setNomeCliente] = useState('')

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Principal</h1>
      </header>

      <div className="filtros-card">
        <h2>📊 Filtros</h2>
        <div className="filtros-grid">
          <div className="filtro-item">
            <label>Data Inicial</label>
            <input 
              type="date" 
              value={dataInicio}
              onChange={(e) => setDataInicio(e.target.value)}
            />
          </div>

          <div className="filtro-item">
            <label>Data Final</label>
            <input 
              type="date" 
              value={dataFim}
              onChange={(e) => setDataFim(e.target.value)}
            />
          </div>

          <div className="filtro-item">
            <label>CPF/CNPJ</label>
            <input 
              type="text" 
              placeholder="Informe CPF ou CNPJ"
              value={cpfCnpj}
              onChange={(e) => setCpfCnpj(e.target.value)}
            />
          </div>

          <div className="filtro-item">
            <label>Nome Cliente</label>
            <input 
              type="text" 
              placeholder="Nome Cliente"
              value={nomeCliente}
              onChange={(e) => setNomeCliente(e.target.value)}
            />
          </div>
        </div>

        <button className="btn-filtrar">Aplicar Filtros</button>
      </div>

      <div className="graficos-grid">
        {/* OSs Críticas */}
        <div className="grafico-card">
          <h3>OSs Críticas</h3>
          <div className="grafico-filtros">
            <input type="date" placeholder="Data Início" />
            <input type="date" placeholder="Data Fim" />
            <input type="number" placeholder="Dias" />
          </div>
          <div className="grafico-content">
            <div className="pizza-chart">
              <svg viewBox="0 0 200 200" width="300" height="300">
                <circle cx="100" cy="100" r="80" fill="#f44336" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 168.28 60 Z" fill="#ffeb3b" />
              </svg>
              <div className="legenda-pizza">
                <div className="legenda-item">
                  <span className="cor-badge" style={{background: '#f44336'}}></span>
                  <span>mais de 30 dias: 47</span>
                </div>
                <div className="legenda-item">
                  <span className="cor-badge" style={{background: '#ffeb3b'}}></span>
                  <span>20 a 30 dias: 21</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="grafico-card">
          <h3>Status</h3>
          <div className="grafico-content">
            <div className="pizza-chart">
              <svg viewBox="0 0 200 200" width="300" height="300">
                <circle cx="100" cy="100" r="80" fill="#2196f3" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 180 100 Z" fill="#9c27b0" transform="rotate(100 100 100)" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 144 156 Z" fill="#4caf50" transform="rotate(200 100 100)" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 112 182 Z" fill="#00bcd4" transform="rotate(280 100 100)" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 102 185 Z" fill="#ff5722" transform="rotate(320 100 100)" />
                <path d="M 100 100 L 100 20 A 80 80 0 0 1 100.5 186 Z" fill="#e91e63" transform="rotate(340 100 100)" />
              </svg>
              <div className="legenda-pizza">
                <div className="legenda-item"><span className="cor-badge" style={{background: '#2196f3'}}></span><span>Em Análise: 56</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#673ab7'}}></span><span>Aguardando Aprovação: 36</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#4caf50'}}></span><span>Aguardando Peças: 20</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#9c27b0'}}></span><span>Aguardando Retirada: 20</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#00bcd4'}}></span><span>Aguardando Serviço: 2</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#ff5722'}}></span><span>Em Separação: 1</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Valores Recebidos */}
        <div className="grafico-card">
          <h3>Valores Recebidos</h3>
          <div className="grafico-content">
            <div className="pizza-chart donut">
              <svg viewBox="0 0 200 200" width="280" height="280">
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#2196f3" strokeWidth="40" strokeDasharray="264 440" />
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#4caf50" strokeWidth="40" strokeDasharray="110 440" strokeDashoffset="-264" />
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#673ab7" strokeWidth="40" strokeDasharray="66 440" strokeDashoffset="-374" />
              </svg>
              <div className="legenda-pizza">
                <div className="legenda-item"><span className="cor-badge" style={{background: '#2196f3'}}></span><span>Cartão Crédito: R$ 17190.84</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#4caf50'}}></span><span>Dinheiro: R$ 7532.93</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#673ab7'}}></span><span>Cartão Débito: R$ 3731.16</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tipo De Atendimento */}
        <div className="grafico-card">
          <h3>Tipo De Atendimento</h3>
          <div className="grafico-content">
            <div className="pizza-chart donut">
              <svg viewBox="0 0 200 200" width="280" height="280">
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#5e35b1" strokeWidth="40" strokeDasharray="360 440" />
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#2196f3" strokeWidth="40" strokeDasharray="50 440" strokeDashoffset="-360" />
                <circle cx="100" cy="100" r="70" fill="transparent" stroke="#4caf50" strokeWidth="40" strokeDasharray="20 440" strokeDashoffset="-410" />
              </svg>
              <div className="legenda-pizza">
                <div className="legenda-item"><span className="cor-badge" style={{background: '#5e35b1'}}></span><span>Fora de Garantia: 116</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#2196f3'}}></span><span>Garantia Estendida: 15</span></div>
                <div className="legenda-item"><span className="cor-badge" style={{background: '#4caf50'}}></span><span>Garantia da Fábrica: 4</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
