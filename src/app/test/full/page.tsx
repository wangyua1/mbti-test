'use client'

import { useState, useEffect } from 'react'
import { QuestionCard, Question, Answer } from '@/components/test/QuestionCard'
import { Button } from '@/components/ui/button'
import { calculateMBTI } from '@/lib/mbti-calculator'

export default function FullTestPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [testComplete, setTestComplete] = useState(false)

  useEffect(() => {
    // 加载题库数据
    const loadQuestions = async () => {
      try {
        const response = await fetch('/data/questions/full-test.json')
        const data = await response.json()
        setQuestions(data.questions)
        setIsLoading(false)
      } catch (error) {
        console.error('加载题库失败:', error)
        setIsLoading(false)
      }
    }

    loadQuestions()
  }, [])

  const handleAnswer = (answer: Answer) => {
    const newAnswers = [...answers]
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionId === answer.questionId)
    
    if (existingAnswerIndex !== -1) {
      newAnswers[existingAnswerIndex] = answer
    } else {
      newAnswers.push(answer)
    }
    
    setAnswers(newAnswers)

    // 自动进入下一题
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
      } else {
        // 测试完成，计算结果
        const result = calculateMBTI(newAnswers)
        localStorage.setItem('mbti-result', JSON.stringify(result))
        setTestComplete(true)
      }
    }, 500)
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleViewResult = () => {
    const result = JSON.parse(localStorage.getItem('mbti-result') || '{}')
    if (result.type) {
      window.location.href = `/result/${result.type.toLowerCase()}`
    }
  }

  const handleRestartTest = () => {
    setCurrentQuestionIndex(0)
    setAnswers([])
    setTestComplete(false)
    localStorage.removeItem('mbti-result')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">正在加载测试题目...</p>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">加载失败</h1>
          <p className="text-gray-600 mb-8">无法加载测试题目，请重试</p>
          <Button onClick={() => window.location.reload()}>重新加载</Button>
        </div>
      </div>
    )
  }

  if (testComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="animate-pulse-glow mb-8">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎉</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">完整测试完成！</h1>
          <p className="text-gray-600 mb-8">恭喜你完成了MBTI完整版测试，获得更准确的性格分析结果</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleViewResult} size="lg">
              查看详细结果
            </Button>
            <Button variant="outline" onClick={handleRestartTest} size="lg">
              重新测试
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const currentAnswer = answers.find(a => a.questionId === currentQuestion?.id)
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
      <div className="max-w-4xl mx-auto">
        {/* 头部导航 */}
        <div className="flex justify-between items-center mb-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            onClick={() => window.location.href = '/'}
            className="text-gray-600"
          >
            ← 返回首页
          </Button>
          <div className="text-sm text-gray-500">
            完整测试 · 约15分钟 · {Math.round(progress)}%
          </div>
        </div>

        {/* 问题卡片 */}
        {currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            selectedAnswer={currentAnswer}
          />
        )}

        {/* 底部导航 */}
        <div className="flex justify-between items-center mt-8 px-4 sm:px-6 lg:px-8">
          <Button 
            variant="outline" 
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            ← 上一题
          </Button>
          
          <div className="text-sm text-gray-500">
            {currentQuestionIndex + 1} / {questions.length}
          </div>
          
          <div className="w-20"></div> {/* 占位符保持布局平衡 */}
        </div>

        {/* 激励信息 */}
        {progress > 25 && progress < 75 && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full">
              <span className="text-primary-600 text-sm font-medium">
                🔥 坚持住！已完成 {Math.round(progress)}%
              </span>
            </div>
          </div>
        )}

        {progress >= 75 && (
          <div className="mt-8 text-center">
            <div className="inline-flex items-center px-4 py-2 bg-green-50 rounded-full">
              <span className="text-green-600 text-sm font-medium">
                🎯 即将完成！还剩 {questions.length - currentQuestionIndex - 1} 题
              </span>
            </div>
          </div>
        )}

        {/* 测试说明 */}
        <div className="mt-12 text-center text-sm text-gray-500 px-4 sm:px-6 lg:px-8">
          <p>📝 请根据你的真实想法选择最符合的答案</p>
          <p>⏱️ 不要过度思考，相信你的第一直觉</p>
          <p>🎯 完整测试将提供更准确的性格分析</p>
        </div>
      </div>
    </div>
  )
}