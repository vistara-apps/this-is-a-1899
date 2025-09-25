import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useQuiz } from '../context/QuizContext'
import { Plus, Trash2, Clock, Settings, Save, Eye } from 'lucide-react'

function CreateQuiz() {
  const navigate = useNavigate()
  const location = useLocation()
  const { addQuiz, updateQuiz } = useQuiz()
  
  const editQuiz = location.state?.editQuiz
  const isEditing = !!editQuiz

  const [quiz, setQuiz] = useState({
    title: '',
    description: '',
    questions: []
  })

  const [currentQuestion, setCurrentQuestion] = useState({
    id: '',
    type: 'multiple-choice',
    text: '',
    options: [
      { id: '1', text: '', isCorrect: false },
      { id: '2', text: '', isCorrect: false }
    ],
    isTimed: false,
    timeLimit: 30,
    conditionalLogic: null
  })

  const [editingIndex, setEditingIndex] = useState(-1)
  const [showPreview, setShowPreview] = useState(false)

  useEffect(() => {
    if (editQuiz) {
      setQuiz(editQuiz)
    }
  }, [editQuiz])

  const addOption = () => {
    const newOption = {
      id: Date.now().toString(),
      text: '',
      isCorrect: false
    }
    setCurrentQuestion(prev => ({
      ...prev,
      options: [...prev.options, newOption]
    }))
  }

  const removeOption = (optionId) => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options.filter(opt => opt.id !== optionId)
    }))
  }

  const updateOption = (optionId, field, value) => {
    setCurrentQuestion(prev => ({
      ...prev,
      options: prev.options.map(opt => 
        opt.id === optionId 
          ? { ...opt, [field]: value }
          : field === 'isCorrect' && prev.type === 'multiple-choice' 
            ? { ...opt, isCorrect: false }
            : opt
      )
    }))
  }

  const addQuestion = () => {
    if (!currentQuestion.text.trim() || !currentQuestion.options.some(opt => opt.text.trim())) {
      alert('Please fill in the question text and at least one option.')
      return
    }

    if (!currentQuestion.options.some(opt => opt.isCorrect)) {
      alert('Please mark at least one option as correct.')
      return
    }

    const questionToAdd = {
      ...currentQuestion,
      id: editingIndex >= 0 ? quiz.questions[editingIndex].id : Date.now().toString(),
      order: editingIndex >= 0 ? quiz.questions[editingIndex].order : quiz.questions.length
    }

    if (editingIndex >= 0) {
      setQuiz(prev => ({
        ...prev,
        questions: prev.questions.map((q, index) => 
          index === editingIndex ? questionToAdd : q
        )
      }))
      setEditingIndex(-1)
    } else {
      setQuiz(prev => ({
        ...prev,
        questions: [...prev.questions, questionToAdd]
      }))
    }

    // Reset form
    setCurrentQuestion({
      id: '',
      type: 'multiple-choice',
      text: '',
      options: [
        { id: '1', text: '', isCorrect: false },
        { id: '2', text: '', isCorrect: false }
      ],
      isTimed: false,
      timeLimit: 30,
      conditionalLogic: null
    })
  }

  const editQuestion = (index) => {
    setCurrentQuestion(quiz.questions[index])
    setEditingIndex(index)
  }

  const deleteQuestion = (index) => {
    setQuiz(prev => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index)
    }))
  }

  const saveQuiz = () => {
    if (!quiz.title.trim()) {
      alert('Please enter a quiz title.')
      return
    }

    if (quiz.questions.length === 0) {
      alert('Please add at least one question.')
      return
    }

    try {
      let savedQuiz
      if (isEditing) {
        savedQuiz = updateQuiz(quiz)
      } else {
        savedQuiz = addQuiz(quiz)
      }
      
      navigate(`/quiz/${savedQuiz.quizId}`)
    } catch (error) {
      alert('Error saving quiz. Please try again.')
    }
  }

  const previewQuiz = () => {
    if (quiz.questions.length === 0) {
      alert('Please add at least one question to preview.')
      return
    }
    setShowPreview(true)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-lg">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          {isEditing ? 'Edit Quiz' : 'Create New Quiz'}
        </h1>
        <p className="text-text-secondary">
          Build an interactive quiz with timed questions and branching logic.
        </p>
      </div>

      {/* Quiz Details */}
      <div className="card mb-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Quiz Details</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Quiz Title *
            </label>
            <input
              type="text"
              value={quiz.title}
              onChange={(e) => setQuiz(prev => ({ ...prev, title: e.target.value }))}
              className="input"
              placeholder="Enter quiz title..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Description
            </label>
            <textarea
              value={quiz.description}
              onChange={(e) => setQuiz(prev => ({ ...prev, description: e.target.value }))}
              className="input"
              rows="3"
              placeholder="Describe what this quiz is about..."
            />
          </div>
        </div>
      </div>

      {/* Question Builder */}
      <div className="card mb-lg">
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          {editingIndex >= 0 ? 'Edit Question' : 'Add Question'}
        </h2>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Question Type
              </label>
              <select
                value={currentQuestion.type}
                onChange={(e) => setCurrentQuestion(prev => ({ ...prev, type: e.target.value }))}
                className="input"
              >
                <option value="multiple-choice">Multiple Choice</option>
                <option value="multi-select">Multi-Select</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                <Clock className="inline h-4 w-4 mr-1" />
                Time Limit (seconds)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={currentQuestion.isTimed}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, isTimed: e.target.checked }))}
                  className="rounded"
                />
                <input
                  type="number"
                  value={currentQuestion.timeLimit}
                  onChange={(e) => setCurrentQuestion(prev => ({ ...prev, timeLimit: parseInt(e.target.value) || 30 }))}
                  disabled={!currentQuestion.isTimed}
                  className="input flex-1"
                  min="5"
                  max="300"
                />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Question Text *
            </label>
            <textarea
              value={currentQuestion.text}
              onChange={(e) => setCurrentQuestion(prev => ({ ...prev, text: e.target.value }))}
              className="input"
              rows="2"
              placeholder="Enter your question..."
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Answer Options *
            </label>
            <div className="space-y-2">
              {currentQuestion.options.map((option, index) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <input
                    type={currentQuestion.type === 'multiple-choice' ? 'radio' : 'checkbox'}
                    name="correct-answer"
                    checked={option.isCorrect}
                    onChange={(e) => updateOption(option.id, 'isCorrect', e.target.checked)}
                    className="mt-1"
                  />
                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) => updateOption(option.id, 'text', e.target.value)}
                    className="input flex-1"
                    placeholder={`Option ${index + 1}...`}
                  />
                  {currentQuestion.options.length > 2 && (
                    <button
                      onClick={() => removeOption(option.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            
            <button
              onClick={addOption}
              className="btn-outline text-sm mt-2 flex items-center space-x-1"
            >
              <Plus className="h-3 w-3" />
              <span>Add Option</span>
            </button>
          </div>
        </div>
        
        <div className="flex space-x-2 mt-lg">
          <button onClick={addQuestion} className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>{editingIndex >= 0 ? 'Update Question' : 'Add Question'}</span>
          </button>
          
          {editingIndex >= 0 && (
            <button 
              onClick={() => {
                setEditingIndex(-1)
                setCurrentQuestion({
                  id: '',
                  type: 'multiple-choice',
                  text: '',
                  options: [
                    { id: '1', text: '', isCorrect: false },
                    { id: '2', text: '', isCorrect: false }
                  ],
                  isTimed: false,
                  timeLimit: 30,
                  conditionalLogic: null
                })
              }}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Questions List */}
      {quiz.questions.length > 0 && (
        <div className="card mb-lg">
          <h2 className="text-xl font-semibold text-text-primary mb-4">
            Questions ({quiz.questions.length})
          </h2>
          
          <div className="space-y-3">
            {quiz.questions.map((question, index) => (
              <div key={question.id} className="p-4 border border-gray-200 rounded-md">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm font-medium text-text-secondary">
                        Q{index + 1}
                      </span>
                      <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                        {question.type}
                      </span>
                      {question.isTimed && (
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {question.timeLimit}s
                        </span>
                      )}
                    </div>
                    <p className="text-text-primary font-medium mb-2">
                      {question.text}
                    </p>
                    <div className="text-sm text-text-secondary">
                      {question.options.filter(opt => opt.isCorrect).length} correct answer(s)
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => editQuestion(index)}
                      className="text-accent hover:text-accent/80 p-1"
                    >
                      <Settings className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => deleteQuestion(index)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={previewQuiz}
          disabled={quiz.questions.length === 0}
          className="btn-outline flex items-center justify-center space-x-2"
        >
          <Eye className="h-4 w-4" />
          <span>Preview Quiz</span>
        </button>
        
        <button
          onClick={saveQuiz}
          className="btn-primary flex items-center justify-center space-x-2"
        >
          <Save className="h-4 w-4" />
          <span>{isEditing ? 'Update Quiz' : 'Save & Publish Quiz'}</span>
        </button>
      </div>
    </div>
  )
}

export default CreateQuiz