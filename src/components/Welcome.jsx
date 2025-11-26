import React from 'react'
import './Welcome.css'

function Welcome({ onNext }) {
  return (
    <div className="screen animation-fade">
      <div className="welcome-container">
        <div className="emoji-large">🚀</div>
        <h1>Transforme Sua Jornada</h1>
        <p className="subtitle">Descubra o plano perfeito para alcançar seus objetivos</p>
        
        <div className="features">
          <div className="feature-item">
            <span className="icon">✨</span>
            <span>Experiência Personalizada</span>
          </div>
          <div className="feature-item">
            <span className="icon">🎯</span>
            <span>Resultados Comprovados</span>
          </div>
          <div className="feature-item">
            <span className="icon">💪</span>
            <span>Suporte Dedicado</span>
          </div>
        </div>

        <button className="btn-primary" onClick={onNext}>
          Começar Jornada →
        </button>
      </div>
    </div>
  )
}

export default Welcome
