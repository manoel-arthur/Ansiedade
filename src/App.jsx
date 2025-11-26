import React, { useState } from 'react'
import Welcome from './components/Welcome'
import NameCollector from './components/NameCollector'
import EatingQuiz from './components/EatingQuiz'
import OffersPage from './components/OffersPage'
import './App.css'

function App() {
  const [step, setStep] = useState(0)
  const [userInfo, setUserInfo] = useState({
    name: ''
  })

  const handleNameSubmit = (name) => {
    setUserInfo(prev => ({ ...prev, name }))
    setStep(2)
  }

  const handleQuizComplete = () => {
    setStep(3)
  }

  const handleBack = () => {
    setStep(Math.max(0, step - 1))
  }

  return (
    <div className="app-container">
      {step === 0 && <Welcome onNext={() => setStep(1)} />}
      {step === 1 && <NameCollector onSubmit={handleNameSubmit} onBack={handleBack} />}
      {step === 2 && <EatingQuiz onComplete={handleQuizComplete} />}
      {step === 3 && <OffersPage userInfo={userInfo} onBack={handleBack} />}
    </div>
  )
}

export default App
