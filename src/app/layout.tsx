import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PersonaTest - 免费MBTI性格测试',
  description: '专业的十六型人格测试平台，5分钟了解你的性格类型。科学准确，结果精美，支持一键分享。',
  keywords: ['MBTI', '性格测试', '十六型人格', '心理测试', '职业规划'],
  authors: [{ name: 'PersonaTest Team' }],
  creator: 'PersonaTest',
  publisher: 'PersonaTest',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://personatest.com'),
  openGraph: {
    title: 'PersonaTest - 发现你的性格类型',
    description: '专业MBTI测试，精美结果卡片',
    url: 'https://personatest.com',
    siteName: 'PersonaTest',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PersonaTest - MBTI性格测试',
      },
    ],
    locale: 'zh_CN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PersonaTest - 免费MBTI性格测试',
    description: '专业的十六型人格测试平台，5分钟了解你的性格类型',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <main className="relative">
            {children}
          </main>
          
          {/* 页脚 */}
          <footer className="bg-gray-50 border-t border-gray-200 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">PersonaTest</h3>
                  <p className="text-gray-600 max-w-md">
                    专业的十六型人格测试平台，基于开源MBTI题库，帮助你更好地了解自己。
                  </p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">测试类型</h4>
                  <ul className="space-y-2">
                    <li><a href="/test/quick" className="text-gray-600 hover:text-primary-500">快速测试</a></li>
                    <li><a href="/test/full" className="text-gray-600 hover:text-primary-500">完整测试</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">关于我们</h4>
                  <ul className="space-y-2">
                    <li><a href="/privacy" className="text-gray-600 hover:text-primary-500">隐私政策</a></li>
                    <li><a href="/terms" className="text-gray-600 hover:text-primary-500">使用条款</a></li>
                    <li><a href="/contact" className="text-gray-600 hover:text-primary-500">联系我们</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between items-center">
                  <p className="text-gray-500 text-sm">
                    © 2024 PersonaTest. All rights reserved.
                  </p>
                  <div className="mt-4 md:mt-0">
                    <p className="text-xs text-gray-400">
                      本测试仅供娱乐和自我认知参考，不构成专业心理咨询建议
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}