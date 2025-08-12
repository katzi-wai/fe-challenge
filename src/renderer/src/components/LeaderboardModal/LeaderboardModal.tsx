import React, { useState, useEffect } from 'react'
import Modal from '../Modal'
import './LeaderboardModal.css'

interface LeaderboardEntry {
  name: string
  highest_balance: number
}

interface LeaderboardModalProps {
  isOpen: boolean
  onClose: () => void
  currentPlayerName?: string
}

const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  isOpen,
  onClose,
  currentPlayerName
}) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      loadLeaderboard()
    }
  }, [isOpen])

  const loadLeaderboard = async (): Promise<void> => {
    setLoading(true)
    setError('')
    try {
      const data = await window.api.getLeaderboard()
      setLeaderboard(data.slice(0, 5)) // Limit to top 5
    } catch (error) {
      console.error('Failed to load leaderboard:', error)
      setError('Failed to load leaderboard. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (index: number): string => {
    switch (index) {
      case 0:
        return '🥇'
      case 1:
        return '🥈'
      case 2:
        return '🥉'
      default:
        return `${index + 1}`
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="🏆 Leaderboard"
      size="medium"
      className="leaderboard-modal"
    >
      <div className="leaderboard-content">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner">🎰</div>
            <p>Loading leaderboard...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p className="error-message">{error}</p>
            <button className="retry-button" onClick={loadLeaderboard}>
              🔄 Try Again
            </button>
          </div>
        ) : leaderboard.length > 0 ? (
          <div className="leaderboard-list">
            <div className="list-header">
              <span className="rank-header">Rank</span>
              <span className="name-header">Player Name</span>
              <span className="score-header">Best Score</span>
            </div>
            {leaderboard.map((entry, index) => (
              <div
                key={`${entry.name}-${index}`}
                className={`leaderboard-entry ${entry.name === currentPlayerName ? 'current-player' : ''} ${index < 3 ? 'top-three' : ''}`}
              >
                <div className="rank">
                  <span className="rank-icon">{getRankIcon(index)}</span>
                </div>
                <div className="player-name">
                  {entry.name}
                  {entry.name === currentPlayerName && <span className="you-indicator">(You)</span>}
                </div>
                <div className="highest-balance">{entry.highest_balance}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🎰</div>
            <p>No players yet!</p>
            <p className="empty-subtitle">
              Be the first to start playing and make it to the leaderboard!
            </p>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default LeaderboardModal
