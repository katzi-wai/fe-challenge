import React from 'react'
import './BottomNavBar.css'

interface BottomNavBarProps {
  onShowLeaderboard: () => void
  onShowWinnings: () => void
  onRestartGame: () => void
  isGameOver: boolean
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({
  onShowLeaderboard,
  onShowWinnings,
  onRestartGame,
  isGameOver
}): JSX.Element => {
  return (
    <div className="bottom-nav-bar">
      <div className="nav-container">
        <button className="nav-button" onClick={onShowLeaderboard}>
          <div className="nav-icon">🏆</div>
          <div className="nav-label">Leaderboard</div>
        </button>

        <button className="nav-button" onClick={onShowWinnings}>
          <div className="nav-icon">💰</div>
          <div className="nav-label">Rules</div>
        </button>

        <button
          className={`nav-button ${isGameOver ? 'restart-button' : ''}`}
          onClick={onRestartGame}
        >
          <div className="nav-icon">🎮</div>
          <div className="nav-label">Restart</div>
        </button>
      </div>
    </div>
  )
}

export default BottomNavBar
