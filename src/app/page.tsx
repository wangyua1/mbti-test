'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function HomePage() {
  const handleQuickTest = () => {
    window.location.href = '/test/quick'
  }

  const handleFullTest = () => {
    window.location.href = '/test/full'
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="block">发现你的</span>
                <span className="block bg-gradient-to-r from-primary-500 to-purple-600 bg-clip-text text-transparent">
                  性格类型
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                基于科学的MBTI理论，通过专业的性格测试，深入了解你的内在特质，
                发现最适合你的职业方向和人际关系模式。
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                size="lg"
                onClick={handleQuickTest}
                className="w-full sm:w-auto text-lg px-8 py-4 h-auto"
              >
                🚀 快速测试
                <span className="block text-sm opacity-90">20题 · 5分钟</span>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={handleFullTest}
                className="w-full sm:w-auto text-lg px-8 py-4 h-auto"
              >
                📊 完整测试
                <span className="block text-sm opacity-70">93题 · 15分钟</span>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>100% 免费</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>科学准确</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>隐私保护</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>一键分享</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-40 left-20 w-12 h-12 bg-blue-200 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        </div>
      </section>

      {/* MBTI Types Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              十六种性格类型
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              每个人都有独特的性格特质，找到属于你的那一种
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: 'INTJ', name: '建筑师', color: 'analyst' },
              { type: 'INTP', name: '逻辑学家', color: 'analyst' },
              { type: 'ENTJ', name: '指挥官', color: 'analyst' },
              { type: 'ENTP', name: '辩论家', color: 'analyst' },
              { type: 'INFJ', name: '提倡者', color: 'diplomat' },
              { type: 'INFP', name: '调停者', color: 'diplomat' },
              { type: 'ENFJ', name: '主人公', color: 'diplomat' },
              { type: 'ENFP', name: '竞选者', color: 'diplomat' },
              { type: 'ISTJ', name: '物流师', color: 'sentinel' },
              { type: 'ISFJ', name: '守护者', color: 'sentinel' },
              { type: 'ESTJ', name: '总经理', color: 'sentinel' },
              { type: 'ESFJ', name: '执政官', color: 'sentinel' },
              { type: 'ISTP', name: '鉴赏家', color: 'explorer' },
              { type: 'ISFP', name: '探险家', color: 'explorer' },
              { type: 'ESTP', name: '企业家', color: 'explorer' },
              { type: 'ESFP', name: '娱乐家', color: 'explorer' },
            ].map((item) => (
              <Card key={item.type} className={`card-hover text-center p-4 type-${item.color}`}>
                <CardContent className="p-0">
                  <div className="font-bold text-lg mb-1">{item.type}</div>
                  <div className="text-sm opacity-80">{item.name}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" onClick={handleQuickTest}>
              开始探索你的性格类型
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            准备好了解真正的自己吗？
          </h2>
          <p className="text-xl text-white/90 mb-8">
            只需几分钟，就能获得专业的性格分析报告
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={handleQuickTest}
              className="text-lg px-8 py-4 h-auto"
            >
              开始快速测试
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleFullTest}
              className="text-lg px-8 py-4 h-auto border-white text-white hover:bg-white hover:text-primary-500"
            >
              进行完整测试
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}