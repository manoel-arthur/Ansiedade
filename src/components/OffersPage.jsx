import React, { useState, useEffect } from 'react'
import './OffersPage.css'

function OffersPage({ userInfo, onBack }) {
  const [expandedFaq, setExpandedFaq] = useState(null)
  const [minutesLeft, setMinutesLeft] = useState(25)

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutesLeft(prev => (prev > 0 ? prev - 1 : 25))
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const headlines = [
    "Pare de comer por ansiedade e recupere o controle da sua mente.",
    "Você não precisa enfrentar isso sozinha.",
    "O ciclo da ansiedade na comida tem fim.",
    "Descubra por que você come quando quer é acalmar a mente.",
    "Sua relação com a comida pode mudar em 7 dias."
  ]

  const identifications = [
    "Come quando está ansiosa, estressada ou sobrecarregada",
    "Sente culpa depois de comer",
    "Promete que vai mudar... mas repete no dia seguinte",
    "Come escondido ou sem perceber",
    "Tem episódios à noite quando deveria estar descansando",
    "Sente que comida é seu único refúgio"
  ]

  const whatYouLearn = [
    "Diferença entre fome emocional e fome de verdade",
    "Quais são seus gatilhos emocionais reais",
    "Técnicas simples para controlar impulsos em 5 minutos",
    "Ritual de respiração e calma que funciona",
    "Plano prático de 7 dias para começar",
    "Como se acalmar sem culpa"
  ]

  const benefits = [
    { icon: "🧠", title: "Entenda seus gatilhos", desc: "Descubra o que realmente dispara seus episódios" },
    { icon: "❤️", title: "Sinta-se no controle", desc: "Escolha consciente sobre o que comer, sem compulsão" },
    { icon: "😌", title: "Recupere a paz", desc: "Acabe com o ciclo culpa → ansiedade → comida" },
    { icon: "✨", title: "Viva leve", desc: "Mais energia, melhor humor, relação saudável com comida" }
  ]

  const testimonials = [
    {
      name: "Carolina, 31",
      text: "Comia toda noite por ansiedade. Depois de ler o ebook, entendi meus gatilhos. Agora consigo me acalmar sem comida. Mudou minha vida.",
      highlight: "Em 3 semanas sentia-me completamente diferente"
    },
    {
      name: "Fernanda, 28",
      text: "Tentei tudo quanto é dieta. Mas meu problema não era comida, era ansiedade. Aqui achei a solução de verdade.",
      highlight: "Não sinto mais aquela compulsão à noite"
    },
    {
      name: "Patricia, 45",
      text: "Nunca soube explicar por que comia quando estava estressada. O ebook me fez entender. Simples e direto.",
      highlight: "Finalmente tenho ferramentas reais"
    }
  ]

  const faqs = [
    {
      q: "É para qualquer idade?",
      a: "Sim! O ebook foi desenvolvido para mulheres adultas que comem por ansiedade, independente da idade. O método funciona porque trabalha a raiz do problema."
    },
    {
      q: "Funciona mesmo com ansiedade forte?",
      a: "Funciona porque não é sobre força de vontade. É sobre entender seu cérebro e dar a ele o que realmente precisa. A ansiedade forte geralmente é o maior sinal de que você precisa disso."
    },
    {
      q: "Em quanto tempo vejo resultado?",
      a: "Muitos relatam sentir diferença em 3-7 dias. Mas o importante é que você terá ferramentas desde o primeiro dia. Algumas pessoas sentem alívio na primeira semana."
    },
    {
      q: "É uma dieta?",
      a: "Não! Isso não é uma dieta. É sobre entender e controlar a ansiedade. A relação com comida muda naturalmente quando você não está usando comida para se acalmar."
    },
    {
      q: "Recebo na hora?",
      a: "Sim! É um PDF que você recebe instantaneamente por email após a compra. Pode começar a ler em 2 minutos."
    },
    {
      q: "E se não gostar?",
      a: "Se não sentir diferença nos primeiros 7 dias, basta me enviar uma mensagem. Devolvo seu dinheiro, sem complicação. Sem perguntas."
    }
  ]

  return (
    <div className="ebook-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 className="headline">{headlines[Math.floor(Math.random() * headlines.length)]}</h1>
            <p className="subheadline">Um guia simples para identificar gatilhos, controlar impulsos e acalmar a mente em minutos.</p>
            <p className="hero-text">Para mulheres que comem por ansiedade, estresse ou compulsão noturna.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1544367567-0d0fcf4a6b3f?w=400&h=500&fit=crop" alt="Mulher em paz" className="hero-image" />
        </div>
      </section>

      {/* IDENTIFICATION SECTION */}
      <section className="identification">
        <h2>Você se reconhece?</h2>
        <div className="id-list">
          {identifications.map((item, idx) => (
            <div key={idx} className="id-item">
              <span className="checkmark">✓</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
        <p className="identification-footer">Se você respondeu "sim" para mais de 3, este ebook é para você.</p>
      </section>

      {/* WHY SECTION */}
      <section className="why-section">
        <h2>Por que isso acontece?</h2>
        <div className="why-grid">
          <div className="why-content">
            <div className="why-card">
              <h3>Não é falta de força de vontade</h3>
              <p>Você não é fraca. Você não está sendo preguiçosa. Isso é uma resposta emocional real do seu corpo.</p>
            </div>
            <div className="why-card">
              <h3>É resposta do cérebro</h3>
              <p>Quando está ansiosa, seu cérebro procura alívio rápido. E comida dá alívio instantâneo.</p>
            </div>
            <div className="why-card">
              <h3>Você aprende a lidar</h3>
              <p>Quando você entende o mecanismo, consegue intervir. Simples assim. Mas precisa das ferramentas certas.</p>
            </div>
          </div>
          <img src="https://images.unsplash.com/photo-1543286835-00b4ee482092?w=400&h=500&fit=crop" alt="Compreensão" className="why-image" />
        </div>
      </section>

      {/* EBOOK PRESENTATION */}
      <section className="ebook-presentation">
        <h2>"Como Parar de Comer por Ansiedade e Estresse"</h2>
        <p className="ebook-subtitle">O eBook que muitas mulheres esperavam encontrar</p>
        
        <div className="what-inside">
          <h3>O que você vai aprender:</h3>
          <div className="inside-grid">
            {whatYouLearn.map((item, idx) => (
              <div key={idx} className="inside-item">
                <span className="bullet">→</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="benefits-section">
        <h2>O que você vai sentir</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <h2>Quem já começou, muda</h2>
        <img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=300&fit=crop" alt="Liberdade" className="testimonials-hero-image" />
        <div className="testimonials-grid">
          {testimonials.map((test, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">"{test.text}"</p>
              <p className="testimonial-highlight">{test.highlight}</p>
              <p className="testimonial-name">— {test.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="offer-section">
        <div className="countdown-banner">
          <span className="countdown-icon">⏰</span>
          <span className="countdown-text">OFERTA ESPECIAL TERMINA EM: <strong>{minutesLeft} minuto{minutesLeft !== 1 ? 's' : ''}</strong></span>
        </div>
        <h2>Escolha sua opção</h2>
        <div className="price-cards-grid">
          <div className="price-card">
            <div className="price-badge">🎯 90% OFF</div>
            <p className="discount-label">Básico</p>
            <div className="price-block">
              <span className="anchor-price">R$ 99,90</span>
              <span className="current-price">R$ 9,99</span>
              <p className="price-note">Acesso ao guia completo em PDF</p>
            </div>
            <button className="btn-cta">COMPRAR AGORA</button>
            <p className="btn-note">✨ Receba por email em 2 minutos</p>
          </div>

          <div className="price-card featured">
            <div className="price-badge">🎯 90% OFF</div>
            <p className="discount-label">Recomendado</p>
            <div className="price-block">
              <span className="anchor-price">R$ 199,90</span>
              <span className="current-price">R$ 19,99</span>
              <p className="price-note">Guia + Bônus: 7 dias de desafio</p>
            </div>
            <button className="btn-cta">COMPRAR AGORA</button>
            <p className="btn-note">✨ Receba por email em 2 minutos</p>
          </div>
        </div>
      </section>

      {/* GUARANTEE SECTION */}
      <section className="guarantee-section">
        <h3>Minha garantia para você</h3>
        <p>Se você não sentir diferença nos primeiros 7 dias, basta me enviar uma mensagem que eu devolvo seu dinheiro.</p>
        <p className="guarantee-emphasis">Sem complicação. Sem perguntas. Sem mal-estar.</p>
        <p className="guarantee-reason">Eu acredito muito nesse material. E quero que você se sinta segura para começar.</p>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section">
        <h2>Perguntas frequentes</h2>
        <div className="faq-list">
          {faqs.map((faq, idx) => (
            <div key={idx} className="faq-item">
              <button
                className="faq-question"
                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
              >
                <span className="faq-q">P:</span>
                <p>{faq.q}</p>
                <span className="faq-toggle">{expandedFaq === idx ? '−' : '+'}</span>
              </button>
              {expandedFaq === idx && (
                <div className="faq-answer">
                  <span className="faq-a">R:</span>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="final-cta-grid">
          <img src="https://images.unsplash.com/photo-1488272690155-6cb416b375e9?w=400&h=400&fit=crop" alt="Sucesso" className="final-cta-image" />
          <div className="final-cta-content">
            <h2>Você não precisa continuar nessa luta sozinha</h2>
            <p>O primeiro passo é entender. E você consegue fazer isso hoje.</p>
            <button className="btn-final">QUERO COMEÇAR AGORA</button>
            <p className="cta-note">Acesso instantâneo • Sem complicações • Dinheiro de volta em 7 dias</p>
          </div>
        </div>
      </section>

      {/* BACK BUTTON */}
      <button className="btn-back" onClick={onBack}>← Voltar</button>
    </div>
  )
}

export default OffersPage
