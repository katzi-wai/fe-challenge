import React from 'react'
import './SpinButton.css'

interface SpinButtonProps {
  onClick: () => void
  isSpinning: boolean
  canSpin: boolean
  spinCost: number
}

const SpinButton: React.FC<SpinButtonProps> = ({
  onClick,
  isSpinning,
  canSpin,
  spinCost
}): JSX.Element => {
  const isDisabled = isSpinning || !canSpin

  return (
    <button
      className={`spin-button mb-16 ${isDisabled ? 'disabled' : ''}`}
      onClick={onClick}
      disabled={isDisabled}
    >
      Spin ({spinCost} coins)
    </button>
  )
}

export default SpinButton
