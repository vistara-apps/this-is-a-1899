import React, { createContext, useContext, useReducer, useEffect } from 'react'

const QuizContext = createContext()

// Initial state
const initialState = {
  quizzes: [],
  currentQuiz: null,
  currentAttempt: null,
  quizAttempts: [],
}

// Action types
const ACTIONS = {
  LOAD_QUIZZES: 'LOAD_QUIZZES',
  ADD_QUIZ: 'ADD_QUIZ',
  UPDATE_QUIZ: 'UPDATE_QUIZ',
  DELETE_QUIZ: 'DELETE_QUIZ',
  SET_CURRENT_QUIZ: 'SET_CURRENT_QUIZ',
  START_ATTEMPT: 'START_ATTEMPT',
  UPDATE_ATTEMPT: 'UPDATE_ATTEMPT',
  FINISH_ATTEMPT: 'FINISH_ATTEMPT',
  LOAD_ATTEMPTS: 'LOAD_ATTEMPTS',
}

// Reducer
function quizReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOAD_QUIZZES:
      return { ...state, quizzes: action.payload }
    
    case ACTIONS.ADD_QUIZ:
      return { ...state, quizzes: [...state.quizzes, action.payload] }
    
    case ACTIONS.UPDATE_QUIZ:
      return {
        ...state,
        quizzes: state.quizzes.map(quiz =>
          quiz.quizId === action.payload.quizId ? action.payload : quiz
        )
      }
    
    case ACTIONS.DELETE_QUIZ:
      return {
        ...state,
        quizzes: state.quizzes.filter(quiz => quiz.quizId !== action.payload)
      }
    
    case ACTIONS.SET_CURRENT_QUIZ:
      return { ...state, currentQuiz: action.payload }
    
    case ACTIONS.START_ATTEMPT:
      return { ...state, currentAttempt: action.payload }
    
    case ACTIONS.UPDATE_ATTEMPT:
      return { ...state, currentAttempt: { ...state.currentAttempt, ...action.payload } }
    
    case ACTIONS.FINISH_ATTEMPT:
      return {
        ...state,
        currentAttempt: null,
        quizAttempts: [...state.quizAttempts, action.payload]
      }
    
    case ACTIONS.LOAD_ATTEMPTS:
      return { ...state, quizAttempts: action.payload }
    
    default:
      return state
  }
}

// Provider component
export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedQuizzes = localStorage.getItem('quizzes')
    const savedAttempts = localStorage.getItem('quizAttempts')
    
    if (savedQuizzes) {
      dispatch({ type: ACTIONS.LOAD_QUIZZES, payload: JSON.parse(savedQuizzes) })
    }
    
    if (savedAttempts) {
      dispatch({ type: ACTIONS.LOAD_ATTEMPTS, payload: JSON.parse(savedAttempts) })
    }
  }, [])

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('quizzes', JSON.stringify(state.quizzes))
  }, [state.quizzes])

  useEffect(() => {
    localStorage.setItem('quizAttempts', JSON.stringify(state.quizAttempts))
  }, [state.quizAttempts])

  // Actions
  const addQuiz = (quiz) => {
    const newQuiz = {
      ...quiz,
      quizId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    dispatch({ type: ACTIONS.ADD_QUIZ, payload: newQuiz })
    return newQuiz
  }

  const updateQuiz = (quiz) => {
    const updatedQuiz = {
      ...quiz,
      updatedAt: new Date().toISOString(),
    }
    dispatch({ type: ACTIONS.UPDATE_QUIZ, payload: updatedQuiz })
    return updatedQuiz
  }

  const deleteQuiz = (quizId) => {
    dispatch({ type: ACTIONS.DELETE_QUIZ, payload: quizId })
  }

  const getQuizById = (quizId) => {
    return state.quizzes.find(quiz => quiz.quizId === quizId)
  }

  const setCurrentQuiz = (quiz) => {
    dispatch({ type: ACTIONS.SET_CURRENT_QUIZ, payload: quiz })
  }

  const startQuizAttempt = (quizId) => {
    const attempt = {
      attemptId: Date.now().toString(),
      quizId,
      startedAt: new Date().toISOString(),
      currentQuestionIndex: 0,
      answers: [],
      score: 0,
      timeRemaining: null,
    }
    dispatch({ type: ACTIONS.START_ATTEMPT, payload: attempt })
    return attempt
  }

  const updateAttempt = (updates) => {
    dispatch({ type: ACTIONS.UPDATE_ATTEMPT, payload: updates })
  }

  const finishAttempt = (finalScore) => {
    const finishedAttempt = {
      ...state.currentAttempt,
      score: finalScore,
      completedAt: new Date().toISOString(),
    }
    dispatch({ type: ACTIONS.FINISH_ATTEMPT, payload: finishedAttempt })
    return finishedAttempt
  }

  const getQuizAttempts = (quizId) => {
    return state.quizAttempts.filter(attempt => attempt.quizId === quizId)
  }

  const value = {
    state,
    addQuiz,
    updateQuiz,
    deleteQuiz,
    getQuizById,
    setCurrentQuiz,
    startQuizAttempt,
    updateAttempt,
    finishAttempt,
    getQuizAttempts,
  }

  return (
    <QuizContext.Provider value={value}>
      {children}
    </QuizContext.Provider>
  )
}

export function useQuiz() {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider')
  }
  return context
}