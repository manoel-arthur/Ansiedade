import React, { useState, useEffect } from 'react'
import './OffersPage.css'

function OffersPage({ userInfo, onBack }) {
  const [images, setImages] = useState({
    essential: null,
    premium: null
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    generateImages()
  }, [])

  const generateImages = async () => {
    try {
      const response = await fetch('/api/generate-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInfo })
      })
      
      if (!response.ok) throw new Error('Erro ao gerar imagens')
      
      const data = await response.json()
      setImages(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="screen animation-fade">
      <div className="progress-bar">
        <div className="progress" style={{ width: '100%' }}></div>
      </div>

      <div className="offers-container">
        <h1>Bem-vindo, <span className="name-highlight">{userInfo.name}</span>! 🎉</h1>
        <p className="subtitle">Escolha o plano perfeito para sua jornada</p>
        <p className="social-proof">✨ 10.000+ pessoas já transformaram suas vidas</p>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>🎨 Gerando imagens personalizadas...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p>❌ {error}</p>
          </div>
        ) : (
          <div className="plans-grid">
            {/* ESSENTIAL PLAN */}
            <div className="plan-card">
              <div className="popular-badge">Mais Popular</div>
              <h2>Plano Essencial</h2>
              <div className="price">R$ 9,99<span>/mês</span></div>
              
              {images.essential && (
                <img src={images.essential} alt="Plano Essencial" className="plan-image animation-fade" />
              )}
              
              <ul className="features-list">
                <li>✅ Acesso ao programa base</li>
                <li>✅ 4 semanas de conteúdo</li>
                <li>✅ Comunidade online</li>
                <li>✅ Email de suporte</li>
              </ul>
              
              <button className="btn-primary">Começar Agora</button>
            </div>

            {/* PREMIUM PLAN */}
            <div className="plan-card premium">
              <div className="premium-badge">Melhor Custo-Benefício</div>
              <h2>Plano Premium</h2>
              <div className="price">R$ 19,99<span>/mês</span></div>
              
              {images.premium && (
                <img src={images.premium} alt="Plano Premium" className="plan-image animation-fade" />
              )}
              
              <ul className="features-list">
                <li>✅ Tudo do Essencial +</li>
                <li>✅ 12 semanas de conteúdo</li>
                <li>✅ Mentorias individuais</li>
                <li>✅ Suporte prioritário 24/7</li>
                <li>✅ Certificado de conclusão</li>
              </ul>
              
              <button className="btn-premium">Desbloquear Premium</button>
            </div>
          </div>
        )}

        <button className="btn-secondary" onClick={onBack}>
          ← Voltar
        </button>
      </div>
    </div>
  )
}

export default OffersPage
