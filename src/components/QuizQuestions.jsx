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
      title: '🎯 Qual é seu maior desafio agora?',
      options: [
        'Falta de experiência',
        'Falta de tempo',
        'Falta de direção',
        'Falta de motivação'
      ]
    },
    {
      key: 'timeAvailable',
      title: '⏰ Quanto tempo você pode dedicar por semana?',
      options: [
        'Menos de 5 horas',
        '5-10 horas',
        '10-20 horas',
        'Mais de 20 horas'
      ]
    },
    {
      key: 'experience',
      title: '💼 Qual é seu nível de experiência?',
      options: [
        'Iniciante',
        'Intermediário',
        'Avançado',
        'Especialista'
      ]
    },
    {
      key: 'motivation',
      title: '🔥 O que mais te motiva?',
      options: [
        'Crescimento pessoal',
        'Ganhos financeiros',
        'Reconhecimento',
        'Impacto social'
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
