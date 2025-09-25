import React from 'react'

function ProgressBar({ current, total, className = '' }) {
  const progress = total > 0 ? (current / total) * 100 : 0

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between text-sm text-text-secondary mb-2">
        <span>Question {current} of {total}</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar