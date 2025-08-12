import React, { useState, useEffect } from 'react'
import Modal from '../Modal'
import './PlayerNameModal.css'

interface PlayerNameModalProps {
  isOpen: boolean
  onSubmit: (playerName: string) => void
  onCancel?: () => void
  isRestart?: boolean
}

const PlayerNameModal: React.FC<PlayerNameModalProps> = ({
  isOpen,
  onSubmit,
  onCancel,
  isRestart = false
}): JSX.Element => {
  const [playerName, setPlayerName] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setPlayerName('')
      setError('')
    }
  }, [isOpen])

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault()

    const trimmedName = playerName.trim()

    if (!trimmedName) {
      setError('Please enter your name')
      return
    }

    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters long')
      return
    }

    if (trimmedName.length > 20) {
      setError('Name must be 20 characters or less')
      return
    }

    onSubmit(trimmedName)
  }

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      handleSubmit(e)
    }
  }

  const handleClose = (): void => {
    if (onCancel) {
      onCancel()
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={`🎰 ${isRestart ? 'New Game' : 'Welcome to Slot Machine!'}`}
      showCloseButton={!!onCancel}
      size="small"
      className="player-name-modal"
    >
      <div className="player-name-content">
        <p className="welcome-message">
          {isRestart ? 'Enter your name to start a new game:' : 'Enter your name to begin playing:'}
        </p>

        <form onSubmit={handleSubmit} className="player-name-form">
          <div className="input-group">
            <label htmlFor="playerName">Player Name:</label>
            <input
              id="playerName"
              type="text"
              value={playerName}
              onChange={(e) => {
                setPlayerName(e.target.value)
                if (error) setError('')
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter your name..."
              autoFocus
              maxLength={20}
              className={error ? 'error' : ''}
            />
            {error && <span className="error-message">{error}</span>}
          </div>

          <div className="modal-buttons">
            <button type="submit" className="start-button">
              🚀 {isRestart ? 'Start New Game' : 'Start Playing'}
            </button>
            {onCancel && (
              <button type="button" onClick={onCancel} className="cancel-button">
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="game-info">
          <p>💰 Starting coins: 100</p>
        </div>
      </div>
    </Modal>
  )
}

export default PlayerNameModal
