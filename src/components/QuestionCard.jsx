import React, { useState } from 'react'
import { CheckCircle, Circle, Square, CheckSquare } from 'lucide-react'

function QuestionCard({ 
  question, 
  onAnswer, 
  selectedAnswers = [], 
  showFeedback = false,
  disabled = false 
}) {
  const [localSelected, setLocalSelected] = useState(selectedAnswers)

  const handleOptionSelect = (optionId) => {
    if (disabled) return

    let newSelected
    
    if (question.type === 'multiple-choice') {
      newSelected = [optionId]
    } else if (question.type === 'multi-select') {
      newSelected = localSelected.includes(optionId)
        ? localSelected.filter(id => id !== optionId)
        : [...localSelected, optionId]
    }
    
    setLocalSelected(newSelected)
    onAnswer(newSelected)
  }

  const getOptionIcon = (option, isSelected) => {
    const isCorrect = option.isCorrect
    const showCorrectness = showFeedback

    if (question.type === 'multiple-choice') {
      if (showCorrectness) {
        if (isCorrect) {
          return <CheckCircle className="h-5 w-5 text-green-500" />
        } else if (isSelected && !isCorrect) {
          return <Circle className="h-5 w-5 text-red-500" />
        }
      }
      return isSelected 
        ? <CheckCircle className="h-5 w-5 text-accent" />
        : <Circle className="h-5 w-5 text-gray-400" />
    } else {
      if (showCorrectness) {
        if (isCorrect) {
          return <CheckSquare className="h-5 w-5 text-green-500" />
        } else if (isSelected && !isCorrect) {
          return <Square className="h-5 w-5 text-red-500" />
        }
      }
      return isSelected 
        ? <CheckSquare className="h-5 w-5 text-accent" />
        : <Square className="h-5 w-5 text-gray-400" />
    }
  }

  const getOptionStyle = (option, isSelected) => {
    if (showFeedback) {
      if (option.isCorrect) {
        return 'border-green-500 bg-green-50'
      } else if (isSelected && !option.isCorrect) {
        return 'border-red-500 bg-red-50'
      }
    }
    
    if (isSelected) {
      return 'border-accent bg-accent/5'
    }
    
    return 'border-gray-200 hover:border-gray-300'
  }

  return (
    <div className="card animate-slide-up">
      <div className="mb-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          {question.text}
        </h2>
        <p className="text-sm text-text-secondary">
          {question.type === 'multiple-choice' ? 'Select one answer' : 'Select all that apply'}
        </p>
      </div>

      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = localSelected.includes(option.id)
          
          return (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              disabled={disabled}
              className={`w-full p-4 rounded-md border-2 transition-all duration-200 text-left flex items-center space-x-3 ${
                getOptionStyle(option, isSelected)
              } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
            >
              {getOptionIcon(option, isSelected)}
              <span className="flex-1 text-text-primary">
                {option.text}
              </span>
            </button>
          )
        })}
      </div>

      {showFeedback && (
        <div className="mt-lg p-4 rounded-md bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-800">
            {localSelected.some(id => question.options.find(opt => opt.id === id)?.isCorrect)
              ? '✓ Correct!' 
              : '✗ Incorrect. The correct answer(s) are highlighted above.'}
          </p>
        </div>
      )}
    </div>
  )
}

export default QuestionCard