import React from 'react'
import './CoinCounter.css'

interface CoinCounterProps {
  coins: number
}

const CoinCounter: React.FC<CoinCounterProps> = ({ coins }): JSX.Element => {
  return (
    <div className="coin-counter">
      <span className="coins-label">Coins:</span>
      <span className="coins-value">{coins}</span>
    </div>
  )
}

export default CoinCounter
