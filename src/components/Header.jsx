import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Brain, Plus, User } from 'lucide-react'

function Header() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-primary hover:text-accent transition-colors">
            <Brain className="h-8 w-8" />
            <span className="text-xl font-bold">QuizFlow AR</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors hover:text-accent ${
                isActive('/') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/create" 
              className={`text-sm font-medium transition-colors hover:text-accent ${
                isActive('/create') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              Create Quiz
            </Link>
            <Link 
              to="/my-quizzes" 
              className={`text-sm font-medium transition-colors hover:text-accent ${
                isActive('/my-quizzes') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              My Quizzes
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link 
              to="/create" 
              className="btn-primary flex items-center space-x-2 text-sm"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Create Quiz</span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden py-3 border-t border-gray-100">
          <nav className="flex justify-around">
            <Link 
              to="/" 
              className={`text-xs font-medium transition-colors hover:text-accent ${
                isActive('/') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/create" 
              className={`text-xs font-medium transition-colors hover:text-accent ${
                isActive('/create') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              Create
            </Link>
            <Link 
              to="/my-quizzes" 
              className={`text-xs font-medium transition-colors hover:text-accent ${
                isActive('/my-quizzes') ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              My Quizzes
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header