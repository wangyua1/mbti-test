'use client'

import { Card, CardContent } from '@/components/ui/card'
import { AnswerOptions } from './AnswerOptions'
import { ProgressBar } from '@/components/ui/progress'

interface Question {
  id: number
  text: string
  options: Array<{
    text: string
    dimension: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
    weight: number
  }>
}

interface Answer {
  questionId: number
  dimension: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
  weight: number
}

interface QuestionCardProps {
  question: Question
  currentIndex: number
  totalQuestions: number
  onAnswer: (answer: Answer) => void
  selectedAnswer?: Answer
}

export function QuestionCard({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onAnswer, 
  selectedAnswer 
}: QuestionCardProps) {
  const handleAnswerSelect = (optionIndex: number) => {
    const option = question.options[optionIndex]
    const answer: Answer = {
      questionId: question.id,
      dimension: option.dimension,
      weight: option.weight,
    }
    onAnswer(answer)
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Progress Bar */}
      <div className="mb-8">
        <ProgressBar 
          current={currentIndex + 1} 
          total={totalQuestions}
          showNumbers={true}
        />
      </div>

      {/* Question Card */}
      <Card className="question-card">
        <CardContent className="p-8 md:p-12">
          {/* Question Number */}
          <div className="text-sm text-gray-500 mb-6">
            第 {currentIndex + 1} 题 / 共 {totalQuestions} 题
          </div>

          {/* Question Text */}
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
            {question.text}
          </h2>

          {/* Answer Options */}
          <AnswerOptions 
            options={question.options.map(option => option.text)}
            onSelect={handleAnswerSelect}
            selectedIndex={selectedAnswer ? 
              question.options.findIndex(opt => 
                opt.dimension === selectedAnswer.dimension && 
                opt.weight === selectedAnswer.weight
              ) : undefined
            }
          />
        </CardContent>
      </Card>

      {/* Navigation Hint */}
      <div className="text-center mt-6 text-sm text-gray-500">
        选择最符合你的答案后自动进入下一题
      </div>
    </div>
  )
}

export type { Question, Answer, QuestionCardProps }