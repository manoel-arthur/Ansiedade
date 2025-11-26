import React, { useState } from 'react'
import './EatingQuiz.css'

function EatingQuiz({ onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [showResult, setShowResult] = useState(false)

  const quizTitles = [
    "Você Come por Ansiedade ou Fome?",
    "Descubra Seu Tipo de Fome",
    "Seu Cérebro ou Seu Estômago Está com Fome?"
  ]

  const quizIntro = "Muitas mulheres comem por ansiedade sem nem perceber. Este quiz vai ajudar você a entender melhor os sinais do seu corpo e mente. Sem julgamento. Apenas compreensão."

  const questions = [
    {
      q: "Quando você sente vontade de comer, seu estômago está realmente vazio?",
      options: ["Quase nunca. Como mesmo sem fome.", "Às vezes. Mas a vontade vem da mente.", "Geralmente sim. Tenho fome de verdade.", "Não sei identificar."],
      images: ["https://images.unsplash.com/photo-1495195134817-aeb325ef3c4f?w=600&h=400&fit=crop"]
    },
    {
      q: "Em que situações você mais sente vontade de comer?",
      options: ["Quando estou ansiosa, estressada ou triste.", "Durante o dia, normal e natural.", "À noite, quando fico sozinha.", "Quando estou próxima de comida."],
      images: ["https://images.unsplash.com/photo-1544434711219-553eb213f72d?w=600&h=400&fit=crop"]
    },
    {
      q: "Como você se sente DEPOIS de comer sem realmente estar com fome?",
      options: ["Culpada, arrependida, vazia.", "Saciada e satisfeita.", "Um pouco melhor, mas depois a culpa vem.", "Nem penso sobre isso."],
      images: ["https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=600&h=400&fit=crop"]
    },
    {
      q: "Você consegue parar de comer quando começa?",
      options: ["Não. Como até ficar muito cheia.", "Consigo parar, mas é difícil.", "Sim, com facilidade.", "Depende do momento."],
      images: ["https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop"]
    },
    {
      q: "Você come escondido ou discretamente?",
      options: ["Sim, com frequência.", "Às vezes, quando estou em certos estados emocionais.", "Não, como normalmente.", "Prefiro não responder."],
      images: ["https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=400&fit=crop"]
    },
    {
      q: "Qual frase melhor descreve você?",
      options: ["Minha mente me leva para comida quando estou ansiosa.", "Meu corpo me pede comida quando precisa de energia.", "Ambas, mas a ansiedade é mais forte.", "Não me identifico com nenhuma."],
      images: ["https://images.unsplash.com/photo-1516321318423-f06f70504ab0?w=600&h=400&fit=crop"]
    },
    {
      q: "Com que frequência isso acontece?",
      options: ["Quase todos os dias.", "Algumas vezes por semana.", "Ocasionalmente.", "Raramente."],
      images: ["https://images.unsplash.com/photo-1496517046620-ae3a03ecc861?w=600&h=400&fit=crop"]
    },
    {
      q: "O que você gostaria que mudasse?",
      options: ["Entender por que como quando estou ansiosa.", "Ter controle sobre meus impulsos.", "Parar de me sentir culpada.", "Tudo acima."],
      images: ["https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=400&fit=crop"]
    }
  ]

  const calculateResult = () => {
    let emotionalScore = 0
    let physicalScore = 0

    const emotionalAnswers = [0, 0, 0, 0, 0, 0, 0, 0]
    const physicalAnswers = [2, 1, 1, 1, 1, 1, 3, 1]

    answers.forEach((answer, idx) => {
      if (emotionalAnswers[idx] === answer) emotionalScore++
      if (physicalAnswers[idx] === answer) physicalScore++
    })

    if (emotionalScore >= 5) return 'emotional'
    if (physicalScore >= 5) return 'physical'
    return 'mixed'
  }

  const handleAnswer = (optionIndex) => {
    const newAnswers = [...answers, optionIndex]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResult(false)
  }

  const getResultContent = () => {
    const resultType = calculateResult()

    if (resultType === 'emotional') {
      return {
        title: "🧠 Você come por Ansiedade",
        description: "Seu corpo busca comida como forma de acalmar a mente. Quando está ansiosa, estressada ou sobrecarregada, a comida vira um conforto instantâneo. Você não está sozinha - isso é muito comum.",
        recommendation: "Aprender a identificar seus gatilhos emocionais é o primeiro passo para mudança real. Existem técnicas simples que você pode usar para acalmar a mente sem comida.",
        cta: "Conheça o guia prático"
      }
    } else if (resultType === 'physical') {
      return {
        title: "🍎 Você tem Fome Principalmente Física",
        description: "Parabéns! Você consegue identificar bem quando está com fome de verdade. Isso significa que sua relação com comida é mais equilibrada, mas a ansiedade ainda pode influenciar às vezes.",
        recommendation: "Mantenha essa clareza e trabalhe para fortalecer ainda mais o controle emocional em momentos de estresse.",
        cta: "Aprofunde ainda mais"
      }
    } else {
      return {
        title: "⚖️ Você tem Fome Mista (Emocional + Física)",
        description: "É muito comum! Às vezes você tem fome física real, outras vezes é pura ansiedade. O desafio é distinguir entre as duas e responder de forma diferente a cada situação.",
        recommendation: "Aprender a criar pausas antes de comer e a identificar o que seu corpo realmente está pedindo pode transformar completamente essa dinâmica.",
        cta: "Descubra como equilibrar"
      }
    }
  }

  const result = showResult ? getResultContent() : null

  if (showResult) {
    return (
      <div className="quiz-page">
        <div className="result-container">
          <h2 className="result-title">{result.title}</h2>
          <p className="result-description">{result.description}</p>
          
          <div className="result-recommendation">
            <h3>O que fazer agora?</h3>
            <p>{result.recommendation}</p>
          </div>

          <div className="result-cta">
            <h3>Próximo Passo</h3>
            <p>Para aprofundar sua compreensão e ter ferramentas práticas, conheça o guia completo:</p>
            <h4>"Como Parar de Comer por Ansiedade e Estresse"</h4>
            <p className="cta-text">Um material simples, direto e prático, desenvolvido especialmente para mulheres como você.</p>
            <button className="btn-discover" onClick={onComplete}>
              Descobrir o Guia Completo →
            </button>
          </div>

          <button className="btn-retake" onClick={handleReset}>
            ← Refazer o Quiz
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <h1 className="quiz-title">{quizTitles[Math.floor(Math.random() * quizTitles.length)]}</h1>
        <p className="quiz-intro">{quizIntro}</p>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
        </div>
        <p className="progress-text">{currentQuestion + 1} de {questions.length}</p>
      </div>

      <div className="quiz-content">
        <img src={questions[currentQuestion].images[0]} alt="Quiz" className="quiz-image" />
        
        <div className="quiz-question-container">
          <h2 className="quiz-question">{questions[currentQuestion].q}</h2>
          
          <div className="quiz-options">
            {questions[currentQuestion].options.map((option, idx) => (
              <button
                key={idx}
                className="quiz-option"
                onClick={() => handleAnswer(idx)}
              >
                <span className="option-bullet">→</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default EatingQuiz
