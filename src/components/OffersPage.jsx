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
        <h1>Parabéns, <span className="name-highlight">{userInfo.name}</span>! 🌟</h1>
        <p className="subtitle">Seu caminho para liberdade da ansiedade na comida</p>
        <p className="social-proof">✨ 10.000+ pessoas já recuperaram o controle | 📊 96% de satisfação</p>

        {/* BENEFITS SECTION WITH IMAGES */}
        <div className="benefits-section">
          <h2>Por que escolher nosso programa?</h2>
          <div className="benefits-visual">
            <img src="/images/woman_gaining_control_of_anxiety_eating.png" alt="Controle" className="benefit-visual-img" />
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="benefit-icon">🧠</div>
                <h3>Entenda sua Ansiedade</h3>
                <p>Descubra as raízes da sua ansiedade na comida com técnicas científicas e personalizadas</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">🎯</div>
                <h3>Mudança Real e Duradoura</h3>
                <p>Transforme hábitos em 4-12 semanas com metodologia comprovada</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">💪</div>
                <h3>Recupere o Controle</h3>
                <p>Escolha consciente sobre o que comer, sem culpa ou julgamento</p>
              </div>
              <div className="benefit-card">
                <div className="benefit-icon">❤️</div>
                <h3>Apoio Contínuo</h3>
                <p>Comunidade ativa e coaches dedicados ao seu sucesso</p>
              </div>
            </div>
          </div>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="testimonials-section">
          <h2>Histórias de Transformação 💝</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"Nunca pensei que conseguiria parar de comer por ansiedade. Em 4 semanas percebi uma mudança real no meu comportamento. Agora como com consciência e sem culpa!"</p>
              <p className="testimonial-author">- Marina, 28 anos</p>
              <p className="testimonial-result">Resultado: -5kg, controle total em 4 semanas</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"O programa mudou minha vida. Entendi as causas reais da minha ansiedade e agora tenho ferramentas para lidar. Meu peso se regularizou naturalmente!"</p>
              <p className="testimonial-author">- João, 35 anos</p>
              <p className="testimonial-result">Resultado: Sem crises em 8 semanas, feliz novamente</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"O suporte 24/7 fez toda a diferença. Quando sentia vontade de comer por ansiedade, tinha alguém para conversar. Hoje me sinto livre!"</p>
              <p className="testimonial-author">- Sophia, 32 anos</p>
              <p className="testimonial-result">Resultado: Relação saudável com comida, paz mental</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"Tentei várias dietas. Este programa foi diferente - trabalhou a raiz do problema. Estou chocada com os resultados!"</p>
              <p className="testimonial-author">- Beatriz, 42 anos</p>
              <p className="testimonial-result">Resultado: Energia renovada, autonomia emocional</p>
            </div>
          </div>
        </div>

        {/* TRANSFORMATION SHOWCASE */}
        <div className="transformation-section">
          <img src="/images/transformation_and_success_journey.png" alt="Transformação" className="transformation-image" />
          <div className="transformation-text">
            <h3>Pessoas como você já mudaram suas vidas 🚀</h3>
            <p>Em média, nossos clientes relatam:</p>
            <ul className="achievements">
              <li>✅ 4 semanas: Primeiros resultados visíveis</li>
              <li>✅ 8 semanas: Controle total da ansiedade alimentar</li>
              <li>✅ 12 semanas: Transformação completa do estilo de vida</li>
            </ul>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>🎨 Preparando sua oferta personalizada...</p>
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
                <li>✅ Módulo de autoconhecimento</li>
                <li>✅ 4 semanas de técnicas essenciais</li>
                <li>✅ Comunidade de apoio online</li>
                <li>✅ Suporte por email</li>
              </ul>
              
              <div className="guarantee">
                <p>💰 Garantia de 7 dias | Dinheiro de volta, sem perguntas</p>
              </div>
              
              <button className="btn-primary">Começar Minha Transformação</button>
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
                <li>✅ 12 semanas intensivas</li>
                <li>✅ Sessões de coaching 1:1 (2x por semana)</li>
                <li>✅ Suporte prioritário 24/7</li>
                <li>✅ Acesso a materiais exclusivos</li>
                <li>✅ Grupo VIP privado com mentores</li>
              </ul>
              
              <div className="guarantee premium-guarantee">
                <p>💯 Garantia de 30 dias | 100% de reembolso se não gostar</p>
              </div>
              
              <div className="urgency-badge">⚡ Apenas 3 vagas disponíveis este mês</div>
              
              <button className="btn-premium">Ativar Acesso Premium Agora</button>
            </div>
          </div>
        )}

        {/* FINAL CTA SECTION */}
        <div className="final-cta">
          <h3>❓ Ainda tem dúvidas?</h3>
          <p>Comece com o Plano Essencial sem risco. Se não gostar, devolvemos 100% do seu dinheiro.</p>
          <p className="cta-text">O custo de não agir é manter esse ciclo de ansiedade e culpa. Você merece ser livre. 💚</p>
        </div>

        <button className="btn-secondary" onClick={onBack}>
          ← Voltar
        </button>
      </div>
    </div>
  )
}

export default OffersPage
