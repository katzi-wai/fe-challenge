import React from 'react'
import './LeaderboardButton.css'

interface LeaderboardButtonProps {
  onClick: () => void
}

const LeaderboardButton: React.FC<LeaderboardButtonProps> = ({ onClick }): JSX.Element => {
  return (
    <button className="leaderboard-button" onClick={onClick}>
      🏆 Leaderboard
    </button>
  )
}

export default LeaderboardButton
