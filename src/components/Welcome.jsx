import React from 'react'
import './Welcome.css'

function Welcome({ onNext }) {
  return (
    <div className="screen animation-fade">
      <div className="welcome-container">
        <div className="emoji-large">🌟</div>
        <h1>Liberte-se da Ansiedade na Comida</h1>
        <p className="subtitle">Descubra como controlar a alimentação por ansiedade e viver em paz</p>
        
        <div className="features">
          <div className="feature-item">
            <span className="icon">🧠</span>
            <span>Entenda sua Ansiedade</span>
          </div>
          <div className="feature-item">
            <span className="icon">🍎</span>
            <span>Técnicas Comprovadas</span>
          </div>
          <div className="feature-item">
            <span className="icon">❤️</span>
            <span>Apoio Contínuo</span>
          </div>
        </div>

        <button className="btn-primary" onClick={onNext}>
          Começar Transformação →
        </button>
      </div>
    </div>
  )
}

export default Welcome
