import React from 'react'
import { Link } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { Plus, Play, Users, Clock, Zap } from 'lucide-react'

function Home() {
  const { state } = useQuiz()
  const recentQuizzes = state.quizzes.slice(-6).reverse()

  const features = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Intuitive Builder",
      description: "Create engaging quizzes with our easy-to-use drag-and-drop interface"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Timed Challenges",
      description: "Add excitement with customizable timers for questions or entire quizzes"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Dynamic Flow",
      description: "Create personalized quiz paths with conditional branching logic"
    }
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-xl">
        <h1 className="text-4xl sm:text-5xl font-bold text-text-primary mb-lg animate-fade-in">
          Create Interactive Quizzes
          <span className="block text-accent">with Branching Logic</span>
        </h1>
        <p className="text-xl text-text-secondary mb-lg max-w-2xl mx-auto animate-fade-in">
          Build engaging, timed quizzes that adapt to user responses. 
          Perfect for education, training, and entertainment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <Link to="/create" className="btn-primary text-lg px-8 py-3 flex items-center justify-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Create Your First Quiz</span>
          </Link>
          <Link to="/my-quizzes" className="btn-outline text-lg px-8 py-3 flex items-center justify-center space-x-2">
            <Play className="h-5 w-5" />
            <span>Browse Quizzes</span>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xl">
        {features.map((feature, index) => (
          <div key={index} className="card text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {feature.title}
            </h3>
            <p className="text-text-secondary">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Quizzes */}
      {recentQuizzes.length > 0 && (
        <div className="mb-xl">
          <div className="flex items-center justify-between mb-lg">
            <h2 className="text-2xl font-semibold text-text-primary">
              Recent Quizzes
            </h2>
            <Link to="/my-quizzes" className="text-accent hover:text-accent/80 font-medium">
              View All →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {recentQuizzes.map((quiz, index) => (
              <div key={quiz.quizId} className="card hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-text-primary line-clamp-2">
                    {quiz.title}
                  </h3>
                </div>
                
                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                  {quiz.description}
                </p>
                
                <div className="flex items-center justify-between text-xs text-text-secondary mb-4">
                  <span>{quiz.questions.length} questions</span>
                  <span>{new Date(quiz.createdAt).toLocaleDateString()}</span>
                </div>
                
                <div className="flex gap-2">
                  <Link 
                    to={`/quiz/${quiz.quizId}`}
                    className="btn-primary flex-1 text-sm py-2 flex items-center justify-center space-x-1"
                  >
                    <Play className="h-3 w-3" />
                    <span>Take Quiz</span>
                  </Link>
                  <Link 
                    to="/create"
                    state={{ editQuiz: quiz }}
                    className="btn-outline flex-1 text-sm py-2 text-center"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Getting Started */}
      {state.quizzes.length === 0 && (
        <div className="text-center py-xl">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-text-primary mb-2">
              Ready to get started?
            </h3>
            <p className="text-text-secondary mb-6">
              Create your first interactive quiz in minutes. No experience required!
            </p>
            <Link to="/create" className="btn-primary inline-flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Create Quiz Now</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home