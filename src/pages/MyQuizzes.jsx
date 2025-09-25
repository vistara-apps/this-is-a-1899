import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { Plus, Play, Edit, Trash2, Calendar, Users, Clock, Share } from 'lucide-react'

function MyQuizzes() {
  const { state, deleteQuiz, getQuizAttempts } = useQuiz()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

  const handleDelete = (quizId) => {
    deleteQuiz(quizId)
    setShowDeleteConfirm(null)
  }

  const handleShare = (quiz) => {
    const shareUrl = `${window.location.origin}/quiz/${quiz.quizId}`
    
    if (navigator.share) {
      navigator.share({
        title: quiz.title,
        text: quiz.description,
        url: shareUrl
      })
    } else {
      navigator.clipboard.writeText(shareUrl)
        .then(() => alert('Quiz link copied to clipboard!'))
        .catch(() => alert('Unable to copy link'))
    }
  }

  const getQuizStats = (quiz) => {
    const attempts = getQuizAttempts(quiz.quizId)
    return {
      totalAttempts: attempts.length,
      averageScore: attempts.length > 0 
        ? Math.round((attempts.reduce((sum, att) => sum + att.score, 0) / attempts.length))
        : 0
    }
  }

  if (state.quizzes.length === 0) {
    return (
      <div className="text-center py-xl">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Plus className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-4">
            No Quizzes Yet
          </h1>
          <p className="text-text-secondary mb-8">
            You haven't created any quizzes yet. Start building your first interactive quiz now!
          </p>
          <Link to="/create" className="btn-primary inline-flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Your First Quiz</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            My Quizzes
          </h1>
          <p className="text-text-secondary">
            Manage and share your interactive quizzes
          </p>
        </div>
        
        <Link to="/create" className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Quiz</span>
        </Link>
      </div>

      {/* Quiz Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {state.quizzes.map((quiz) => {
          const stats = getQuizStats(quiz)
          
          return (
            <div key={quiz.quizId} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-text-primary line-clamp-2 flex-1 mr-2">
                  {quiz.title}
                </h3>
                <div className="flex space-x-1">
                  <button
                    onClick={() => handleShare(quiz)}
                    className="text-text-secondary hover:text-accent p-1"
                    title="Share quiz"
                  >
                    <Share className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(quiz.quizId)}
                    className="text-text-secondary hover:text-red-500 p-1"
                    title="Delete quiz"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                {quiz.description || 'No description provided'}
              </p>
              
              {/* Quiz Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Users className="h-3 w-3" />
                  <span>{quiz.questions.length} questions</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Play className="h-3 w-3" />
                  <span>{stats.totalAttempts} attempts</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(quiz.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>Avg: {stats.averageScore}pts</span>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex gap-2">
                <Link 
                  to={`/quiz/${quiz.quizId}`}
                  className="btn-primary flex-1 text-sm py-2 flex items-center justify-center space-x-1"
                >
                  <Play className="h-3 w-3" />
                  <span>Take</span>
                </Link>
                <Link 
                  to="/create"
                  state={{ editQuiz: quiz }}
                  className="btn-outline flex-1 text-sm py-2 flex items-center justify-center space-x-1"
                >
                  <Edit className="h-3 w-3" />
                  <span>Edit</span>
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg p-lg max-w-md w-full animate-fade-in">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Delete Quiz
            </h3>
            <p className="text-text-secondary mb-6">
              Are you sure you want to delete this quiz? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Summary */}
      <div className="mt-xl">
        <div className="card">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Overview
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-accent">
                {state.quizzes.length}
              </div>
              <div className="text-sm text-text-secondary">
                Total Quizzes
              </div>
            </div>
            
            <div>
              <div className="text-2xl font-bold text-accent">
                {state.quizzes.reduce((sum, quiz) => sum + quiz.questions.length, 0)}
              </div>
              <div className="text-sm text-text-secondary">
                Total Questions
              </div>
            </div>
            
            <div>
              <div className="text-2xl font-bold text-accent">
                {state.quizAttempts.length}
              </div>
              <div className="text-sm text-text-secondary">
                Total Attempts
              </div>
            </div>
            
            <div>
              <div className="text-2xl font-bold text-accent">
                {state.quizAttempts.length > 0 
                  ? Math.round((state.quizAttempts.reduce((sum, att) => sum + att.score, 0) / state.quizAttempts.length))
                  : 0}
              </div>
              <div className="text-sm text-text-secondary">
                Avg Score
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyQuizzes