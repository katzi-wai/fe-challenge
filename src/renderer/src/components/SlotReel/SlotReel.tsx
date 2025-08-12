import React from 'react'
import './SlotReel.css'

interface SlotReelProps {
  symbol: string
  isSpinning: boolean
}

const SlotReel: React.FC<SlotReelProps> = ({ symbol, isSpinning }): JSX.Element => {
  const fruits = ['🍒', '🍋', '🍊']

  // Create a long array of fruits for continuous scrolling
  const reelFruits = Array(20)
    .fill(null)
    .map((_, index) => fruits[index % fruits.length])

  // Find the position where we want to stop based on the final symbol
  const stopPosition = isSpinning ? 0 : reelFruits.findIndex((fruit) => fruit === symbol)

  return (
    <div className="slot-reel">
      <div className="reel-window">
        <div
          className={`reel-strip ${isSpinning ? 'spinning' : 'stopped'}`}
          style={{
            transform: !isSpinning
              ? `translateY(calc(var(--reel-height) * ${-stopPosition}))`
              : undefined,
            transition: !isSpinning ? 'transform 0.5s ease-out' : undefined
          }}
        >
          {reelFruits.map((fruit, index) => (
            <div key={index} className="reel-symbol">
              {fruit}
            </div>
          ))}
          {/* Duplicate for seamless loop during spinning */}
          {reelFruits.map((fruit, index) => (
            <div key={`duplicate-${index}`} className="reel-symbol">
              {fruit}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default SlotReel
