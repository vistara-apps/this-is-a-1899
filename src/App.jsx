import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { QuizProvider } from './context/QuizContext'
import Header from './components/Header'
import Home from './pages/Home'
import CreateQuiz from './pages/CreateQuiz'
import TakeQuiz from './pages/TakeQuiz'
import QuizResults from './pages/QuizResults'
import MyQuizzes from './pages/MyQuizzes'

function App() {
  return (
    <QuizProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-lg">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateQuiz />} />
            <Route path="/quiz/:id" element={<TakeQuiz />} />
            <Route path="/results/:id" element={<QuizResults />} />
            <Route path="/my-quizzes" element={<MyQuizzes />} />
          </Routes>
        </main>
      </div>
    </QuizProvider>
  )
}

export default App