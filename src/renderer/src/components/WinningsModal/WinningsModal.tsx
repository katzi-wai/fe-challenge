import React from 'react'
import Modal from '../Modal'
import './WinningsModal.css'

interface WinningsModalProps {
  isOpen: boolean
  onClose: () => void
}

const WinningsModal: React.FC<WinningsModalProps> = ({ isOpen, onClose }): JSX.Element => {
  const winningCombinations = [
    {
      combination: '🍒🍒🍒',
      name: '3 of any same fruit',
      payout: 50,
      description: '50 coins'
    },
    {
      combination: '🍒🍒🍊',
      name: '2 of any same fruit',
      payout: 20,
      description: '20 coins'
    },
    {
      combination: '🍒🍋🍊',
      name: 'Zero Match',
      payout: 0,
      description: '0 coins'
    }
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="💰 Rules"
      size="small"
      className="winnings-modal"
    >
      <div className="winnings-content">
        <div className="combinations-section">
          <h3>🎰 Payout Table</h3>
          <div className="combinations-list">
            {winningCombinations.map((combo, index) => (
              <div
                key={index}
                className={`combination-row ${combo.payout === 50 ? 'jackpot' : combo.payout === 0 ? 'no-win' : ''}`}
              >
                <div className="combination-symbols">{combo.combination}</div>
                <div className="combination-details">
                  <div className="combination-name">{combo.name}</div>
                  <div className="combination-description">{combo.description}</div>
                </div>
                <div className="combination-payout">
                  <span className="payout-amount">{combo.payout}</span>
                  <span className="payout-label">coins</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default WinningsModal
