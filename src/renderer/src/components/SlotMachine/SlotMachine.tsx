import React, { useState } from 'react'
import Confetti from 'react-confetti'
import useSound from 'use-sound'
import reelSoundFile from '../../assets/sounds/reel.wav'
import winSoundFile from '../../assets/sounds/win.wav'
import jackpotSoundFile from '../../assets/sounds/jackpot.mp3'
import './SlotMachine.css'
import SlotReel from '../SlotReel'
import SpinButton from '../SpinButton'
import CoinCounter from '../CoinCounter'
import PlayerNameModal from '../PlayerNameModal'
import LeaderboardModal from '../LeaderboardModal'
import WinningsModal from '../WinningsModal'
import BottomNavBar from '../BottomNavBar'

interface Player {
  player_id: number
  name: string
  created_at: string
  highest_balance: number
  total_spins: number
}

interface GameState {
  gameId: number | null
  player: Player | null
  coins: number
  reels: string[]
  isSpinning: boolean
  reelSpinning: [boolean, boolean, boolean]
  message: string
  gameOver: boolean
  showNameModal: boolean
  isRestart: boolean
  showLeaderboard: boolean
  showWinnings: boolean
}

const SYMBOLS = ['🍒', '🍋', '🍊']
const SPIN_COST = 10
const INITIAL_COINS = 100

