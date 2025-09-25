import React, { useState, useEffect } from 'react'
import { Clock } from 'lucide-react'

function Timer({ 
  initialTime, 
  onTimeUp, 
  variant = 'linear', 
  className = '',
  autoStart = true 
}) {
  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [isActive, setIsActive] = useState(autoStart)

  useEffect(() => {
    setTimeLeft(initialTime)
    setIsActive(autoStart)
  }, [initialTime, autoStart])

  useEffect(() => {
    let interval = null

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsActive(false)
            onTimeUp?.()
            return 0
          }
          return time - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, timeLeft, onTimeUp])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = initialTime > 0 ? (timeLeft / initialTime) * 100 : 0
  const isLowTime = timeLeft <= 10 && timeLeft > 0

  const formatTime = (time) => time.toString().padStart(2, '0')

  if (variant === 'circular') {
    const circumference = 2 * Math.PI * 45
    const strokeDashoffset = circumference - (progress / 100) * circumference

    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        <svg className="w-20 h-20 transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200"
          />
          <circle
            cx="40"
            cy="40"
            r="36"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`transition-all duration-1000 ${
              isLowTime ? 'text-red-500' : 'text-accent'
            }`}
          />
        </svg>
        <div className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${
          isLowTime ? 'text-red-500' : 'text-text-primary'
        }`}>
          {formatTime(minutes)}:{formatTime(seconds)}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Clock className={`h-4 w-4 ${isLowTime ? 'text-red-500' : 'text-text-secondary'}`} />
      <div className="flex flex-col">
        <div className={`text-sm font-medium ${
          isLowTime ? 'text-red-500' : 'text-text-primary'
        }`}>
          {formatTime(minutes)}:{formatTime(seconds)}
        </div>
        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ${
              isLowTime ? 'bg-red-500' : 'bg-accent'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Timer