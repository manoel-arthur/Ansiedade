import React, { useState } from 'react'
import './NameCollector.css'

function NameCollector({ onSubmit, onBack }) {
  const [name, setName] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim()) {
      onSubmit(name)
    }
  }

  return (
    <div className="screen animation-fade">
      <div className="progress-bar">
        <div className="progress" style={{ width: '40%' }}></div>
      </div>
      
      <div className="name-collector">
        <h2>Olá! Tudo bem? 👋</h2>
        <p>Qual é seu nome?</p>
        
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Digite seu nome..."
            className={`name-input ${focused ? 'focused' : ''}`}
            autoFocus
          />
          
          <button type="submit" className="btn-primary" disabled={!name.trim()}>
            Continuar →
          </button>
        </form>

        <button className="btn-secondary" onClick={onBack}>
          ← Voltar
        </button>
      </div>
    </div>
  )
}

export default NameCollector