const SlotMachine: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    gameId: null,
    player: null,
    coins: INITIAL_COINS,
    reels: ['🍒', '🍒', '🍒'],
    isSpinning: false,
    reelSpinning: [false, false, false],
    message: 'Enter your name to start playing!',
    gameOver: false,
    showNameModal: true,
    isRestart: false,
    showLeaderboard: false,
    showWinnings: false
  })

  const [showConfetti, setShowConfetti] = useState(false)

  // Sound effects
  const [playReelSound] = useSound(reelSoundFile, { volume: 0.6 })
  const [playWinSound] = useSound(winSoundFile, { volume: 0.6 })
  const [playJackpotSound] = useSound(jackpotSoundFile, { volume: 1 })

  const initializeGame = async (playerName: string): Promise<void> => {
    try {
      const player = await window.api.getOrCreatePlayer(playerName)
      const game = await window.api.startGame(player.player_id, INITIAL_COINS)

      setGameState((prev) => ({
        ...prev,
        player,
        gameId: game.gameId,
        coins: INITIAL_COINS,
        message: `Welcome ${player.name}! You have ${INITIAL_COINS} coins. Good luck!`,
        showNameModal: false,
        isRestart: false
      }))
    } catch (error) {
      console.error('Failed to initialize game:', error)
      setGameState((prev) => ({
        ...prev,
        message: 'Failed to initialize game. Please try again.',
        showNameModal: true
      }))
    }
  }

  const getRandomSymbol = (): string => {
    return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
  }

  const calculateWinnings = (reels: string[]): number => {
    const [reel1, reel2, reel3] = reels

    // 3 of any same fruit: 50 coins
    if (reel1 === reel2 && reel2 === reel3) {
      return 50
    }

    const symbolCounts = SYMBOLS.map((symbol) => reels.filter((reel) => reel === symbol).length)
    if (symbolCounts.some((count) => count >= 2)) {
      return 20
    }

    return 0
  }

  const triggerConfetti = (): void => {
    setShowConfetti(true)

    setTimeout(() => {
      setShowConfetti(false)
    }, 3000)
  }

  const spin = async (): Promise<void> => {
    if (gameState.isSpinning || gameState.coins < SPIN_COST || !gameState.gameId) {
      return
    }

    const finalReels = [getRandomSymbol(), getRandomSymbol(), getRandomSymbol()]

    console.log('Attempting to play reel sound')
    playReelSound()

    setGameState((prev) => ({
      ...prev,
      isSpinning: true,
      reelSpinning: [true, true, true],
      reels: finalReels,
      message: 'Spinning...'
    }))

    // Stop reels one by one with staggered timing
    // First reel stops after 1.5 seconds
    setTimeout(() => {
      setGameState((prev) => ({
        ...prev,
        reelSpinning: [false, true, true]
      }))
    }, 1500)

    // Second reel stops after 2.5 seconds
    setTimeout(() => {
      setGameState((prev) => ({
        ...prev,
        reelSpinning: [false, false, true]
      }))
    }, 2500)

    // Third reel stops after 3.5 seconds, then finalize
    setTimeout(() => {
      setGameState((prev) => ({
        ...prev,
        reelSpinning: [false, false, false]
      }))
      // Finalize after a brief delay
      setTimeout(() => {
        finalizeSpin(finalReels)
      }, 300)
    }, 3500)
  }

  const finalizeSpin = async (finalReels: string[]): Promise<void> => {
    const winAmount = calculateWinnings(finalReels)
    const newCoins = gameState.coins - SPIN_COST + winAmount

    // Check if all 3 reels match for confetti
    const [reel1, reel2, reel3] = finalReels
    const isJackpot = reel1 === reel2 && reel2 === reel3

    // Record spin in database
    try {
      if (gameState.gameId) {
        await window.api.recordSpin(
          gameState.gameId,
          JSON.stringify(finalReels),
          SPIN_COST,
          winAmount
        )
      }
    } catch (error) {
      console.error('Failed to record spin:', error)
    }

    let message = ''
    if (winAmount > 0) {
      if (isJackpot) {
        playJackpotSound()
        message = `🎉🎊 JACKPOT! You won ${winAmount} coins! ${finalReels.join(' ')} 🎊🎉`
        triggerConfetti()
      } else {
        console.log('Attempting to play win sound')
        playWinSound()
        message = `🎉 You won ${winAmount} coins! ${finalReels.join(' ')}`
      }
    } else {
      message = `💔 No win this time. ${finalReels.join(' ')}`
    }

    const isGameOver = newCoins < SPIN_COST

    setGameState((prev) => ({
      ...prev,
      reels: finalReels,
      coins: newCoins,
      isSpinning: false,
      message,
      gameOver: isGameOver
    }))

    if (isGameOver && gameState.gameId) {
      try {
        await window.api.endGame(gameState.gameId, newCoins)
      } catch (error) {
        console.error('Failed to end game:', error)
      }
    }
  }

  const restartGame = (): void => {
    setGameState((prev) => ({
      ...prev,
      showNameModal: true,
      isRestart: true
    }))
  }

  const handlePlayerNameSubmit = async (playerName: string): Promise<void> => {
    if (gameState.isRestart && gameState.gameId && gameState.player) {
      try {
        await window.api.endGame(gameState.gameId, gameState.coins)
      } catch (error) {
        console.error('Failed to end current game:', error)
      }
    }

    initializeGame(playerName)
  }

  const handleModalCancel = (): void => {
    if (gameState.isRestart) {
      setGameState((prev) => ({
        ...prev,
        showNameModal: false,
        isRestart: false,
        message: prev.player ? `Welcome back ${prev.player.name}!` : 'Welcome to Slot Machine!'
      }))
    }
  }

  const handleShowLeaderboard = (): void => {
    setGameState((prev) => ({
      ...prev,
      showLeaderboard: true
    }))
  }

  const handleCloseLeaderboard = (): void => {
    setGameState((prev) => ({
      ...prev,
      showLeaderboard: false
    }))
  }

  const handleShowWinnings = (): void => {
    setGameState((prev) => ({
      ...prev,
      showWinnings: true
    }))
  }

  const handleCloseWinnings = (): void => {
    setGameState((prev) => ({
      ...prev,
      showWinnings: false
    }))
  }

  return (
    <div className="slot-machine">
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          numberOfPieces={2000}
          recycle={true}
          gravity={0.3}
        />
      )}

      <PlayerNameModal
        isOpen={gameState.showNameModal}
        onSubmit={handlePlayerNameSubmit}
        onCancel={gameState.isRestart ? handleModalCancel : undefined}
        isRestart={gameState.isRestart}
      />

      <LeaderboardModal
        isOpen={gameState.showLeaderboard}
        onClose={handleCloseLeaderboard}
        currentPlayerName={gameState.player?.name}
      />

      <WinningsModal isOpen={gameState.showWinnings} onClose={handleCloseWinnings} />

      <div className="slot-machine-header">
        <h1>🎰 Slot Machine</h1>
        <CoinCounter coins={gameState.coins} />
      </div>

      <div className="reels-container">
        {gameState.reels.map((symbol, index) => (
          <SlotReel key={index} symbol={symbol} isSpinning={gameState.reelSpinning[index]} />
        ))}
      </div>

      <div className="message-display">
        <p>{gameState.message}</p>
      </div>

      <div className="controls">
        {!gameState.gameOver ? (
          <SpinButton
            onClick={spin}
            isSpinning={gameState.isSpinning}
            canSpin={gameState.coins >= SPIN_COST && gameState.gameId !== null}
            spinCost={SPIN_COST}
          />
        ) : (
          <div className="game-over">
            <p className="game-over-message">🎯 Game Over! You&apos;re out of coins.</p>
            <p className="game-over-subtitle">Use the bottom menu to start a new game</p>
          </div>
        )}
      </div>

      <BottomNavBar
        onShowLeaderboard={handleShowLeaderboard}
        onShowWinnings={handleShowWinnings}
        onRestartGame={restartGame}
        isGameOver={gameState.gameOver}
      />
    </div>
  )
}

export default SlotMachine
