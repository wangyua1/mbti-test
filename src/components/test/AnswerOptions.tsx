'use client'

interface AnswerOptionsProps {
  options: string[]
  onSelect: (index: number) => void
  selectedIndex?: number
}

export function AnswerOptions({ options, onSelect, selectedIndex }: AnswerOptionsProps) {
  const handleOptionClick = (index: number) => {
    onSelect(index)
  }

  return (
    <div className="space-y-4">
      {options.map((option, index) => (
        <button
          key={index}
          className={`answer-option w-full text-left ${
            selectedIndex === index ? 'selected' : ''
          }`}
          onClick={() => handleOptionClick(index)}
        >
          <div className="flex items-center">
            <div className="flex-shrink-0 w-6 h-6 mr-4 rounded-full border-2 border-gray-300 flex items-center justify-center">
              {selectedIndex === index && (
                <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
              )}
            </div>
            <span className="text-base leading-relaxed">{option}</span>
          </div>
        </button>
      ))}
    </div>
  )
}

export type { AnswerOptionsProps }