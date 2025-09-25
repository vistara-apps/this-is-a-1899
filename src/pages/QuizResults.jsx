import React from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import ResultCard from '../components/ResultCard'

function QuizResults() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const { getQuizById } = useQuiz()

  const quiz = getQuizById(id)
  const results = location.state

  if (!quiz || !results) {
    return (
      <div className="text-center py-xl">
        <h1 className="text-2xl font-bold text-text-primary mb-4">
          Results Not Found
        </h1>
        <p className="text-text-secondary mb-6">
          We couldn't find the quiz results you're looking for.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="btn-primary"
        >
          Go Home
        </button>
      </div>
    )
  }

  const handleRetake = () => {
    navigate(`/quiz/${id}`)
  }

  const handleShare = () => {
    const shareText = `I just scored ${results.score}/${results.totalQuestions} (${Math.round((results.score / results.totalQuestions) * 100)}%) on "${quiz.title}"! 🎯`
    
    if (navigator.share) {
      navigator.share({
        title: `Quiz Results - ${quiz.title}`,
        text: shareText,
        url: `${window.location.origin}/quiz/${id}`
      })
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard.writeText(`${shareText}\n\nTake the quiz: ${window.location.origin}/quiz/${id}`)
        .then(() => alert('Results copied to clipboard!'))
        .catch(() => alert('Unable to copy results'))
    }
  }

  return (
    <div className="py-lg">
      <ResultCard
        score={results.score}
        totalQuestions={results.totalQuestions}
        timeSpent={results.timeSpent}
        quiz={quiz}
        onRetake={handleRetake}
        onShare={handleShare}
      />

      {/* Detailed Results */}
      {results.answers && (
        <div className="max-w-2xl mx-auto mt-xl">
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-lg">
              Question Breakdown
            </h3>
            
            <div className="space-y-4">
              {quiz.questions.map((question, index) => {
                const answer = results.answers[index]
                const isCorrect = answer?.isCorrect || false
                
                return (
                  <div key={question.id} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-text-secondary">
                          Q{index + 1}
                        </span>
                        <div className={`w-2 h-2 rounded-full ${
                          isCorrect ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                      </div>
                      <span className={`text-xs font-medium ${
                        isCorrect ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>
                    
                    <p className="text-text-primary font-medium mb-2">
                      {question.text}
                    </p>
                    
                    <div className="text-sm text-text-secondary">
                      <div className="mb-1">
                        <span className="font-medium">Your answer: </span>
                        {answer?.selectedOptions?.length > 0 
                          ? answer.selectedOptions
                              .map(optId => question.options.find(opt => opt.id === optId)?.text)
                              .join(', ')
                          : 'No answer'
                        }
                      </div>
                      
                      {!isCorrect && (
                        <div>
                          <span className="font-medium">Correct answer: </span>
                          {question.options
                            .filter(opt => opt.isCorrect)
                            .map(opt => opt.text)
                            .join(', ')
                          }
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default QuizResults