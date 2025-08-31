'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getMBTITypeInfo } from '@/lib/mbti-calculator'

interface ResultPageProps {
  params: {
    type: string
  }
}

export default function ResultPage({ params }: ResultPageProps) {
  const [typeInfo, setTypeInfo] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    const info = getMBTITypeInfo(params.type.toUpperCase())
    setTypeInfo(info)
    setIsLoading(false)
  }, [params.type])

  const handleRetakeTest = () => {
    window.location.href = '/'
  }

  const handleShareResult = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `我的性格类型是${params.type.toUpperCase()} - ${typeInfo?.name}`,
          text: `我刚完成了MBTI性格测试，结果是${typeInfo?.name}！快来测试看看你是什么性格类型吧！`,
          url: window.location.href,
        })
      } catch (error) {
        console.log('分享失败:', error)
      }
    } else {
      // 复制链接到剪贴板
      try {
        await navigator.clipboard.writeText(window.location.href)
        alert('链接已复制到剪贴板！')
      } catch (error) {
        console.log('复制失败:', error)
      }
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">正在生成你的性格分析...</p>
        </div>
      </div>
    )
  }

  if (!typeInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">无效的性格类型</h1>
          <p className="text-gray-600 mb-8">请重新进行测试</p>
          <Button onClick={handleRetakeTest}>返回首页</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 结果动画展示 */}
        <div className="text-center mb-12">
          <div className="mb-8">
            {params.type.toUpperCase().split('').map((letter, index) => (
              <span
                key={index}
                className="result-letter inline-block text-6xl md:text-8xl font-bold text-primary-600 mx-2"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {letter}
              </span>
            ))}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {typeInfo.name}
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {typeInfo.description}
          </p>

          <div className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium type-${typeInfo.category}`}>
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: typeInfo.color }}
            ></div>
            {typeInfo.category === 'analyst' && '分析家'}
            {typeInfo.category === 'diplomat' && '外交家'}
            {typeInfo.category === 'sentinel' && '守护者'}
            {typeInfo.category === 'explorer' && '探险家'}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button onClick={handleShareResult} size="lg">
            🔗 分享结果
          </Button>
          <Button variant="outline" onClick={handleRetakeTest} size="lg">
            🔄 重新测试
          </Button>
          <Button 
            variant="secondary" 
            onClick={() => setShowDetails(!showDetails)}
            size="lg"
          >
            {showDetails ? '🔼 收起详情' : '🔽 查看详情'}
          </Button>
        </div>

        {/* 详细信息 */}
        {showDetails && (
          <div className="space-y-6">
            {/* 性格优势 */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="text-2xl mr-3">💪</span>
                  性格优势
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {typeInfo.strengths.map((strength: string, index: number) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 待改善方面 */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="text-2xl mr-3">🎯</span>
                  待改善方面
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {typeInfo.challenges.map((challenge: string, index: number) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      <span>{challenge}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 职业建议 */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <span className="text-2xl mr-3">💼</span>
                  适合的职业
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {typeInfo.careers.map((career: string, index: number) => (
                    <span 
                      key={index}
                      className={`px-3 py-2 rounded-lg text-sm font-medium type-${typeInfo.category}`}
                    >
                      {career}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 结果卡片区域 */}
        <div 
          id="result-card" 
          className="mt-12 p-8 bg-white rounded-2xl shadow-lg text-center"
          style={{ backgroundColor: `${typeInfo.color}15` }}
        >
          <div className="mb-4">
            <div className="text-4xl font-bold mb-2" style={{ color: typeInfo.color }}>
              {params.type.toUpperCase()}
            </div>
            <div className="text-2xl font-semibold text-gray-900">
              {typeInfo.name}
            </div>
          </div>
          <p className="text-gray-600 mb-4">{typeInfo.description}</p>
          <div className="text-xs text-gray-400">
            PersonaTest.com - 发现你的性格类型
          </div>
        </div>

        {/* 重新测试CTA */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            想更准确地了解自己？
          </h2>
          <p className="text-gray-600 mb-8">
            尝试完整版测试，获得更详细的性格分析报告
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.location.href = '/test/full'} size="lg">
              完整版测试
            </Button>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/test/quick'}
              size="lg"
            >
              快速重测
            </Button>
          </div>
        </div>

        {/* 免责声明 */}
        <div className="mt-16 p-6 bg-gray-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-2">📋 重要声明</h3>
          <p className="text-sm text-gray-600">
            本测试仅供娱乐和自我认知参考，不构成专业心理咨询建议。
            如需专业心理健康服务，请咨询合格的心理健康专家。
            测试结果不应作为重大人生决策的唯一依据。
          </p>
        </div>
      </div>
    </div>
  )
}