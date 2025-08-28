"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function QixiGiftPage() {
  const [isGiftOpened, setIsGiftOpened] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
    }))
    setParticles(newParticles)
  }, [])

  const handleOpenGift = () => {
    setIsGiftOpened(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900 via-rose-800 to-purple-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-pink-500/10"></div>

      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 text-pink-300/30 text-3xl animate-float">💕</div>
        <div className="absolute top-40 right-20 text-rose-300/30 text-2xl animate-float-delayed">💖</div>
        <div className="absolute bottom-40 left-20 text-pink-400/30 text-xl animate-float-slow">💝</div>
        <div className="absolute bottom-20 right-10 text-rose-400/30 text-3xl animate-float-fast">💗</div>
        <div className="absolute top-60 left-1/2 text-pink-300/30 text-2xl animate-float">💘</div>
        <div className="absolute top-32 right-1/3 text-rose-200/20 text-lg animate-float-delayed">✨</div>
        <div className="absolute bottom-60 right-1/4 text-pink-200/20 text-xl animate-float-slow">🌟</div>
      </div>

      <div className="container mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 text-balance animate-glow">七夕节快乐</h1>
          <p className="text-lg md:text-xl text-pink-200 text-pretty animate-fade-in">爱意满满的惊喜等着你</p>
        </div>

        {!isGiftOpened ? (
          /* 增强礼物盒展示区域 */
          <Card className="p-8 md:p-12 text-center bg-white/10 backdrop-blur-lg border-2 border-pink-300/30 shadow-2xl rounded-3xl animate-pulse-gentle">
            <div className="mb-8">
              <div className="text-8xl md:text-9xl mb-6 animate-bounce-gentle filter drop-shadow-lg">🎁</div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 animate-shimmer">神秘礼物</h2>
              <p className="text-pink-200 text-lg mb-8 text-pretty">点击下方按钮接收你的七夕节特别礼物</p>
            </div>

            <Button
              onClick={handleOpenGift}
              size="lg"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-110 animate-pulse-button"
            >
              <span className="animate-sparkle">🎉 点击接收礼物 🎉</span>
            </Button>
          </Card>
        ) : (
          /* 增强iPhone展示区域并使用用户提供的图片 */
          <Card className="p-8 md:p-12 text-center bg-white/10 backdrop-blur-lg border-2 border-rose-300/30 shadow-2xl max-w-md rounded-3xl animate-scale-in">
            <div className="mb-8">
              <div className="mb-6 animate-float-phone">
                <img
                  src="/images/iphone-17-pro.png"
                  alt="iPhone 17 Pro"
                  className="w-48 h-48 mx-auto object-contain filter drop-shadow-2xl animate-glow-phone"
                />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-rose-300 mb-4 animate-shimmer">iPhone 17 Pro</h2>
              <div className="bg-gradient-to-r from-rose-500/20 to-pink-500/20 rounded-2xl p-6 mb-6 border border-rose-300/30 animate-celebration">
                <p className="text-xl font-bold text-white mb-2 animate-bounce-text">🎊 恭喜你！🎊</p>
                <p className="text-pink-200 text-pretty text-lg">已成功预订手机一台</p>
                <div className="mt-4 text-yellow-300 animate-sparkle">✨ 限量版玫瑰金色 ✨</div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsGiftOpened(false)}
                className="border-2 border-pink-300 text-pink-300 hover:bg-pink-300 hover:text-white rounded-full transition-all duration-300 backdrop-blur-sm"
              >
                重新打开礼物
              </Button>
            </div>
          </Card>
        )}

        <div className="mt-12 text-center">
          <p className="text-pink-200 text-sm md:text-base text-pretty animate-fade-in-delayed">
            愿你在这个特别的日子里，收获满满的爱与幸福 💕
          </p>
        </div>
      </div>
    </div>
  )
}
