import React from 'react'
import { Trophy, Target, Clock, RotateCcw } from 'lucide-react'

function ResultCard({ 
  score, 
  totalQuestions, 
  timeSpent, 
  quiz,
  onRetake,
  onShare 
}) {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0
  
  const getPerformanceLevel = () => {
    if (percentage >= 90) return { level: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-100' }
    if (percentage >= 80) return { level: 'Great', color: 'text-blue-600', bgColor: 'bg-blue-100' }
    if (percentage >= 70) return { level: 'Good', color: 'text-yellow-600', bgColor: 'bg-yellow-100' }
    if (percentage >= 60) return { level: 'Fair', color: 'text-orange-600', bgColor: 'bg-orange-100' }
    return { level: 'Needs Improvement', color: 'text-red-600', bgColor: 'bg-red-100' }
  }

  const performance = getPerformanceLevel()
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card text-center animate-slide-up">
        <div className="mb-lg">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${performance.bgColor} mb-4`}>
            <Trophy className={`h-10 w-10 ${performance.color}`} />
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Quiz Complete!
          </h1>
          <p className="text-lg text-text-secondary">
            {quiz.title}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-lg">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Target className="h-5 w-5 text-accent mr-2" />
              <span className="text-sm font-medium text-text-secondary">Score</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {score}/{totalQuestions}
            </div>
            <div className={`text-sm font-medium ${performance.color}`}>
              {percentage}% • {performance.level}
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Clock className="h-5 w-5 text-accent mr-2" />
              <span className="text-sm font-medium text-text-secondary">Time</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {formatTime(timeSpent || 0)}
            </div>
            <div className="text-sm text-text-secondary">
              Total time
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Trophy className="h-5 w-5 text-accent mr-2" />
              <span className="text-sm font-medium text-text-secondary">Rank</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              #{Math.floor(Math.random() * 100) + 1}
            </div>
            <div className="text-sm text-text-secondary">
              This week
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onRetake}
            className="btn-outline flex items-center justify-center space-x-2"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Retake Quiz</span>
          </button>
          
          <button 
            onClick={onShare}
            className="btn-primary"
          >
            Share Results
          </button>
        </div>

        <div className="mt-lg pt-lg border-t border-gray-200">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Performance Breakdown
          </h3>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-2">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultCard