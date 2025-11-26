import React, { useState } from 'react'
import Welcome from './components/Welcome'
import NameCollector from './components/NameCollector'
import QuizQuestions from './components/QuizQuestions'
import OffersPage from './components/OffersPage'
import './App.css'

function App() {
  const [step, setStep] = useState(0)
  const [userInfo, setUserInfo] = useState({
    name: '',
    challenge: '',
    timeAvailable: '',
    experience: '',
    motivation: ''
  })

  const handleNameSubmit = (name) => {
    setUserInfo(prev => ({ ...prev, name }))
    setStep(2)
  }

  const handleQuizSubmit = (answers) => {
    setUserInfo(prev => ({
      ...prev,
      challenge: answers.challenge,
      timeAvailable: answers.timeAvailable,
      experience: answers.experience,
      motivation: answers.motivation
    }))
    setStep(4)
  }

  const handleBack = () => {
    setStep(Math.max(0, step - 1))
  }

  return (
    <div className="app-container">
      {step === 0 && <Welcome onNext={() => setStep(1)} />}
      {step === 1 && <NameCollector onSubmit={handleNameSubmit} onBack={handleBack} />}
      {step === 2 && <QuizQuestions onSubmit={handleQuizSubmit} onBack={handleBack} />}
      {step === 4 && <OffersPage userInfo={userInfo} onBack={handleBack} />}
    </div>
  )
}

export default App
