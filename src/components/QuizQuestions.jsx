import React, { useState } from 'react'
import './QuizQuestions.css'

function QuizQuestions({ onSubmit, onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({
    challenge: '',
    timeAvailable: '',
    experience: '',
    motivation: ''
  })

  const questions = [
    {
      key: 'challenge',
      title: '🎯 Qual é seu maior desafio com a comida por ansiedade?',
      options: [
        'Comer sem controle quando ansioso',
        'Não conseguir parar de pensar em comida',
        'Culpa após comer por ansiedade',
        'Ciclos contínuos de ansiedade e comida'
      ]
    },
    {
      key: 'timeAvailable',
      title: '⏰ Quantas horas por semana você pode dedicar?',
      options: [
        'Menos de 3 horas',
        '3-5 horas',
        '5-8 horas',
        'Mais de 8 horas'
      ]
    },
    {
      key: 'experience',
      title: '💭 Há quanto tempo lida com isso?',
      options: [
        'Menos de 1 ano',
        '1-3 anos',
        '3-5 anos',
        'Mais de 5 anos'
      ]
    },
    {
      key: 'motivation',
      title: '💪 O que mais te motiva a mudar?',
      options: [
        'Saúde física',
        'Bem-estar mental',
        'Confiança e autoestima',
        'Qualidade de vida'
      ]
    }
  ]

  const question = questions[currentQuestion]
  const isLastQuestion = currentQuestion === questions.length - 1

  const handleSelectOption = (option) => {
    const newAnswers = {
      ...answers,
      [question.key]: option
    }
    setAnswers(newAnswers)

    if (isLastQuestion) {
      onSubmit(newAnswers)
    } else {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    } else {
      onBack()
    }
  }

  return (
    <div className="screen animation-fade">
      <div className="progress-bar">
        <div className="progress" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
      </div>

      <div className="quiz-container">
        <p className="question-counter">Pergunta {currentQuestion + 1} de {questions.length}</p>
        <h2>{question.title}</h2>

        <div className="options-grid">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option-btn ${answers[question.key] === option ? 'selected' : ''}`}
              onClick={() => handleSelectOption(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <button className="btn-secondary" onClick={handleBack}>
          ← Voltar
        </button>
      </div>
    </div>
  )
}

export default QuizQuestions
