import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import QuestionCard from '../components/QuestionCard'
import ProgressBar from '../components/ProgressBar'
import Timer from '../components/Timer'
import { ArrowRight, ArrowLeft } from 'lucide-react'

function TakeQuiz() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getQuizById, startQuizAttempt, updateAttempt, finishAttempt } = useQuiz()
  
  const [quiz, setQuiz] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [currentAnswers, setCurrentAnswers] = useState([])
  const [score, setScore] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [timeUp, setTimeUp] = useState(false)
  const [startTime] = useState(Date.now())
  const [attempt, setAttempt] = useState(null)

  useEffect(() => {
    const foundQuiz = getQuizById(id)
    if (foundQuiz) {
      setQuiz(foundQuiz)
      const newAttempt = startQuizAttempt(id)
      setAttempt(newAttempt)
    } else {
      navigate('/')
    }
  }, [id, getQuizById, startQuizAttempt, navigate])

  const currentQuestion = quiz?.questions[currentQuestionIndex]
  const isLastQuestion = currentQuestionIndex === (quiz?.questions.length - 1)

  const handleAnswer = (selectedOptions) => {
    setCurrentAnswers(selectedOptions)
  }

  const handleNext = () => {
    if (currentAnswers.length === 0) {
      alert('Please select an answer before continuing.')
      return
    }

    // Calculate score for current question
    const correctOptions = currentQuestion.options
      .filter(opt => opt.isCorrect)
      .map(opt => opt.id)
    
    const isCorrect = currentQuestion.type === 'multiple-choice'
      ? currentAnswers.length === 1 && correctOptions.includes(currentAnswers[0])
      : correctOptions.length === currentAnswers.length && 
        correctOptions.every(id => currentAnswers.includes(id)) &&
        currentAnswers.every(id => correctOptions.includes(id))

    const newAnswers = [...answers, {
      questionId: currentQuestion.id,
      selectedOptions: currentAnswers,
      isCorrect,
      timeSpent: currentQuestion.isTimed ? currentQuestion.timeLimit - (timeUp ? 0 : currentQuestion.timeLimit) : null
    }]

    setAnswers(newAnswers)
    
    if (isCorrect) {
      setScore(prev => prev + 1)
    }

    // Show feedback briefly
    setShowFeedback(true)
    
    setTimeout(() => {
      setShowFeedback(false)
      
      if (isLastQuestion) {
        // Quiz complete
        const finalScore = isCorrect ? score + 1 : score
        const timeSpent = Math.floor((Date.now() - startTime) / 1000)
        
        const completedAttempt = finishAttempt(finalScore)
        navigate(`/results/${id}`, { 
          state: { 
            score: finalScore, 
            totalQuestions: quiz.questions.length,
            timeSpent,
            answers: newAnswers,
            attempt: completedAttempt
          }
        })
      } else {
        // Move to next question
        setCurrentQuestionIndex(prev => prev + 1)
        setCurrentAnswers([])
        setTimeUp(false)
      }
    }, 1500)
  }

  const handleTimeUp = () => {
    setTimeUp(true)
    // Auto-submit with no answer
    setTimeout(() => {
      handleNext()
    }, 1000)
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
      setShowFeedback(false)
      setTimeUp(false)
      // Restore previous answers if any
      const prevAnswer = answers[currentQuestionIndex - 1]
      setCurrentAnswers(prevAnswer?.selectedOptions || [])
    }
  }

  if (!quiz) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading quiz...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Quiz Header */}
      <div className="text-center mb-lg">
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          {quiz.title}
        </h1>
        <p className="text-text-secondary mb-4">
          {quiz.description}
        </p>
        
        <ProgressBar 
          current={currentQuestionIndex + 1} 
          total={quiz.questions.length}
          className="mb-4"
        />
        
        {currentQuestion?.isTimed && !showFeedback && (
          <div className="flex justify-center mb-4">
            <Timer
              initialTime={currentQuestion.timeLimit}
              onTimeUp={handleTimeUp}
              variant="circular"
              autoStart={true}
            />
          </div>
        )}
      </div>

      {/* Question */}
      {currentQuestion && (
        <div className="mb-lg">
          <QuestionCard
            question={currentQuestion}
            onAnswer={handleAnswer}
            selectedAnswers={currentAnswers}
            showFeedback={showFeedback}
            disabled={showFeedback || timeUp}
          />
        </div>
      )}

      {/* Time Up Message */}
      {timeUp && !showFeedback && (
        <div className="text-center mb-lg">
          <div className="card bg-red-50 border-red-200">
            <p className="text-red-800 font-medium">
              ⏰ Time's up! Moving to the next question...
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0 || showFeedback}
          className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        <div className="text-sm text-text-secondary">
          Question {currentQuestionIndex + 1} of {quiz.questions.length}
        </div>

        <button
          onClick={handleNext}
          disabled={currentAnswers.length === 0 || showFeedback}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>{isLastQuestion ? 'Finish Quiz' : 'Next'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Current Score */}
      <div className="text-center mt-lg">
        <div className="inline-flex items-center space-x-4 text-sm text-text-secondary">
          <span>Current Score: {score}/{currentQuestionIndex}</span>
          {attempt && (
            <span>Started: {new Date(attempt.startedAt).toLocaleTimeString()}</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default TakeQuiz